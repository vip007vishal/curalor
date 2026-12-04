/**
 * CURALOR — contact.js
 * Contact form validation, instant WhatsApp Concierge dispatch,
 * and email fallback composition.
 */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('.form-field').forEach(f => f.classList.remove('has-error'));

    const name    = getVal('contact-name');
    const email   = getVal('contact-email');
    const phone   = getVal('contact-phone') || 'Not provided';
    const subject = getVal('contact-subject') || 'General Concierge Inquiry';
    const message = getVal('contact-message');

    if (!name.trim())                          { markErr('contact-name');    valid = false; }
    if (!email.trim() || !email.includes('@')) { markErr('contact-email');   valid = false; }
    if (!message.trim())                       { markErr('contact-message'); valid = false; }

    if (!valid) return;

    const to = (typeof CURALOR_CONFIG !== 'undefined') ? CURALOR_CONFIG.contact.email : 'concierge@curalor.com';
    const mailSubject = encodeURIComponent(`[CURALOR Atelier Inquiry] ${subject} — ${name}`);
    const mailBody    = encodeURIComponent(`Guest Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nSubject: ${subject}\n\nMessage:\n${message}\n\nSent via curalor.com contact concierge.`);
    const mailto      = `mailto:${to}?subject=${mailSubject}&body=${mailBody}`;

    const waMsg = [
      '✦ *CURALOR ATELIER — GUEST MESSAGE* ✦',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      `👤 *Name:* ${name}`,
      `📧 *Email:* ${email}`,
      `📞 *Phone:* ${phone}`,
      `🏷️ *Subject:* ${subject}`,
      `📝 *Message:* ${message}`,
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '_Transmitted via curalor.com contact form._'
    ].join('\n');

    const waUrl = (typeof waLink !== 'undefined') ? waLink(waMsg) : `https://wa.me/919876543210?text=${encodeURIComponent(waMsg)}`;

    const fb = document.getElementById('contact-feedback');
    if (fb) {
      fb.classList.add('show');
      fb.innerHTML = `
        <h4 style="color:var(--chartreuse); margin-bottom:0.5rem;">✦ Message Prepared for Dispatch</h4>
        <p style="margin-bottom:1.2rem; font-size:0.94rem; line-height:1.7;">
          Choose your preferred method below to connect with our Lavelle Road atelier reception:
        </p>
        <div style="display:flex; gap:0.8rem; flex-wrap:wrap;">
          <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-primary">Transmit on WhatsApp (Fastest) &rarr;</a>
          <a href="${mailto}" class="btn btn-ghost">Open Email Client &rarr;</a>
        </div>
      `;
      fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
});

function getVal(id) { 
  return (document.getElementById(id)?.value || '').trim(); 
}

function markErr(id) {
  const el = document.getElementById(id);
  if (el) el.closest('.form-field')?.classList.add('has-error');
}
