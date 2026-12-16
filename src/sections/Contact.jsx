import { useRef, useState } from 'react';

const TYPES = [
  ['house', 'A house'],
  ['housing', 'Housing'],
  ['interior', 'An interior'],
  ['public', 'A public building'],
  ['other', 'Something else'],
];
const BUDGETS = [
  ['under-500k', 'Under €500,000'],
  ['500k-2m', '€500,000 to €2 million'],
  ['2m-10m', '€2 to €10 million'],
  ['over-10m', 'Over €10 million'],
  ['unsure', 'Not sure yet'],
];

export default function Contact() {
  const opened = useRef(Date.now());
  const [form, setForm] = useState({ name: '', email: '', projectType: 'house', budget: 'unsure', message: '', website: '' });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);
  const [reference, setReference] = useState(null);
  const result = useRef(null);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const send = async (event) => {
    event.preventDefault();
    setStatus('sending');
    setError(null);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, elapsedMs: Date.now() - opened.current }),
      });
      const data = await res.json().catch(() => ({ error: 'The studio did not answer. Try again in a minute.' }));
      if (!res.ok) throw Object.assign(new Error(data.error || 'Something went wrong.'), { field: data.field });
      setReference(data.reference);
      setStatus('done');
      requestAnimationFrame(() => result.current?.focus());
    } catch (err) {
      setError({ message: err.message, field: err.field });
      setStatus('idle');
    }
  };

  const fieldError = (key) =>
    error?.field === key ? (
      <span className="field__error" id={`${key}-error`}>
        {error.message}
      </span>
    ) : null;
  const describedBy = (key) => (error?.field === key ? `${key}-error` : undefined);

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__intro">
        <p className="label">Contact</p>
        <h2 id="contact-title">Tell us about your site</h2>
        <p>We read every message and reply within two working days. A first visit to your site is free within two hours of Copenhagen.</p>
      </div>
      {status === 'done' ? (
        <div className="contact__done" ref={result} tabIndex={-1}>
          <p className="label">Message received</p>
          <p className="contact__ref">{reference}</p>
          <p>Thank you, {form.name.split(' ')[0]}. We will write to {form.email} within two working days.</p>
        </div>
      ) : (
        <form className="contact__form" onSubmit={send}>
          <label className="field">
            <span>Name</span>
            <input required autoComplete="name" maxLength={80} value={form.name} onChange={set('name')} aria-invalid={error?.field === 'name' || undefined} aria-describedby={describedBy('name')} />
            {fieldError('name')}
          </label>
          <label className="field">
            <span>Email</span>
            <input required type="email" autoComplete="email" maxLength={120} value={form.email} onChange={set('email')} aria-invalid={error?.field === 'email' || undefined} aria-describedby={describedBy('email')} />
            {fieldError('email')}
          </label>
          <label className="field">
            <span>Project</span>
            <select value={form.projectType} onChange={set('projectType')}>
              {TYPES.map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Budget</span>
            <select value={form.budget} onChange={set('budget')}>
              {BUDGETS.map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
          <label className="field field--wide">
            <span>About the project</span>
            <textarea required minLength={20} maxLength={2000} rows={5} value={form.message} onChange={set('message')} aria-invalid={error?.field === 'message' || undefined} aria-describedby={describedBy('message')} />
            {fieldError('message')}
          </label>
          <div className="hp" aria-hidden="true">
            <label>
              Leave this empty
              <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
            </label>
          </div>
          {error && !error.field && (
            <p className="contact__error" role="alert">
              {error.message}
            </p>
          )}
          {error?.field && (
            <p className="visually-hidden" role="alert">
              {error.message}
            </p>
          )}
          <button className="btn" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send to the studio'}
          </button>
        </form>
      )}
    </section>
  );
}
