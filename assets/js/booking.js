/**
 * CURALOR — booking.js
 * Form validation, dynamic category treatments, URL param pre-fill,
 * real-time date inspection, and WhatsApp concierge handoff.
 */

const CATEGORY_TREATMENTS = {
  hair: [
    "Architectural Haircut & Bespoke Styling",
    "Couture Keratin Smoothening",
    "Deep Restorative Botanical Hair Spa",
    "Editorial Balayage & Bespoke Highlights",
    "Signature Wash & Velvet Blowdry",
    "The Editorial Style Harmony Package"
  ],
  skin: [
    "Luminescence Hydra-Infusion Facial",
    "Deep Pore Purifying & De-Tan Therapy",
    "Sculpting Peptide & Collagen Lifting",
    "The Atelier Reset Ritual Package"
  ],
  makeup: [
    "Evening Atelier Party Glamour",
    "High-Definition Editorial Makeup",
    "The Celebration Radiance Duo Package"
  ],
  bridal: [
    "Bespoke Bridal Master Artistry",
    "The Complete Bridal Experience",
    "The Bridal Essential",
    "Reception & Sangeet Couture Look",
    "The Signature Celebration"
  ],
  nails: [
    "Haute Gel Extensions & Nail Art",
    "Botanical Manicure & Pedicure Ritual"
  ],
  grooming: [
    "Brow Architecture & Precision Shaping",
    "Velvet Rose & Coffee Body Polishing"
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  setMinDate();
  prefillFromUrl();
  initCategoryListener();
  initDateListener();
  initForm();
});

function setMinDate() {
  const d = document.querySelector('input[type="date"]');
  if (d) {
    const today = new Date().toISOString().split('T')[0];
    d.min = today;
  }
}

function prefillFromUrl() {
  const p = new URLSearchParams(window.location.search);
  const svc = p.get('service') || p.get('package');
  const cat = p.get('category');
  const artist = p.get('artist');

  if (cat) {
    const el = document.getElementById('booking-category');
    if (el) {
      [...el.options].forEach(o => { 
        if (o.value.toLowerCase() === cat.toLowerCase()) o.selected = true; 
      });
      updateDatalist(cat);
    }
  }

  if (svc) {
    const el = document.getElementById('booking-service');
    if (el) el.value = svc;
  }

  if (artist) {
    const el = document.getElementById('booking-artist');
    if (el) {
      [...el.options].forEach(o => { 
        if (o.value.toLowerCase().includes(artist.toLowerCase())) o.selected = true; 
      });
    }
  }
}

function initCategoryListener() {
  const catEl = document.getElementById('booking-category');
  if (!catEl) return;
  catEl.addEventListener('change', () => {
    updateDatalist(catEl.value);
  });
}

function updateDatalist(cat) {
  const datalist = document.getElementById('services-datalist');
  const hint = document.getElementById('service-hint');
  if (!datalist) return;

  const list = CATEGORY_TREATMENTS[cat] || Object.values(CATEGORY_TREATMENTS).flat();
  datalist.innerHTML = list.map(item => `<option value="${item}">`).join('');

  if (hint && list.length) {
    hint.style.display = 'block';
    hint.textContent = `✦ Suggested in this category: ${list.slice(0, 3).join(', ')}`;
  } else if (hint) {
    hint.style.display = 'none';
  }
}

function initDateListener() {
  const dateInput = document.getElementById('booking-date');
  const notice = document.getElementById('date-notice');
  if (!dateInput || !notice) return;

  dateInput.addEventListener('change', () => {
    if (!dateInput.value) {
      notice.style.display = 'none';
      return;
    }
    const day = new Date(dateInput.value).getUTCDay();
    // 1 is Monday
    if (day === 1) {
      notice.style.display = 'block';
      notice.innerHTML = `<span style="color:var(--chartreuse);">◆ Note:</span> Mondays are dedicated to master research &amp; education. Our concierge will prioritize your reservation for early Tuesday morning.`;
    } else {
      notice.style.display = 'none';
    }
  });
}

function initForm() {
  const form = document.getElementById('enquiry-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('.form-field').forEach(f => f.classList.remove('has-error'));

    const name   = getVal('booking-name');
    const phone  = getVal('booking-phone');
    const email  = getVal('booking-email') || 'Not provided';
    const cat    = getVal('booking-category');
    const svc    = getVal('booking-service');
    const date   = getVal('booking-date');
    const time   = getVal('booking-time') || 'Flexible';
    const artist = getVal('booking-artist') || 'Any Available Specialist';
    const notes  = getVal('booking-notes') || 'None';
    const consent= form.querySelector('#booking-consent');

    if (!name.trim())                           { markError('booking-name');    valid = false; }
    if ((phone.replace(/\D/g, '')).length < 10)  { markError('booking-phone');   valid = false; }
    if (!svc.trim())                            { markError('booking-service'); valid = false; }
    if (!date || new Date(date) < new Date(new Date().toDateString())) {
      markError('booking-date'); valid = false;
    }
    if (consent && !consent.checked)            { markError('booking-consent'); valid = false; }

    if (!valid) return;

    const msg = [
      '✨ *CURALOR ATELIER — APPOINTMENT RESERVATION ENQUIRY* ✨',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      `👤 *Client Name:* ${name}`,
      `📞 *Phone / WhatsApp:* ${phone}`,
      `📧 *Email:* ${email}`,
      `🏷️ *Category:* ${cat}`,
      `✦ *Requested Service:* ${svc}`,
      `📅 *Preferred Date:* ${date}`,
      `⏰ *Preferred Window:* ${time}`,
      `🎨 *Preferred Specialist:* ${artist}`,
      `📝 *Client Notes / Allergies:* ${notes}`,
      '━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
      '_Transmitted via curalor.com atelier concierge reservation system._'
    ].join('\n');

    const url = (typeof waLink !== 'undefined') ? waLink(msg) : `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;

    const fb = document.getElementById('booking-feedback');
    if (fb) {
      fb.classList.add('show');
      fb.innerHTML = `
        <h4 style="color:var(--chartreuse); margin-bottom:0.5rem;">✦ Appointment Enquiry Prepared</h4>
        <p style="margin-bottom:1.2rem; font-size:0.94rem; line-height:1.7;">
          Your reservation request for <strong>${svc}</strong> has been composed for our atelier concierge. Tap below to launch WhatsApp and finalize calendar scheduling.
        </p>
        <div style="display:flex; gap:0.8rem; flex-wrap:wrap;">
          <a href="${url}" target="_blank" rel="noopener" class="btn btn-primary">Open WhatsApp Concierge &rarr;</a>
          <button type="button" onclick="navigator.clipboard.writeText(decodeURIComponent('${encodeURIComponent(msg)}')).then(()=>alert('Enquiry copied to clipboard!'))" class="btn btn-ghost" style="font-size:0.72rem;">Copy Message</button>
        </div>
      `;
      fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    window.open(url, '_blank');
  });
}

function getVal(id) {
  return (document.getElementById(id)?.value || '').trim();
}

function markError(id) {
  const el = document.getElementById(id);
  if (el) el.closest('.form-field')?.classList.add('has-error');
}
