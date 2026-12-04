/**
 * CURALOR — gallery.js
 * Visual Lookbook: Interactive Expanding Showcase, Category Filter,
 * Rich Editorial Cards, and Accessible High-Resolution Lightbox with Filmstrip.
 */

const GALLERY = [
  {
    id: 1,
    title: "Sculpted Waves & Velvet Shine",
    cat: "hair",
    catLabel: "Hair Artistry",
    ratio: "tall",
    src: "assets/images/s7.avif",
    artist: "Meera Nair",
    artistRole: "Creative Hair Director",
    details: "Precision shear architecture & botanical gloss finish with camellia elixir.",
    serviceSlug: "haircut-styling"
  },
  {
    id: 2,
    title: "Luminescent Dewy Skin Prep",
    cat: "skin",
    catLabel: "Skin Therapy",
    ratio: "standard",
    src: "assets/images/s27.avif",
    artist: "Tara Varma",
    artistRole: "Principal Aesthetician",
    details: "Hydra-dermabrasion with oxygenated botanical serum and micro-vibration.",
    serviceSlug: "hydra-facial"
  },
  {
    id: 3,
    title: "Haute Couture Bridal Harmony",
    cat: "bridal",
    catLabel: "Bridal Suite",
    ratio: "tall",
    src: "assets/images/s36.avif",
    artist: "Devika Joshi",
    artistRole: "Bridal Principal",
    details: "24K gold foil veil drape & heirloom temple jewellery setting.",
    serviceSlug: "bridal-couture"
  },
  {
    id: 4,
    title: "Amethyst Chrome Gel Extensions",
    cat: "nails",
    catLabel: "Nail Atelier",
    ratio: "square",
    src: "assets/images/s35.avif",
    artist: "Rohan Sen",
    artistRole: "Master Nail Couturier",
    details: "Multi-tonal holographic chrome with velvet-touch scratchproof topcoat.",
    serviceSlug: "nail-couture"
  },
  {
    id: 5,
    title: "Midnight Velvet Dramatic Eyes",
    cat: "makeup",
    catLabel: "Makeup Artistry",
    ratio: "standard",
    src: "assets/images/s13.avif",
    artist: "Ananya Rao",
    artistRole: "Lead Visage Artist",
    details: "Smoky obsidian pigment layering & handcrafted weightless silk lash clusters.",
    serviceSlug: "editorial-makeup"
  },
  {
    id: 6,
    title: "The CURALOR Atelier Sanctuary",
    cat: "interiors",
    catLabel: "Atelier Spaces",
    ratio: "wide",
    src: "assets/images/s5.avif",
    artist: "Atelier Architecture",
    artistRole: "Private Suite 01",
    details: "Acoustic privacy louvers, natural travertine, & circadian therapeutic lighting.",
    serviceSlug: "sanctuary-experience"
  },
  {
    id: 7,
    title: "Sun-Kissed Caramel Balayage",
    cat: "hair",
    catLabel: "Hair Artistry",
    ratio: "standard",
    src: "assets/images/s32.avif",
    artist: "Meera Nair",
    artistRole: "Creative Hair Director",
    details: "Freehand dimensional lightening with bond-strengthening organic lipid infusion.",
    serviceSlug: "balayage-colour"
  },
  {
    id: 8,
    title: "Regal Kundan & Vermilion Bridal",
    cat: "bridal",
    catLabel: "Bridal Suite",
    ratio: "tall",
    src: "assets/images/s37.avif",
    artist: "Devika Joshi",
    artistRole: "Bridal Principal",
    details: "Heritage crimson bridal visage with handcrafted Kundan mathapatti alignment.",
    serviceSlug: "bridal-regal"
  },
  {
    id: 9,
    title: "Cellular Sculpting & Dermal Glow",
    cat: "skin",
    catLabel: "Skin Therapy",
    ratio: "square",
    src: "assets/images/s4.avif",
    artist: "Tara Varma",
    artistRole: "Principal Aesthetician",
    details: "Micro-current facial contouring and peptide-rich collagen biocellulose veil.",
    serviceSlug: "cellular-sculpt"
  },
  {
    id: 10,
    title: "Editorial Studio Contour & Base",
    cat: "makeup",
    catLabel: "Makeup Artistry",
    ratio: "tall",
    src: "assets/images/s14.avif",
    artist: "Ananya Rao",
    artistRole: "Lead Visage Artist",
    details: "Studio flash-calibrated HD complexion matching with satin micro-finish.",
    serviceSlug: "editorial-makeup"
  },
  {
    id: 11,
    title: "Couture Keratin & Liquid Glass Finish",
    cat: "hair",
    catLabel: "Hair Artistry",
    ratio: "standard",
    src: "assets/images/s19.avif",
    artist: "Meera Nair",
    artistRole: "Creative Hair Director",
    details: "Formaldehyde-free amino silk sealant yielding mirror-like high reflectivity.",
    serviceSlug: "keratin-glass"
  },
  {
    id: 12,
    title: "Heritage Temple Gold & Jasmine Braid",
    cat: "bridal",
    catLabel: "Bridal Suite",
    ratio: "tall",
    src: "assets/images/s3.avif",
    artist: "Devika Joshi",
    artistRole: "Bridal Principal",
    details: "Traditional South Indian heirloom floral braid with fresh hand-strung jasmine.",
    serviceSlug: "bridal-temple"
  },
  {
    id: 13,
    title: "Botanical Phyto-Infusion Therapy",
    cat: "skin",
    catLabel: "Skin Therapy",
    ratio: "standard",
    src: "assets/images/s6.avif",
    artist: "Tara Varma",
    artistRole: "Principal Aesthetician",
    details: "Cold-pressed alpine herbal concentrates delivered via cooling cryo-globes.",
    serviceSlug: "botanical-facial"
  },
  {
    id: 14,
    title: "Minimalist Champagne Gold Line Art",
    cat: "nails",
    catLabel: "Nail Atelier",
    ratio: "square",
    src: "assets/images/s40.avif",
    artist: "Rohan Sen",
    artistRole: "Master Nail Couturier",
    details: "Precision 24K gold foil pin-striping over sheer Japanese cashmere nude gel.",
    serviceSlug: "nail-couture"
  },
  {
    id: 15,
    title: "Gala Evening Radiance & Fine Lashes",
    cat: "makeup",
    catLabel: "Makeup Artistry",
    ratio: "standard",
    src: "assets/images/hero1.avif",
    artist: "Ananya Rao",
    artistRole: "Lead Visage Artist",
    details: "Golden-hour strobe highlight technique paired with individually mapped lashes.",
    serviceSlug: "evening-gala"
  },
  {
    id: 16,
    title: "Private Treatment Sanctuary & Wash Suite",
    cat: "interiors",
    catLabel: "Atelier Spaces",
    ratio: "wide",
    src: "assets/images/s21.avif",
    artist: "Atelier Architecture",
    artistRole: "Hydro-Therapy Suite",
    details: "Ergonomic fully-reclining shiatsu wash chairs with organic aromatherapy mist.",
    serviceSlug: "sanctuary-experience"
  }
];

