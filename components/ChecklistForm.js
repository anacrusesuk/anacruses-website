'use client';

import { useEffect, useState } from 'react';

const INPUT = 'w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-accent';

// Shared by the ISO 9001, 27001 and 45001 checklist pages.
// The submit handler lives in React, not an inline script, so it works however the visitor
// reaches the page. Inline scripts don't run when someone follows a link within the site.
export default function ChecklistForm({ standard }) {
  const [ready, setReady] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { setReady(true); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const form = new FormData(e.currentTarget);
    const text = (key) => String(form.get(key) || '').trim();
    const email = text('email');
    setError('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSending(true);
    try {
      const res = await fetch(`/.netlify/functions/iso${standard}-download`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          name: text('name'),
          company: text('company'),
          newsletter: form.get('newsletter') === 'on',
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Unknown error');
      window.location.href = `/iso-${standard}-thank-you`;
    } catch {
      setSending(false);
      setError('Something went wrong — please try again or email rob.pragnell@anacruses.co.uk directly.');
    }
  }

  // method="post" keeps personal details out of the page address if the handler ever fails to load.
  return (
    <form method="post" noValidate onSubmit={handleSubmit}>
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-navy mb-1">First name <span className="text-gray-500 font-normal">(optional)</span></label>
          <input type="text" id="name" name="name" placeholder="e.g. Sarah" className={INPUT} />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-navy mb-1">Work email address <span className="text-red-500">*</span></label>
          <input type="email" id="email" name="email" placeholder="you@yourcompany.co.uk" required className={INPUT} />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-navy mb-1">Company <span className="text-gray-500 font-normal">(optional)</span></label>
          <input type="text" id="company" name="company" placeholder="e.g. Smith Engineering Ltd" className={INPUT} />
        </div>
        <label className="flex items-start gap-2 text-xs text-gray-600 cursor-pointer">
          <input type="checkbox" id="newsletter" name="newsletter" className="mt-0.5" />
          <span>Also send me the fortnightly ISO Insights newsletter (optional).</span>
        </label>
        <button type="submit" disabled={!ready || sending} className="btn-primary w-full text-center">
          {sending ? 'Sending…' : 'Send me the checklist →'}
        </button>
        {error && <p role="alert" className="text-red-500 text-xs">{error}</p>}
      </div>
    </form>
  );
}
