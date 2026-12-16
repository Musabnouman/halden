# Halden

A website for a fictional architecture studio in Copenhagen, with an enquiry backend and a
token-protected admin API. Built by Muhammad Musab with Claude Code.

**Live:** https://halden.elciastudy.workers.dev

## What it shows

- **Design:** Swiss-minimal, all in Archivo with its width axis (expanded for the name and project
  titles, normal for reading). A shutter reveal on the hero photo, a project index where the photo
  follows the pointer (and appears beside the row on keyboard focus), clip reveals on scroll,
  smooth scrolling (Lenis), React Bits text effects (SplitText, ScrollReveal). All motion stops
  under `prefers-reduced-motion`.
- **Backend (Cloudflare Worker + D1):**
  - `POST /api/enquiries`: validated server-side (name, email, project type and budget from fixed
    lists, message length, at most two links), with field-level errors the form shows under the
    right input.
  - `GET /api/admin/enquiries`: the latest enquiries for the studio, behind a Bearer token kept as a
    Worker secret. Tokens are compared as SHA-256 digests with `crypto.subtle.timingSafeEqual`, so
    the check is constant-time; failed attempts are rate limited.
- **Security:** same-origin check on POST, JSON only, 8 KB limit, rate limiting (Cloudflare's
  limiter plus an exact per-minute counter in D1), bound SQL parameters, control characters
  stripped, IPs kept only as salted hashes, strict security headers (CSP `script-src 'self'`,
  HSTS, frame denial, `nosniff`). Two cheap filters catch naive bots, a hidden field and a minimum
  time to fill the form; both get a fake success so the bot learns nothing. They are client-side
  signals, so the rate limit is the control that actually holds.

## Run it

```powershell
npm install
npx wrangler d1 create halden          # put the id in wrangler.jsonc
npx wrangler d1 execute halden --remote --file=schema.sql
npm run deploy
npx wrangler secret put HASH_SALT      # any long random string
npx wrangler secret put ADMIN_TOKEN    # the token for /api/admin/enquiries
```

Read enquiries (PowerShell):

```powershell
curl.exe -H "Authorization: Bearer <your token>" https://halden.elciastudy.workers.dev/api/admin/enquiries
```

## Credits

Photographs from [Unsplash](https://unsplash.com) (Unsplash License). The buildings in them are by
other architects; Halden, its projects and their texts are invented. Text effects from
[React Bits](https://reactbits.dev) (MIT + Commons Clause). Font: Archivo (SIL Open Font License)
via Fontsource.