let active = [...GALLERY];
let lightboxIdx = 0;
let isZoomed = false;

document.addEventListener('DOMContentLoaded', () => {
  initExpandingCards();
  
  const grid = document.getElementById('gallery-grid');
  if (grid) {
    renderGallery(GALLERY, grid);
    setupFilters(grid);
  }
  
  setupLightbox();
});

/**
 * ══════════════════════════════════════════════════════════════
 * 1. EXPANDING CARDS ACCORDION SHOWCASE
 * ══════════════════════════════════════════════════════════════
 */
function initExpandingCards() {
  const cards = document.querySelectorAll('.expanding-card');
  if (!cards.length) return;

  function setActiveCard(cardToActivate) {
    cards.forEach(c => {
      c.classList.remove('active');
      c.setAttribute('aria-expanded', 'false');
    });
    cardToActivate.classList.add('active');
    cardToActivate.setAttribute('aria-expanded', 'true');
  }

  cards.forEach(card => {
    // Mouse hover activates smooth expansion
    card.addEventListener('mouseenter', () => setActiveCard(card));
    // Click locks card and enables direct action
    card.addEventListener('click', (e) => {
      if (!e.target.closest('a') && !e.target.closest('.js-expand-inspect')) {
        setActiveCard(card);
      }
    });
    // Keyboard accessibility
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (!e.target.closest('a') && !e.target.closest('.js-expand-inspect')) {
          e.preventDefault();
          setActiveCard(card);
        }
      }
    });
  });

  // Inspect buttons inside expanding cards launch lightbox
  document.querySelectorAll('.js-expand-inspect').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetId = parseInt(btn.dataset.galleryId, 10);
      const matchIdx = active.findIndex(item => item.id === targetId);
      if (matchIdx !== -1) {
        openLightbox(matchIdx);
      } else {
        // Find in full gallery if currently filtered
        const fullIdx = GALLERY.findIndex(item => item.id === targetId);
        if (fullIdx !== -1) {
          active = [...GALLERY];
          document.querySelectorAll('.gallery-filter-btn').forEach(b => b.classList.remove('active'));
          const allBtn = document.querySelector('.gallery-filter-btn[data-cat="all"]');
          if (allBtn) allBtn.classList.add('active');
          const grid = document.getElementById('gallery-grid');
          if (grid) renderGallery(active, grid);
          openLightbox(fullIdx);
        }
      }
    });
  });
}

