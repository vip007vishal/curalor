/**
 * CURALOR — main.js
 * Core vanilla JS: nav scroll, reveal observer, active link, dynamic year, config binding
 */

document.addEventListener('DOMContentLoaded', () => {
  initEntryAnimation();
  initHeroGlitter();
  bindConfig();
  initScrollNav();
  initActiveLink();
  initReveal();
  initYear();
  initCursor();
});

/* ── Config binding ── */
function bindConfig() {
  if (typeof CURALOR_CONFIG === 'undefined') return;
  const C = CURALOR_CONFIG;

  sel('[data-cfg="phone"]').forEach(el => {
    el.textContent = C.contact.phone;
    if (el.tagName === 'A') el.href = `tel:${C.contact.phoneClean}`;
  });
  sel('[data-cfg="whatsapp"]').forEach(el => {
    el.textContent = C.contact.whatsappDisplay;
    if (el.tagName === 'A') el.href = waLink();
  });
  sel('[data-cfg="email"]').forEach(el => {
    el.textContent = C.contact.email;
    if (el.tagName === 'A') el.href = `mailto:${C.contact.email}`;
  });
  sel('[data-cfg="address"]').forEach(el => {
    const a = C.contact.address;
    el.textContent = `${a.line1}, ${a.line2}, ${a.city} – ${a.pincode}`;
  });
  sel('[data-cfg="hours-wd"]').forEach(el => { el.textContent = C.hours.weekdays; });
  sel('[data-cfg="hours-we"]').forEach(el => { el.textContent = C.hours.weekends; });
  sel('[data-cfg="hours-cl"]').forEach(el => { el.textContent = C.hours.closed; });
  sel('[data-cfg="ig-handle"]').forEach(el => { el.textContent = C.social.instagramHandle; });
  sel('[data-cfg="ig-link"]').forEach(el => {
    if (el.tagName === 'A') el.href = C.social.instagram;
  });
}

/* ── Nav scrolled state ── */
function initScrollNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ── Active nav link highlight ── */
function initActiveLink() {
  let page = location.pathname.split('/').pop();
  if (!page || page === '') page = 'index.html';
  sel('.nav-links a, .nav-drawer-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
}

/* ── Intersection observer reveal ── */
function initReveal() {
  const targets = sel('.reveal, .reveal-left, .reveal-right, .stagger');
  if (!targets.length || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('in'));
    return;
  }
  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        o.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });
  targets.forEach(el => obs.observe(el));
}

/* ── Dynamic year ── */
function initYear() {
  sel('.js-year').forEach(el => { el.textContent = new Date().getFullYear(); });
}

/* ── Luxury Interactive Cursor ── */
function initCursor() {
  if (window.matchMedia && window.matchMedia('(hover: none) or (pointer: coarse)').matches) return;
  if (document.querySelector('.curalor-cursor-dot')) return;

  const dot = document.createElement('div');
  dot.className = 'curalor-cursor-dot';
  dot.setAttribute('aria-hidden', 'true');

  const ring = document.createElement('div');
  ring.className = 'curalor-cursor-ring';
  ring.setAttribute('aria-hidden', 'true');

  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;
  let isHovered = false;
  let isClicking = false;
  let isHidden = true;

  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    if (isHidden) {
      isHidden = false;
      dot.classList.add('visible');
      ring.classList.add('visible');
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    isHidden = true;
    dot.classList.remove('visible');
    ring.classList.remove('visible');
  });

  document.addEventListener('mouseenter', () => {
    isHidden = false;
    dot.classList.add('visible');
    ring.classList.add('visible');
  });

  window.addEventListener('mousedown', () => {
    isClicking = true;
    ring.classList.add('clicking');
  });

  window.addEventListener('mouseup', () => {
    isClicking = false;
    ring.classList.remove('clicking');
  });

  function renderRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    const scale = isHovered ? 1.55 : (isClicking ? 0.82 : 1);
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${scale})`;
    requestAnimationFrame(renderRing);
  }
  requestAnimationFrame(renderRing);

  const interactiveSelector = 'a, button, .btn, .gallery-item, .card, .insta-cell, .accord-btn, [role="button"], select, label, .filter-btn, .portfolio-asym-item, input[type="submit"], input[type="button"], .lightbox-close, .lightbox-nav';
  const textInputSelector = 'input[type="text"], input[type="email"], input[type="tel"], input[type="search"], input[type="date"], textarea';

  document.addEventListener('mouseover', e => {
    if (e.target.closest(textInputSelector)) {
      ring.classList.add('text-mode');
    } else if (e.target.closest(interactiveSelector)) {
      isHovered = true;
      ring.classList.add('hovering');
      dot.classList.add('hovering');
    }
  }, { passive: true });

  document.addEventListener('mouseout', e => {
    if (e.target.closest(textInputSelector)) {
      ring.classList.remove('text-mode');
    }
    if (e.target.closest(interactiveSelector)) {
      isHovered = false;
      ring.classList.remove('hovering');
      dot.classList.remove('hovering');
    }
  }, { passive: true });
}

/* ── Helpers ── */
function sel(q, ctx = document) { return Array.from(ctx.querySelectorAll(q)); }
function waLink(msg) {
  const num = (typeof CURALOR_CONFIG !== 'undefined')
    ? CURALOR_CONFIG.contact.whatsapp.replace(/\+/g, '')
    : '919876543210';
  const m = encodeURIComponent(msg || (typeof CURALOR_CONFIG !== 'undefined' ? CURALOR_CONFIG.booking.whatsappGreeting : ''));
  return `https://wa.me/${num}?text=${m}`;
}

