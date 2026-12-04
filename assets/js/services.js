/**
 * CURALOR — services.js
 * Master Services Directory with High-Fashion Editorial Photography,
 * Curated Inclusions, Real-Time Search & Category Filtering,
 * and Seamless Appointment Parameter Handoff.
 */

const SERVICES = [
  {
    id: "s01",
    name: "Architectural Haircut & Bespoke Styling",
    cat: "hair",
    catLabel: "Hair Design",
    price: "₹1,800 – ₹3,500",
    duration: "60 mins",
    badge: "Signature",
    img: "assets/images/s7.avif",
    desc: "In-depth face-shape and scalp consultation followed by precision scissor architecture, botanical wash, and an editorial blowout tailored to your natural movement.",
    highlights: [
      "Face-Shape & Bone Structure Mapping",
      "Organic Phyto-Wash & Scalp Massage",
      "Effortless Runway Blowdry Finish"
    ]
  },
  {
    id: "s02",
    name: "Couture Keratin Smoothening",
    cat: "hair",
    catLabel: "Hair Design",
    price: "₹6,500+",
    duration: "3.5 hrs",
    badge: "Popular",
    img: "assets/images/s19.avif",
    desc: "Deep restorative protein infusion eliminating frizz and humidity vulnerability while preserving natural body, velvet movement, and liquid-glass shine.",
    highlights: [
      "Formaldehyde-Free Botanical Keratin",
      "Thermal Sealing & Moisture Lock",
      "Includes Take-Home Care Compendium"
    ]
  },
  {
    id: "s03",
    name: "Deep Restorative Botanical Hair Spa",
    cat: "hair",
    catLabel: "Hair Design",
    price: "₹2,400+",
    duration: "75 mins",
    badge: "Relaxation",
    img: "assets/images/s21.avif",
    desc: "A sensory scalp sanctuary combining essential phyto-oils, targeted acupressure scalp massage, micro-mist warm steam infusion, and a nourishing hair bath.",
    highlights: [
      "Acupressure Scalp & Neck Massage",
      "Warm Micro-Mist Essential Steam",
      "Intense Cuticle Repair Mask"
    ]
  },
  {
    id: "s04",
    name: "Editorial Balayage & Bespoke Highlights",
    cat: "hair",
    catLabel: "Hair Design",
    price: "₹5,500+",
    duration: "3 hrs",
    badge: "Artistry",
    img: "assets/images/s32.avif",
    desc: "Hand-painted dimensional color calibrated to your skin undertone. Powered by Olaplex bond-builders and sealed with a high-gloss tonal glazing.",
    highlights: [
      "Custom Undertone Color Chemistry",
      "Olaplex Plex Bond-Protection",
      "Seamless Multi-Month Grow-Out Line"
    ]
  },
  {
    id: "s05",
    name: "Signature Wash & Velvet Blowdry",
    cat: "hair",
    catLabel: "Hair Design",
    price: "₹1,200+",
    duration: "45 mins",
    badge: "Atelier Quick",
    img: "assets/images/s24.avif",
    desc: "A sensory hair bath using curated Kérastase cleansers, thermal protection shield, and a sculpted round-brush blowout with touchable bounce.",
    highlights: [
      "Sensory Scalp Rinse & Massage",
      "Weightless Heat Defense Primer",
      "Couture Wave or Sleek Finish"
    ]
  },
  {
    id: "s06",
    name: "Luminescence Hydra-Infusion Facial",
    cat: "skin",
    catLabel: "Skin Therapy",
    price: "₹3,800+",
    duration: "75 mins",
    badge: "Bestseller",
    img: "assets/images/s27.avif",
    desc: "Ultrasonic pore refinement, deep hyaluronic cellular infusion, chilled jade stone lymphatic drainage, and an oxygenated hydration seal.",
    highlights: [
      "Dermal Moisture Level Analysis",
      "Cold Jade Contouring Therapy",
      "Pure Botanical Hyaluronic Seal"
    ]
  },
  {
    id: "s07",
    name: "Deep Pore Purifying & De-Tan Therapy",
    cat: "skin",
    catLabel: "Skin Therapy",
    price: "₹3,200+",
    duration: "60 mins",
    badge: "Restorative",
    img: "assets/images/s4.avif",
    desc: "Enzyme exfoliation, botanical steam, painless ultrasonic pore clearing, and a marine algae treatment mask that reverses sun-induced stress.",
    highlights: [
      "Natural Fruit Enzyme Micro-Peel",
      "Ultrasonic Comedone Extraction",
      "Mineral Seaweed Calming Mask"
    ]
  },
  {
    id: "s08",
    name: "Sculpting Peptide & Collagen Lifting",
    cat: "skin",
    catLabel: "Skin Therapy",
    price: "₹4,800+",
    duration: "90 mins",
    badge: "Anti-Age",
    img: "assets/images/s12.avif",
    desc: "Targeted facial architecture utilizing microcurrent toning and concentrated bio-peptides to sculpt cheekbones, define the jawline, and plump fine lines.",
    highlights: [
      "Microcurrent Muscle Stimulation",
      "Bio-Active Marine Collagen Serum",
      "Neck & Décolleté Lymphatic Release"
    ]
  },
  {
    id: "s09",
    name: "Evening Atelier Party Glamour",
    cat: "makeup",
    catLabel: "Makeup Artistry",
    price: "₹4,500+",
    duration: "75 mins",
    badge: "Evening",
    img: "assets/images/s13.avif",
    desc: "Skin-first radiant base, bespoke eye sculpting, individual flutter lashes, and aTransfer-proof 12-hour setting veil engineered for cocktail evenings and galas.",
    highlights: [
      "Flawless Demi-Matte Skin Base",
      "Curated Individual Lash Placement",
      "Custom Blended Lip Formulation"
    ]
  },
  {
    id: "s10",
    name: "High-Definition Editorial Makeup",
    cat: "makeup",
    catLabel: "Makeup Artistry",
    price: "₹6,000+",
    duration: "90 mins",
    badge: "Artistry",
    img: "assets/images/s14.avif",
    desc: "Studio-calibrated makeup perfected under camera flash and natural sunlight. Precision sculpting designed for portraits, fashion shoots, and high-profile occasions.",
    highlights: [
      "Flash-Proof Micro-Pigment Application",
      "Precision Eyebrow & Lash Architecture",
      "Touch-Up Kit with Blotting Papers"
    ]
  },
  {
    id: "s11",
    name: "Bespoke Bridal Master Artistry",
    cat: "bridal",
    catLabel: "Bridal Suite",
    price: "Consultation",
    duration: "3 hrs",
    badge: "Master Suite",
    img: "assets/images/s36.avif",
    desc: "Exquisite ceremony transformation by our Creative Bridal Director. Includes pre-wedding skin preparation, couture veil anchoring, and deluxe emergency touch-up kit.",
    highlights: [
      "Private Secluded Bridal Suite",
      "Dupatta, Veil & Jewelry Architecture",
      "Full Deluxe Bridal Touch-Up Palette"
    ]
  },
  {
    id: "s12",
    name: "Reception & Sangeet Couture Look",
    cat: "bridal",
    catLabel: "Bridal Suite",
    price: "Consultation",
    duration: "2.5 hrs",
    badge: "Occasion",
    img: "assets/images/hero5.avif",
    desc: "Sophisticated contemporary glamour crafted to endure hours of celebration, dance, and reception lighting without creasing or fading.",
    highlights: [
      "Enduring High-Humidity Base",
      "Architectural Bun or Hollywood Waves",
      "Saree & Lehenga Pleat Pinning"
    ]
  },
  {
    id: "s13",
    name: "Haute Gel Extensions & Nail Art",
    cat: "nails",
    catLabel: "Nail Atelier",
    price: "₹2,600+",
    duration: "90 mins",
    badge: "Couture",
    img: "assets/images/s35.avif",
    desc: "Custom sculpted extensions with mirror chrome sheens, hand-painted minimalist botanical motifs, or delicate champagne gold French foils.",
    highlights: [
      "Low-Odor Hypoallergenic Gel Formulas",
      "Hand-Painted Bespoke Nail Art",
      "Cuticle Nourishment Oil Seal"
    ]
  },
  {
    id: "s14",
    name: "Botanical Manicure & Pedicure Ritual",
    cat: "nails",
    catLabel: "Nail Atelier",
    price: "₹2,200+",
    duration: "80 mins",
    badge: "Relaxation",
    img: "assets/images/s17.avif",
    desc: "Warm mineral soak, Himalayan pink salt exfoliation, deep cuticle conditioning, whipped shea butter massage, and durable high-shine polish.",
    highlights: [
      "Autoclave Sterilized Tools Unsealed In View",
      "Himalayan Salt & Rose Exfoliation",
      "Extended Hand & Calf Pressure Massage"
    ]
  },
  {
    id: "s15",
    name: "Brow Architecture & Precision Shaping",
    cat: "grooming",
    catLabel: "Grooming & Body",
    price: "₹600+",
    duration: "45 mins",
    badge: "Precision",
    img: "assets/images/s31.avif",
    desc: "Facial harmony caliper measurement, organic cotton threading, aloe brow tinting, and gentle low-temperature peelable waxes safe for sensitive skin.",
    highlights: [
      "Golden Ratio Facial Mapping",
      "Organic Aloe Vera Post-Care Gel",
      "Custom Brow Tinting Shade Matching"
    ]
  },
  {
    id: "s16",
    name: "Velvet Rose & Coffee Body Polishing",
    cat: "grooming",
    catLabel: "Grooming & Body",
    price: "₹4,200+",
    duration: "90 mins",
    badge: "Body Care",
    img: "assets/images/s2.avif",
    desc: "Full-body artisanal walnut, rosehip and roasted Arabica coffee exfoliation followed by an ultra-nourishing warm sweet almond oil hydration cocoon.",
    highlights: [
      "Full Body Micro-Grain Exfoliation",
      "Aromatherapeutic Warm Shower Rinse",
      "Deep Hydration Botanical Oil Glaze"
    ]
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('svc-grid');
  if (!grid) return;

  renderAll(SERVICES, grid);
  setupFilters(grid);
  setupSearch(grid);
  setupUrlCategory();
});