/**
 * ══════════════════════════════════════════════════════════════
 * 2. GALLERY GRID RENDERING & FILTERING
 * ══════════════════════════════════════════════════════════════
 */
function renderGallery(items, grid) {
  active = items;
  if (!items.length) {
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:5rem 1rem; color:var(--silver);">
        <p style="font-family:var(--font-serif); font-size:1.6rem; color:var(--ivory); margin-bottom:0.5rem;">No Works Found</p>
        <p style="font-size:0.9rem;">Please select another discipline from the filter bar above.</p>
      </div>`;
    return;
  }

  grid.innerHTML = items.map((item, idx) => `
    <div class="gallery-item ${item.ratio}" data-cat="${item.cat}" data-idx="${idx}" tabindex="0" role="button" aria-label="Inspect ${item.title} by ${item.artist}">
      <img src="${item.src}" alt="${item.title} — ${item.catLabel} at CURALOR" loading="lazy">
      
      <!-- Gold Corner Accents -->
      <span class="gallery-corner tl" aria-hidden="true"></span>
      <span class="gallery-corner br" aria-hidden="true"></span>
      
      <!-- Top Inspect Badge -->
      <div class="gallery-badge-inspect" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
        </svg>
        <span>Inspect</span>
      </div>

      <!-- Bottom Info Overlay -->
      <div class="gallery-item-info">
        <div class="gallery-item-cat-row">
          <span class="gallery-item-cat">${item.catLabel}</span>
          <span class="gallery-item-artist-pill">${item.artist}</span>
        </div>
        <h3 class="gallery-item-title">${item.title}</h3>
        <p class="gallery-item-sub">${item.details}</p>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.gallery-item').forEach(el => {
    el.addEventListener('click', () => openLightbox(+el.dataset.idx));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(+el.dataset.idx);
      }
    });
  });
}

function setupFilters(grid) {
  document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gallery-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      const items = cat === 'all' ? GALLERY : GALLERY.filter(i => i.cat === cat);
      renderGallery(items, grid);
    });
  });
}

/**
 * ══════════════════════════════════════════════════════════════
 * 3. HIGH-RESOLUTION LIGHTBOX WITH FILMSTRIP
 * ══════════════════════════════════════════════════════════════
 */
function setupLightbox() {
  const modal      = document.getElementById('lightbox');
  const closeBtn   = document.getElementById('lightbox-close');
  const prevBtn    = document.getElementById('lightbox-prev');
  const nextBtn    = document.getElementById('lightbox-next');
  const zoomBtn    = document.getElementById('lightbox-zoom');
  const mainImg    = document.getElementById('lightbox-image');

  if (!modal) return;

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => navigate(-1));
  nextBtn?.addEventListener('click', () => navigate(1));

  // Zoom button toggle
  if (zoomBtn && mainImg) {
    zoomBtn.addEventListener('click', () => toggleZoom());
    mainImg.addEventListener('click', () => toggleZoom());
  }

  // Backdrop click closes
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.classList.contains('lightbox-backdrop')) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
    if (e.key === 'z' || e.key === 'Z') toggleZoom();
  });
}