window.waLink = waLink;
window.sel = sel;

/* ─── Entry Animation (Splash Intro with BG Audio & Smooth Cinematic Max Zoom) ─── */
function initEntryAnimation() {
  const screen = document.getElementById('curalor-entry-screen');
  if (!screen) return;

  const isReload = window.performance && (
    (performance.navigation && performance.navigation.type === 1) ||
    (performance.getEntriesByType && performance.getEntriesByType('navigation')[0] && performance.getEntriesByType('navigation')[0].type === 'reload')
  );
  const isFresh = !sessionStorage.getItem('curalor_intro_seen');
  const forceIntro = window.location.search.includes('intro');

  // If already seen in this session and not reloaded/forced, dismiss immediately
  if (!isFresh && !isReload && !forceIntro) {
    screen.remove();
    document.body.classList.remove('intro-active');
    return;
  }

  document.body.classList.add('intro-active');
  const skipBtn = document.getElementById('intro-skip-btn');
  const soundBtn = document.getElementById('intro-sound-btn');
  const audioEl = document.getElementById('curalor-entry-audio');

  let hasExited = false;

  /* ─── Reworked High-Resilience Audio Engine ─── */
  const audioManager = {
    el: audioEl,
    btn: soundBtn,
    isPlaying: false,
    isMuted: false,
    fadeTimer: null,
    retryTimer: null,
    unlockEvents: [
      'pointerdown', 'mousedown', 'touchstart', 'touchend',
      'keydown', 'keyup', 'click', 'wheel', 'scroll',
      'focus', 'pageshow', 'visibilitychange'
    ],

    init() {
      if (!this.el) return;
      this.el.muted = false;
      this.el.volume = 1.0;

      // Always show Sound On by default
      this.updateUI('playing');

      // Preload audio explicitly
      try {
        this.el.load();
      } catch (_) {}

      // If audio is buffered and ready, ensure playback runs
      this.el.addEventListener('canplay', () => {
        if (!this.isPlaying && !this.isMuted) {
          this.play();
        }
      });

      // 1. Immediate unmuted trigger
      this.play();

      // 2. Multi-event transparent unlock (without asking or tapping button)
      const onActivity = (e) => {
        if (e && e.target && typeof e.target.closest === 'function') {
          if (e.target.closest('#intro-skip-btn') || e.target.closest('#intro-sound-btn')) return;
        }
        if (!this.isPlaying && !this.isMuted) {
          this.play();
        }
      };

      this.unlockEvents.forEach(evt => {
        window.addEventListener(evt, onActivity, { passive: true, capture: true });
        document.addEventListener(evt, onActivity, { passive: true, capture: true });
      });

      // 3. Heartbeat retry while intro is running
      this.retryTimer = setInterval(() => {
        if (this.isPlaying || this.isMuted || hasExited) {
          clearInterval(this.retryTimer);
          return;
        }
        this.play();
      }, 150);

      // 4. Clean button toggle
      this.btn?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggle();
      });
    },

    play() {
      if (this.isMuted || !this.el) return;
      if (!this.el.paused && this.el.currentTime > 0) {
        this.isPlaying = true;
        if (this.retryTimer) clearInterval(this.retryTimer);
        this.updateUI('playing');
        return;
      }
      if (this.fadeTimer) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
      this.el.muted = false;
      this.el.volume = 1.0;
      const p = this.el.play();
      if (p !== undefined) {
        p.then(() => {
          this.isPlaying = true;
          if (this.retryTimer) clearInterval(this.retryTimer);
          this.updateUI('playing');
        }).catch(() => {
          this.isPlaying = false;
        });
      }
    },

    stop(fadeDuration = 0.8) {
      if (this.retryTimer) clearInterval(this.retryTimer);
      if (!this.el) return;
      if (this.fadeTimer) clearInterval(this.fadeTimer);
      const steps = 16;
      const stepTime = (fadeDuration * 1000) / steps;
      const stepDec = (this.el.volume || 1.0) / steps;

      this.fadeTimer = setInterval(() => {
        const nextVol = this.el.volume - stepDec;
        if (nextVol > 0.02) {
          this.el.volume = nextVol;
        } else {
          this.el.volume = 0;
          this.el.pause();
          clearInterval(this.fadeTimer);
          this.fadeTimer = null;
        }
      }, stepTime);
    },

    toggle() {
      if (this.isMuted) {
        // User clicked to unmute / turn sound on
        this.isMuted = false;
        this.play();
        this.updateUI('playing');
      } else {
        // User clicked to mute
        this.isMuted = true;
        this.isPlaying = false;
        if (this.el) {
          try { this.el.pause(); } catch (_) {}
        }
        this.updateUI('muted');
      }
    },

    updateUI(state) {
      if (!this.btn) return;
      const label = this.btn.querySelector('.intro-sound-label');
      const onIcon = this.btn.querySelector('.sound-icon-on');
      const offIcon = this.btn.querySelector('.sound-icon-off');

      this.btn.classList.remove('is-playing', 'is-muted');

      if (state === 'muted') {
        this.btn.classList.add('is-muted');
        if (label) label.textContent = 'Muted';
        if (onIcon) onIcon.style.display = 'none';
        if (offIcon) offIcon.style.display = 'block';
      } else {
        this.btn.classList.add('is-playing');
        if (label) label.textContent = 'Sound On';
        if (onIcon) onIcon.style.display = 'block';
        if (offIcon) offIcon.style.display = 'none';
      }
    }
  };

  audioManager.init();

  // 4. Exit / Reveal Sequence with Blur & Fade Out End Animation
  function exitIntro() {
    if (hasExited) return;
    hasExited = true;
    sessionStorage.setItem('curalor_intro_seen', 'true');

    // Trigger Blur and Fade Out End Animation
    screen.classList.remove('is-unveiling');
    screen.classList.add('is-blur-fade');

    // Fade out audio gracefully over 1.0s to harmonize with the visual dissolve
    audioManager.stop(1.0);

    // Stage 2: After blur and fade out completes (950ms), unlock page and remove screen
    setTimeout(() => {
      document.body.classList.remove('intro-active');
      if (screen.parentNode) screen.remove();
    }, 950);
  }

  // Auto transition after handwriting completes (~3.6s)
  const timer = setTimeout(exitIntro, 3600);

  // Dedicated skip button
  skipBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    clearTimeout(timer);
    exitIntro();
  });

  // Escape key to skip
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      clearTimeout(timer);
      exitIntro();
    }
  });
}

