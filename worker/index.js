/**
 * Halden enquiry API (Cloudflare Worker + D1). Pages are static assets; only /api/* runs here.
 *
 * POST /api/enquiries        a project enquiry from the contact form
 * GET  /api/admin/enquiries  the latest enquiries, for the studio only (Bearer token)
 */

const API_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
};
const MAX_BODY_BYTES = 8192;
const LIMITS = { enquiries: 3, admin: 10 }; // per minute, per IP
const PROJECT_TYPES = ['house', 'housing', 'interior', 'public', 'other'];
const BUDGETS = ['under-500k', '500k-2m', '2m-10m', 'over-10m', 'unsure'];
const REF_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), { status, headers: { ...API_HEADERS, ...extra } });

const CONTROL_CHARS = /[\u0000-\u0008\u000b-\u001f\u007f]/g;

/** Strip control characters; single-line fields also lose line breaks. */
function clean(value, max, { multiline = false } = {}) {
  if (typeof value !== 'string') return '';
  const text = value.replace(CONTROL_CHARS, '');
  return (multiline ? text.replace(/[ \t]+/g, ' ') : text.replace(/\s+/g, ' ')).trim().slice(0, max);
}

async function sha256(text) {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
}
const hex = (bytes) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

function reference() {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return 'HA-' + Array.from(bytes, (b) => REF_ALPHABET[b % REF_ALPHABET.length]).join('');
}

/** Cloudflare's loose limiter first, then an exact per-minute counter in D1. */
async function tooMany(env, route, ipHash) {
  if (env.RATE_LIMITER) {
    const { success } = await env.RATE_LIMITER.limit({ key: `${route}:${ipHash}` });
    if (!success) return true;
  }
  const window = Math.floor(Date.now() / 60000);
  const row = await env.DB.prepare(
    `INSERT INTO rate_limits (bucket, window, hits) VALUES (?1, ?2, 1)
     ON CONFLICT(bucket) DO UPDATE SET hits = CASE WHEN window = ?2 THEN hits + 1 ELSE 1 END, window = ?2
     RETURNING hits`,
  )
    .bind(`${route}:${ipHash}`, window)
    .first();
  if (Math.random() < 0.02) await env.DB.prepare('DELETE FROM rate_limits WHERE window < ?1').bind(window - 10).run();
  return row.hits > LIMITS[route];
}

async function readJson(request, url) {
  // Browsers send Origin on every POST; refusing other origins stops cross-site form posts.
  if (request.headers.get('Origin') !== url.origin) {
    return { error: json({ error: 'Requests must come from this site.' }, 403) };
  }
  if (!(request.headers.get('Content-Type') || '').startsWith('application/json')) {
    return { error: json({ error: 'Send the form as JSON.' }, 415) };
  }
  if (Number(request.headers.get('Content-Length') || 0) > MAX_BODY_BYTES) {
    return { error: json({ error: 'That message is too long.' }, 413) };
  }
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return { error: json({ error: 'That message is too long.' }, 413) };
  try {
    const data = JSON.parse(text);
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('not an object');
    return { data };
  } catch {
    return { error: json({ error: 'That request could not be read.' }, 400) };
  }
}

async function createEnquiry(request, env, url, ipHash) {
  if (await tooMany(env, 'enquiries', ipHash)) {
    return json({ error: 'Too many messages from your connection. Wait a minute and try again.' }, 429);
  }
  const { data, error } = await readJson(request, url);
  if (error) return error;

  // Bot traps: a hidden field, and a form sent faster than a person can type (a missing time counts
  // as too fast). Both only stop naive bots, so they get a fake success; the rate limit is the real control.
  if (clean(data.website, 200) || !(Number(data.elapsedMs) >= 3000)) return json({ ok: true, reference: reference() });

  const name = clean(data.name, 80);
  const email = clean(data.email, 120).toLowerCase();
  const message = clean(data.message, 2000, { multiline: true });
  if (name.length < 2) return json({ error: 'Add your name.', field: 'name' }, 422);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ error: 'That email address does not look complete.', field: 'email' }, 422);
  if (!PROJECT_TYPES.includes(data.projectType)) return json({ error: 'Choose a project type.', field: 'projectType' }, 422);
  if (!BUDGETS.includes(data.budget)) return json({ error: 'Choose a budget range.', field: 'budget' }, 422);
  if (message.length < 20) return json({ error: 'Tell us a little more about the project (20 characters or more).', field: 'message' }, 422);
  if ((message.match(/https?:\/\//gi) || []).length > 2) {
    return json({ error: 'Please send no more than two links; we will ask for drawings later.', field: 'message' }, 422);
  }

  const id = reference();
  await env.DB.prepare(
    `INSERT INTO enquiries (id, created_at, name, email, project_type, budget, message, ip_hash)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)`,
  )
    .bind(id, new Date().toISOString(), name, email, data.projectType, data.budget, message, ipHash)
    .run();
  return json({ ok: true, reference: id });
}

/**
 * Bearer token check. Both sides are hashed first, so the comparison is fixed-length and constant-time.
 * The stored secret is trimmed: a secret piped in from a shell (Windows PowerShell adds a line break)
 * or pasted with a stray space would otherwise never match.
 */
async function authorised(request, env) {
  const header = request.headers.get('Authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  const secret = (env.ADMIN_TOKEN || '').trim();
  if (!token || !secret) return false;
  const [given, expected] = await Promise.all([sha256(token), sha256(secret)]);
  return crypto.subtle.timingSafeEqual(given, expected);
}

async function listEnquiries(request, env, ipHash) {
  if (await tooMany(env, 'admin', ipHash)) return json({ error: 'Too many attempts.' }, 429);
  if (!(await authorised(request, env))) {
    return json({ error: 'Authentication required.' }, 401, { 'WWW-Authenticate': 'Bearer realm="halden-admin"' });
  }
  const { results } = await env.DB.prepare(
    'SELECT id, created_at, name, email, project_type, budget, message FROM enquiries ORDER BY created_at DESC LIMIT 50',
  ).all();
  return json({ enquiries: results });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      const ipHash = hex(await sha256(`${request.headers.get('CF-Connecting-IP') || ''}|${env.HASH_SALT}`)).slice(0, 32);
      if (url.pathname === '/api/enquiries') {
        return request.method === 'POST' ? await createEnquiry(request, env, url, ipHash) : json({ error: 'Method not allowed.' }, 405, { Allow: 'POST' });
      }
      if (url.pathname === '/api/admin/enquiries') {
        return request.method === 'GET' ? await listEnquiries(request, env, ipHash) : json({ error: 'Method not allowed.' }, 405, { Allow: 'GET' });
      }
      return json({ error: 'Not found.' }, 404);
    } catch (err) {
      console.error(err); // Workers logs only.
      return json({ error: 'Something went wrong on our side. Try again in a minute.' }, 500);
    }
  },
};
