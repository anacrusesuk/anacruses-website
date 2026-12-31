// Escapes text so it can never be interpreted as HTML/links inside an email.
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Greeting uses the first name only. Keeps the full name if it starts with a title or an initial.
function firstName(full) {
  const parts = String(full || '').trim().split(/\s+/);
  const first = parts[0] || '';
  const bare = first.replace(/\./g, '');
  if (bare.length < 2 || /^(mr|mrs|ms|miss|mx|dr|prof|professor|sir|dame|lord|lady|rev|reverend)$/i.test(bare)) return parts.join(' ');
  return first;
}

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method not allowed' };
  }

  let email, name, company, newsletter = false;
  try {
    const body = JSON.parse(event.body);
    email = body.email ? body.email.trim().toLowerCase().slice(0, 254) : null;
    name  = body.name  ? body.name.trim().slice(0, 100)                : '';
    company = body.company ? String(body.company).trim().slice(0, 150) : '';
    newsletter = body.newsletter === true;
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid request' }) };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailPattern.test(email)) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Valid email required' }) };
  }

  // Safe versions for dropping into HTML emails (raw email/name still used for the Brevo API calls below).
  const safeName  = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company);

  const API_KEY = process.env.BREVO_API_KEY;
  const headers = {
    'accept':       'application/json',
    'content-type': 'application/json',
    'api-key':      API_KEY,
  };

  // 1. Add contact to Brevo List 6 (ISO 27001 Leads)
  try {
    const contactRes = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        email,
        attributes: company ? { FIRSTNAME: name, COMPANY: company } : { FIRSTNAME: name },
        listIds: newsletter ? [6, 3] : [6],
        updateEnabled: true,
      }),
    });
    if (!contactRes.ok && contactRes.status !== 409) {
      const err = await contactRes.text();
      console.error('Brevo contact error:', err);
      return { statusCode: 500, body: JSON.stringify({ error: 'Could not save contact' }) };
    }
  } catch (err) {
    console.error('Brevo contact fetch error:', err);
    return { statusCode: 500, body: JSON.stringify({ error: 'Network error saving contact' }) };
  }

  // 2. Send welcome email to the lead
  try {
    const emailRes = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        sender: {
          name:  'Rob Pragnell — Anacruses Associates',
          email: 'rob.pragnell@anacruses.co.uk',
        },
        to: [{ email, name: name || email }],
        replyTo: { email: 'rob.pragnell@anacruses.co.uk' },
        subject: 'Your ISO 27001 Certification Checklist',
        htmlContent: `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f6f8;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f8;padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
        <tr>
          <td style="background:#0C3C60;padding:28px 32px;">
            <img src="https://www.anacruses.co.uk/images/anacruses-logo-email.png" width="200" alt="Anacruses Associates" style="display:block;width:200px;max-width:100%;height:auto;border:0;color:#ffffff;font-size:18px;font-weight:bold;">
            <h1 style="margin:20px 0 0;color:#ffffff;font-size:22px;line-height:1.3;">Your ISO 27001 Certification Checklist</h1>
          </td>
        </tr>
        <tr>
          <td style="background:#ffffff;padding:32px;">
            <p style="margin:0 0 16px;color:#2D3748;font-size:15px;line-height:1.6;">${name ? `Hi ${escapeHtml(firstName(name))},` : 'Hi,'}</p>
            <p style="margin:0 0 16px;color:#2D3748;font-size:15px;line-height:1.6;">Thank you for downloading the ISO 27001 Certification Checklist. Your PDF is ready below.</p>
            <table cellpadding="0" cellspacing="0" style="margin:24px 0;">
              <tr>
                <td style="background:#17696F;border-radius:4px;">
                  <a href="https://www.anacruses.co.uk/ISO-27001-Certification-Checklist-UK.pdf"
                     style="display:inline-block;padding:14px 28px;color:#ffffff;font-weight:bold;font-size:15px;text-decoration:none;">
                    Download Your Checklist →
                  </a>
                </td>
              </tr>
            </table>
            <p style="margin:0 0 16px;color:#2D3748;font-size:15px;line-height:1.6;">The checklist covers all seven areas your certification body will examine — from scope and risk assessment through to internal audit and continual improvement. Every item marked <strong>Required</strong> must be evidenced before your Stage 2 audit.</p>
            <p style="margin:0 0 16px;color:#2D3748;font-size:15px;line-height:1.6;">If anything on the checklist raises questions about your own position, I am happy to have a free, no-obligation conversation. You can book a call at the link below or simply reply to this email.</p>
            <table cellpadding="0" cellspacing="0" style="margin:8px 0 24px;">
              <tr>
                <td style="border:2px solid #0C3C60;border-radius:4px;">
                  <a href="https://www.anacruses.co.uk/contact"
                     style="display:inline-block;padding:12px 24px;color:#0C3C60;font-weight:bold;font-size:14px;text-decoration:none;">
                    Book a free consultation
                  </a>
                </td>
              </tr>
            </table>
            <p style="margin:0;color:#2D3748;font-size:15px;line-height:1.6;">
              Best regards,<br><br>
              <strong>Rob Pragnell</strong><br>
              CQI/IRCA Certified Lead Auditor — ISO 9001, 14001 &amp; 45001<br>
              TRECCERT Certified Lead Auditor — ISO 27001 &amp; 42001<br>
              Anacruses Associates Ltd<br>
              <a href="https://www.anacruses.co.uk" style="color:#17696F;">anacruses.co.uk</a> &nbsp;|&nbsp;
              <a href="tel:07792259840" style="color:#17696F;">07792 259840</a><br><br>
<strong style="color:#0C3C60;">Management systems, done properly.</strong>
            </p>
          </td>
        </tr>
        <tr>
          <td style="background:#0C3C60;padding:16px 32px;">
            <p style="margin:0;color:#C9D6DC;font-size:12px;line-height:1.5;">
              You received this email because you requested the ISO 27001 Certification Checklist from anacruses.co.uk.
              Your data is held securely, and we never sell it or pass it on for marketing.
              If you would rather not hear from us again, just reply and say so.
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,
      }),
    });
    if (!emailRes.ok) {
      const err = await emailRes.text();
      console.error('Brevo email error:', err);
      return { statusCode: 500, body: JSON.stringify({ error: 'Could not send email' }) };
    }
  } catch (err) {
    console.error('Brevo email fetch error:', err);
    return { statusCode: 500, body: JSON.stringify({ error: 'Network error sending email' }) };
  }

  // 3. Send notification email to Rob
  try {
    await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        sender: {
          name:  'Anacruses Website',
          email: 'rob.pragnell@anacruses.co.uk',
        },
        to: [{ email: 'rob.pragnell@anacruses.co.uk', name: 'Rob Pragnell' }],
        subject: `New ISO 27001 lead: ${safeName || safeEmail}`,
        htmlContent: `
<html><body style="font-family:Arial,sans-serif;padding:24px;color:#2D3748;">
  <h2 style="color:#0C3C60;margin-top:0;">New ISO 27001 checklist download</h2>
  <table style="border-collapse:collapse;width:100%;max-width:480px;">
    <tr>
      <td style="padding:8px 12px;background:#EEF6F7;font-weight:bold;color:#0C3C60;width:120px;">Name</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;">${safeName || '(not provided)'}</td>
    </tr>
    <tr>
      <td style="padding:8px 12px;background:#EEF6F7;font-weight:bold;color:#0C3C60;">Email</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;"><a href="mailto:${safeEmail}" style="color:#17696F;">${safeEmail}</a></td>
    </tr>
    <tr>
      <td style="padding:8px 12px;background:#EEF6F7;font-weight:bold;color:#0C3C60;">Company</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;">${safeCompany || '(not provided)'}</td>
    </tr>
    <tr>
      <td style="padding:8px 12px;background:#EEF6F7;font-weight:bold;color:#0C3C60;">Source</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;">ISO 27001 Checklist download — anacruses.co.uk</td>
    </tr>
    <tr>
      <td style="padding:8px 12px;background:#EEF6F7;font-weight:bold;color:#0C3C60;">Time</td>
      <td style="padding:8px 12px;">${new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' })}</td>
    </tr>
  </table>
  <p style="margin-top:24px;">
    <a href="mailto:${safeEmail}?subject=Your ISO 27001 Certification Checklist"
       style="display:inline-block;background:#0C3C60;color:#ffffff;padding:10px 20px;border-radius:4px;text-decoration:none;font-weight:bold;">
      Reply to ${safeName || safeEmail} →
    </a>
  </p>
  <p style="color:#888;font-size:12px;margin-top:24px;">This lead has been added to Brevo ISO 27001 Leads (List 6).${newsletter ? ' Also added to the Anacruses Newsletter (List 3).' : ''}</p>
</body></html>`,
      }),
    });
  } catch (err) {
    // Notification failure should not affect the user experience
    console.error('Notification email error:', err);
  }

  return {
    statusCode: 200,
    body: JSON.stringify({ success: true }),
  };
};