/* ═══════════════ HERO PURPLE GLITTER ENGINE & TOGGLE ═══════════════ */
function initHeroGlitter() {
  const hero = document.querySelector('.hero');
  const canvas = document.querySelector('.hero-glitter');
  const toggleBtn = document.getElementById('hero-glitter-toggle');
  if (!hero || !canvas || !canvas.getContext) return;

  const ctx = canvas.getContext('2d');
  const TAU = Math.PI * 2;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Deep purple palette — mid tones read best under screen blend */
  const COLORS = [
    '201,184,240',  /* lavender-pale */
    '176,146,235',  /* lavender      */
    '147,102,247',  /* violet        */
    '183,148,255',  /* lilac         */
    '210,190,255',  /* icy lilac     */
    '128,90,215'    /* amethyst      */
  ];

  /* Travel direction: bottom-right → top-left */
  const DX = -Math.SQRT1_2;
  const DY = -Math.SQRT1_2;

  let w = 0, h = 0;
  let particles = [];
  let spritePool = [];
  let rafId = null, lastTs = 0, clock = 0;
  let inView = true;

  /* ─── Toggle State & LocalStorage ─── */
  let isEnabled = true;
  try {
    const saved = localStorage.getItem('curalor_glitter');
    if (saved !== null) {
      isEnabled = (saved === 'on');
    }
  } catch (_) {}

  function updateToggleUI() {
    if (!toggleBtn) return;
    toggleBtn.setAttribute('aria-pressed', isEnabled ? 'true' : 'false');
    toggleBtn.classList.toggle('is-active', isEnabled);
    toggleBtn.classList.toggle('is-off', !isEnabled);
    const statusEl = toggleBtn.querySelector('.glitter-toggle-status');
    if (statusEl) {
      statusEl.textContent = isEnabled ? 'ON' : 'OFF';
    }
  }

  function setGlitterState(active, save = true) {
    isEnabled = active;
    if (save) {
      try {
        localStorage.setItem('curalor_glitter', isEnabled ? 'on' : 'off');
      } catch (_) {}
    }
    updateToggleUI();
    if (isEnabled) {
      canvas.style.opacity = '1';
      if (inView && !document.hidden && !reduceMotion) {
        start();
      }
    } else {
      canvas.style.opacity = '0';
      stop();
      ctx.clearRect(0, 0, w, h);
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      setGlitterState(!isEnabled, true);
    });
  }

  /* ────────────────────────────────────────────────────────
     Shape paths — drawn onto a sprite's offscreen canvas
     ──────────────────────────────────────────────────────── */
  function pathDiamond(g, cx, cy, r) {
    g.moveTo(cx, cy - r);
    g.lineTo(cx + r * 0.55, cy);
    g.lineTo(cx, cy + r);
    g.lineTo(cx - r * 0.55, cy);
    g.closePath();
  }
  function pathStar4(g, cx, cy, r) {
    const inn = r * 0.32;
    g.moveTo(cx, cy - r);
    g.lineTo(cx + inn, cy - inn);
    g.lineTo(cx + r, cy);
    g.lineTo(cx + inn, cy + inn);
    g.lineTo(cx, cy + r);
    g.lineTo(cx - inn, cy + inn);
    g.lineTo(cx - r, cy);
    g.lineTo(cx - inn, cy - inn);
    g.closePath();
  }
  function pathHex(g, cx, cy, r) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.closePath();
  }
  function pathPentIrregular(g, cx, cy, r) {
    for (let i = 0; i < 5; i++) {
      const a  = (i / 5) * TAU - Math.PI / 2 + (Math.random() - 0.5) * 0.55;
      const rr = r * (0.72 + Math.random() * 0.45);
      const x  = cx + Math.cos(a) * rr;
      const y  = cy + Math.sin(a) * rr;
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.closePath();
  }
  function pathSquare(g, cx, cy, r) {
    const s = r * 0.72;
    g.rect(cx - s, cy - s, s * 2, s * 2);
  }
  function pathTriIrregular(g, cx, cy, r) {
    for (let i = 0; i < 3; i++) {
      const a  = (i / 3) * TAU - Math.PI / 2 + (Math.random() - 0.5) * 0.6;
      const rr = r * (0.85 + Math.random() * 0.35);
      const x  = cx + Math.cos(a) * rr;
      const y  = cy + Math.sin(a) * rr;
      if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.closePath();
  }

  const SHAPES = [pathDiamond, pathStar4, pathHex, pathPentIrregular, pathSquare, pathTriIrregular];

  /* ────────────────────────────────────────────────────────
     Pre-render a realistic glitter flake sprite (64×64)
     ──────────────────────────────────────────────────────── */
  function makeFlakeSprite(rgb, shapeFn) {
    const S  = 64;
    const c  = document.createElement('canvas');
    c.width = S; c.height = S;
    const g  = c.getContext('2d');
    const cx = S / 2, cy = S / 2;
    const R  = S / 2 - 2;

    /* 1 — soft outer bloom (light scattered around the flake) */
    const bloom = g.createRadialGradient(cx, cy, 0, cx, cy, R);
    bloom.addColorStop(0,    `rgba(${rgb},0.55)`);
    bloom.addColorStop(0.35, `rgba(${rgb},0.16)`);
    bloom.addColorStop(1,    `rgba(${rgb},0)`);
    g.fillStyle = bloom;
    g.fillRect(0, 0, S, S);

    /* 2 — flake body path */
    g.beginPath();
    shapeFn(g, cx, cy, R * 0.62);

    /* 3 — body fill: white specular (upper-left) → purple edges */
    const body = g.createRadialGradient(
      cx - R * 0.28, cy - R * 0.32, R * 0.02,
      cx,            cy,            R * 0.72
    );
    body.addColorStop(0,    'rgba(255,255,255,0.98)');
    body.addColorStop(0.18, 'rgba(255,255,255,0.85)');
    body.addColorStop(0.40, `rgba(${rgb},0.95)`);
    body.addColorStop(0.75, `rgba(${rgb},0.55)`);
    body.addColorStop(1,    `rgba(${rgb},0.12)`);
    g.fillStyle = body;
    g.fill();

    /* 4 — facet edge stroke */
    g.strokeStyle = 'rgba(255,255,255,0.62)';
    g.lineWidth   = S * 0.018;
    g.lineJoin    = 'round';
    g.stroke();

    /* 5 — secondary off-centre hot-spot (faceted glint) */
    const sp = g.createRadialGradient(
      cx + R * 0.18, cy + R * 0.22, 0,
      cx + R * 0.18, cy + R * 0.22, R * 0.28
    );
    sp.addColorStop(0,   'rgba(255,255,255,0.85)');
    sp.addColorStop(0.5, 'rgba(255,255,255,0.32)');
    sp.addColorStop(1,   'rgba(255,255,255,0)');
    g.fillStyle = sp;
    g.beginPath();
    g.arc(cx + R * 0.18, cy + R * 0.22, R * 0.28, 0, TAU);
    g.fill();

    return c;
  }

  function buildSpritePool() {
    spritePool = [];
    for (let i = 0; i < 24; i++) {
      const rgb   = COLORS[(Math.random() * COLORS.length) | 0];
      const shape = SHAPES[(Math.random() * SHAPES.length) | 0];
      spritePool.push(makeFlakeSprite(rgb, shape));
    }
  }

  /* ────────────────────────────────────────────────────────
     Sizing
     ──────────────────────────────────────────────────────── */
  function resize() {
    const rect = hero.getBoundingClientRect();
    const nw = Math.round(rect.width);
    const nh = Math.round(rect.height);
    if (!nw || !nh) return;
    if (nw === w && nh === h && particles.length) return;

    w = nw; h = nh;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width  = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width  = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    build();
  }

  /* ────────────────────────────────────────────────────────
     Particles
     ──────────────────────────────────────────────────────── */
  function build() {
    let target = Math.round((w * h) / 7000);
    target = Math.max(60, Math.min(220, target));
    particles = [];
    for (let i = 0; i < target; i++) particles.push(makeParticle(true));
  }

  function makeParticle(scatter) {
    const depth    = 0.25 + Math.random() * 0.75;
    const feature  = Math.random() < 0.12;                       /* hero sparkle */
    const baseSize = 0.6 + depth * 1.1 + (feature ? 1.3 : 0);

    const p = {
      x: 0, y: 0,
      depth:        depth,
      feature:      feature,
      sprite:       spritePool[(Math.random() * spritePool.length) | 0],
      size:         baseSize,
      baseAlpha:    0.55 + depth * 0.40,
      speed:        12 + depth * 30, /* Calibrated slow, serene luxury float */
      rot:          Math.random() * TAU,
      rotVel:       (Math.random() - 0.5) * (0.25 + depth * 0.75),  /* gentle rad/sec */
      shinePhase:   Math.random() * TAU,
      shineSpeed:   1.4 + Math.random() * 2.6,
      twinklePhase: Math.random() * TAU,
      twinkleSpeed: 0.6 + Math.random() * 1.1,
      twinkle:      1
    };

    if (scatter) {
      p.x = Math.random() * w;
      p.y = Math.random() * h;
    } else if (Math.random() < w / (w + h)) {
      p.x = Math.random() * w;
      p.y = h + 14;
    } else {
      p.x = w + 14;
      p.y = Math.random() * h;
    }
    return p;
  }

  function update(dt) {
    const cull = 80;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += DX * p.speed * dt;
      p.y += DY * p.speed * dt;
      p.rot += p.rotVel * dt;
      p.shinePhase   = (p.shinePhase   + p.shineSpeed   * dt) % TAU;
      p.twinklePhase = (p.twinklePhase + p.twinkleSpeed * dt) % TAU;
      p.twinkle = 0.78 + 0.22 * Math.sin(p.twinklePhase);
      if (p.x < -cull || p.y < -cull) particles[i] = makeParticle(false);
    }
  }

  /* ────────────────────────────────────────────────────────
     Render — two passes
     ──────────────────────────────────────────────────────── */
  function render() {
    ctx.clearRect(0, 0, w, h);

    /* ── Pass 1 · flake bodies (solid, source-over) ── */
    ctx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      ctx.save();
      ctx.globalAlpha = p.baseAlpha * p.twinkle;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const half = p.size * 0.5;
      ctx.drawImage(p.sprite, -half, -half, p.size, p.size);
      ctx.restore();
    }

    /* ── Pass 2 · glint bursts (additive, lighter) ── */
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      /* Sharp peak — flake only "catches" the light briefly */
      const g = Math.pow(Math.max(0, Math.sin(p.shinePhase)), 10);
      if (g < 0.025) continue;

      const burstR = p.size * (0.5 + g * (p.feature ? 1.6 : 1.2));

      /* soft radial bloom */
      const rg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, burstR);
      rg.addColorStop(0,    `rgba(255,255,255,${g * 0.95})`);
      rg.addColorStop(0.22, `rgba(245,235,255,${g * 0.55})`);
      rg.addColorStop(0.55, `rgba(190,150,255,${g * 0.18})`);
      rg.addColorStop(1,    'rgba(150,110,220,0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(p.x, p.y, burstR, 0, TAU);
      ctx.fill();

      /* 4-point cross flare — only on brighter peaks */
      if (g > 0.35) {
        const arm   = burstR * (1.15 + g * 0.85);
        const lineW = Math.max(0.6, p.size * 0.22 + g * 0.9);

        const lgH = ctx.createLinearGradient(p.x - arm, p.y, p.x + arm, p.y);
        lgH.addColorStop(0,   'rgba(255,255,255,0)');
        lgH.addColorStop(0.5, `rgba(255,255,255,${g * 0.90})`);
        lgH.addColorStop(1,   'rgba(255,255,255,0)');
        ctx.fillStyle = lgH;
        ctx.fillRect(p.x - arm, p.y - lineW / 2, arm * 2, lineW);

        const lgV = ctx.createLinearGradient(p.x, p.y - arm, p.x, p.y + arm);
        lgV.addColorStop(0,   'rgba(255,255,255,0)');
        lgV.addColorStop(0.5, `rgba(255,255,255,${g * 0.90})`);
        lgV.addColorStop(1,   'rgba(255,255,255,0)');
        ctx.fillStyle = lgV;
        ctx.fillRect(p.x - lineW / 2, p.y - arm, lineW, arm * 2);
      }
    }

    ctx.globalCompositeOperation = 'source-over';
  }

  /* ────────────────────────────────────────────────────────
     Loop
     ──────────────────────────────────────────────────────── */
  function frame(ts) {
    if (!isEnabled) return;
    rafId = requestAnimationFrame(frame);
    if (!lastTs) lastTs = ts;
    let dt = (ts - lastTs) / 1000;
    lastTs = ts;
    if (dt > 0.05) dt = 0.05;
    clock += dt;
    update(dt);
    render();
  }

  function start() {
    if (!isEnabled || reduceMotion || rafId !== null || !inView || document.hidden) return;
    lastTs = 0;
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  /* ────────────────────────────────────────────────────────
     Wiring
     ──────────────────────────────────────────────────────── */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      if (reduceMotion && isEnabled) render();
    }, 180);
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      if (inView) {
        if (isEnabled) start();
      } else {
        stop();
      }
    }, { threshold: 0 }).observe(hero);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stop();
    } else if (isEnabled) {
      start();
    }
  });

  /* Boot */
  buildSpritePool();
  resize();
  updateToggleUI();
  if (!isEnabled) {
    canvas.style.opacity = '0';
  } else if (reduceMotion) {
    render();
  } else {
    start();
  }
}
