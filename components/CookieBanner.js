'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const GA_ID = 'G-TF0NCH6E16';
const KEY = 'anacruses_cookie_consent';

// Storage can be blocked by the browser, so never let that break the page.
function readChoice() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
function saveChoice(value) {
  try { localStorage.setItem(KEY, value); } catch { /* the banner will simply ask again */ }
}

// Google Analytics is only loaded here, after someone accepts. Nothing goes to Google before that.
function startAnalytics() {
  window[`ga-disable-${GA_ID}`] = false;
  if (document.getElementById('ga-script')) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { cookie_flags: 'SameSite=None;Secure' });
  const script = document.createElement('script');
  script.id = 'ga-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function stopAnalytics() {
  window[`ga-disable-${GA_ID}`] = true;
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_ga(_|$)/.test(n)).forEach((n) => {
    domains.forEach((d) => {
      document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`;
    });
  });
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const choice = readChoice();
    if (choice === 'accepted') startAnalytics();
    else {
      stopAnalytics(); // also clears analytics cookies left from before this was fixed
      if (choice !== 'declined') setVisible(true);
    }
    const open = () => setVisible(true); // "Cookie settings" in the footer
    window.addEventListener('open-cookie-settings', open);
    return () => window.removeEventListener('open-cookie-settings', open);
  }, []);

  function accept() {
    saveChoice('accepted');
    startAnalytics();
    setVisible(false);
  }

  function decline() {
    saveChoice('declined');
    stopAnalytics();
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div role="region" aria-label="Cookie settings" style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: '#0C3C60',
      borderTop: '3px solid #9EE0E0',
      padding: '16px 24px',
    }}>
      <div style={{
        maxWidth: '1152px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <p style={{ color: '#cbd5e1', fontSize: '13px', margin: 0, maxWidth: '680px', lineHeight: '1.5' }}>
          We&apos;d like to use Google Analytics cookies to understand how visitors use our site. They&apos;re only set if you accept.
          See our{' '}
          <Link href="/privacy" style={{ color: '#9EE0E0', textDecoration: 'underline' }}>
            Privacy Policy
          </Link>{' '}
          for details.
        </p>
        <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
          <button
            onClick={decline}
            style={{
              background: 'transparent',
              border: '1px solid #64748b',
              color: '#cbd5e1',
              padding: '8px 16px',
              borderRadius: '4px',
              fontSize: '13px',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            Decline
          </button>
          <button
            onClick={accept}
            style={{
              background: '#9EE0E0',
              border: 'none',
              color: '#0C3C60',
              padding: '8px 16px',
              borderRadius: '4px',
              fontSize: '13px',
              fontWeight: '700',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            Accept cookies
          </button>
        </div>
      </div>
    </div>
  );
}