function renderAll(list, grid) {
  if (!grid) grid = document.getElementById('svc-grid');
  if (grid) grid.classList.add('in');
  if (!list.length) {
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:4.5rem 1rem; border:1px dashed var(--border); border-radius:4px; background:rgba(255,255,255,0.015);">
        <div style="font-size:2rem; color:var(--chartreuse); margin-bottom:1rem;">✦</div>
        <p style="font-family:var(--font-serif); font-size:1.8rem; color:var(--ivory); margin-bottom:0.6rem; font-weight:300;">No Treatments Found</p>
        <p style="color:var(--silver); max-width:440px; margin:0 auto 1.5rem; line-height:1.7;">No services matched your keyword or current filter. Reset below to explore the complete atelier collection.</p>
        <button onclick="resetFilters()" class="btn btn-primary">Show All Atelier Services</button>
      </div>`;
    return;
  }

  grid.innerHTML = list.map(s => `
    <article class="card service-card" data-cat="${s.cat}" data-category="${s.cat}">
      <div class="card-media">
        <span class="card-tag ${s.badge === 'Signature' || s.badge === 'Bestseller' ? 'gold' : ''}">${s.badge || s.catLabel}</span>
        <img src="${s.img}" alt="${s.name}" loading="lazy">
      </div>
      <div class="card-body">
        <p class="eyebrow ${s.badge === 'Signature' ? 'gold' : ''}" style="font-size:0.68rem; margin-bottom:0.4rem;">${s.catLabel}</p>
        <h3 style="margin-top:0.2rem; margin-bottom:0.45rem; font-size:1.35rem; line-height:1.25;">${s.name}</h3>
        <p class="card-duration" style="margin-bottom:0.9rem;">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline-block; vertical-align:middle; margin-right:4px;" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
          Duration: ${s.duration}
        </p>
        <p style="font-size:0.9rem; color:var(--silver); line-height:1.7; flex:1; margin-bottom:1.25rem;">${s.desc}</p>
        <ul class="card-features" aria-label="Key Highlights">
          ${s.highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>
        <div class="card-foot">
          <div class="card-price">${s.price}</div>
          <a href="booking.html?service=${encodeURIComponent(s.name)}&category=${encodeURIComponent(s.cat)}" class="btn btn-primary" style="padding:0.6rem 1.3rem; font-size:0.7rem;">
            Reserve Session
          </a>
        </div>
      </div>
    </article>
  `).join('');
}

function getActiveCategory() {
  const activeBtn = document.querySelector('.filter-btn.active');
  return activeBtn ? (activeBtn.getAttribute('data-filter') || activeBtn.getAttribute('data-cat') || 'all') : 'all';
}

function getSearchQuery() {
  return (document.getElementById('svc-search')?.value || '').toLowerCase().trim();
}

function applyFilters() {
  const cat = getActiveCategory();
  const q   = getSearchQuery();
  const grid = document.getElementById('svc-grid');
  if (!grid) return;

  const filtered = SERVICES.filter(s => {
    const catOk = cat === 'all' || s.cat === cat;
    const qOk   = !q || 
      s.name.toLowerCase().includes(q) || 
      s.desc.toLowerCase().includes(q) || 
      s.catLabel.toLowerCase().includes(q) ||
      s.highlights.some(h => h.toLowerCase().includes(q));
    return catOk && qOk;
  });
  renderAll(filtered, grid);
}

function setupFilters(grid) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    });
  });
}

function setupSearch(grid) {
  const inp = document.getElementById('svc-search');
  if (inp) inp.addEventListener('input', applyFilters);
}

function resetFilters() {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  const allBtn = document.querySelector('.filter-btn[data-filter="all"]') || document.querySelector('.filter-btn[data-cat="all"]');
  if (allBtn) allBtn.classList.add('active');
  const inp = document.getElementById('svc-search');
  if (inp) inp.value = '';
  applyFilters();
}

function setupUrlCategory() {
  const p = new URLSearchParams(window.location.search);
  const cat = p.get('category');
  if (cat) {
    const btn = document.querySelector(`.filter-btn[data-filter="${cat}"]`) || document.querySelector(`.filter-btn[data-cat="${cat}"]`);
    if (btn) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    }
  }
}

window.resetFilters = resetFilters;