function toggleZoom() {
  const img = document.getElementById('lightbox-image');
  const zoomBtn = document.getElementById('lightbox-zoom');
  if (!img) return;
  isZoomed = !isZoomed;
  if (isZoomed) {
    img.classList.add('is-zoomed');
    if (zoomBtn) {
      zoomBtn.classList.add('active');
      zoomBtn.setAttribute('title', 'Reset Zoom (Z)');
      zoomBtn.setAttribute('aria-label', 'Reset Zoom');
    }
  } else {
    img.classList.remove('is-zoomed');
    if (zoomBtn) {
      zoomBtn.classList.remove('active');
      zoomBtn.setAttribute('title', 'Zoom In (Z)');
      zoomBtn.setAttribute('aria-label', 'Zoom In');
    }
  }
}

function resetZoom() {
  const img = document.getElementById('lightbox-image');
  const zoomBtn = document.getElementById('lightbox-zoom');
  if (img) img.classList.remove('is-zoomed');
  if (zoomBtn) zoomBtn.classList.remove('active');
  isZoomed = false;
}

function openLightbox(idx) {
  if (!active[idx]) return;
  lightboxIdx = idx;
  resetZoom();
  updateLightbox();
  renderFilmstrip();
  
  const modal = document.getElementById('lightbox');
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('menu-open');
}

function closeLightbox() {
  const modal = document.getElementById('lightbox');
  if (!modal) return;
  resetZoom();
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('menu-open');
}

function navigate(dir) {
  if (!active.length) return;
  resetZoom();
  lightboxIdx = (lightboxIdx + dir + active.length) % active.length;
  updateLightbox();
  syncFilmstrip();
}

function updateLightbox() {
  const item = active[lightboxIdx];
  if (!item) return;

  const img      = document.getElementById('lightbox-image');
  const title    = document.getElementById('lightbox-title');
  const desc     = document.getElementById('lightbox-desc');
  const counter  = document.getElementById('lightbox-counter');
  const catBadge = document.getElementById('lightbox-cat-badge');
  const artistEl = document.getElementById('lightbox-artist');
  const bookBtn  = document.getElementById('lightbox-book-btn');

  if (img) {
    img.src = item.src;
    img.alt = `${item.title} — CURALOR Editorial Lookbook`;
  }
  if (title)    title.textContent = item.title;
  if (desc)     desc.textContent  = item.details;
  if (counter)  counter.textContent = `${String(lightboxIdx + 1).padStart(2, '0')} / ${String(active.length).padStart(2, '0')}`;
  if (catBadge) catBadge.textContent = item.catLabel;
  if (artistEl) artistEl.textContent = `Artistry: ${item.artist} (${item.artistRole})`;
  if (bookBtn)  bookBtn.href = `booking.html?service=${item.serviceSlug || 'custom'}`;
}

function renderFilmstrip() {
  const strip = document.getElementById('lightbox-filmstrip');
  if (!strip) return;

  strip.innerHTML = active.map((item, idx) => `
    <button class="filmstrip-thumb ${idx === lightboxIdx ? 'active' : ''}" data-idx="${idx}" aria-label="Jump to ${item.title}">
      <img src="${item.src}" alt="${item.title}">
    </button>
  `).join('');

  strip.querySelectorAll('.filmstrip-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      const targetIdx = +thumb.dataset.idx;
      if (targetIdx !== lightboxIdx) {
        resetZoom();
        lightboxIdx = targetIdx;
        updateLightbox();
        syncFilmstrip();
      }
    });
  });

  syncFilmstrip();
}

function syncFilmstrip() {
  const strip = document.getElementById('lightbox-filmstrip');
  if (!strip) return;

  const thumbs = strip.querySelectorAll('.filmstrip-thumb');
  thumbs.forEach((th, idx) => {
    if (idx === lightboxIdx) {
      th.classList.add('active');
      th.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    } else {
      th.classList.remove('active');
    }
  });
}
