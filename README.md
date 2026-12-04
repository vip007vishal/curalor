# CURALOR — Luxury Beauty Atelier

> **Tagline:** *"THE ART OF FEELING UNMISTAKABLY YOU."*  
> **Brand Statement:** *"Beauty, thoughtfully redefined."*

CURALOR is an award-winning creative concept and multi-page static website for an exclusive luxury beauty atelier, salon, and bridal studio. It blends high-fashion editorial aesthetics, cinematic photography, sophisticated typography, interactive Three.js 3D depth, and seamless jQuery micro-interactions.

---

## 1. Technological Architecture

The project has been architected strictly with permissible, modern static web standards:

- **Core:** Semantic HTML5, CSS3 (Modern Flexbox, CSS Grid, Custom Design Variables), Vanilla JavaScript (ES6+).
- **Interactive 3D Layer:** [Three.js](https://threejs.org/) (r128 pinned CDN) for the ambient, pointer-reactive abstract luxury beauty sculpture.
- **Micro-Interaction Layer:** [jQuery](https://jquery.com/) (v3.7.1 pinned CDN) for accessible accordions, drawer navigation, and smooth scrolls.
- **Strictly Framework-Free:** No React, Vue, Next.js, Bootstrap, Tailwind, or backend dependencies. Runs directly in any modern browser and deploys to any static hosting service (GitHub Pages, Vercel, Netlify, Cloudflare Pages, S3).

---

## 2. Multi-Page Architecture

The atelier includes ten complete, standalone HTML pages:

1. [`index.html`](file:///c:/Users/Vishal/Documents/Curalor%20set%201/index.html) — **Homepage**: Cinematic 3D hero sculpture, brand philosophy, signature service highlights, editorial pillars, transformations preview, and dynamic lookbook teaser.
2. [`about.html`](file:///c:/Users/Vishal/Documents/Curalor%20set%201/about.html) — **About CURALOR**: Philosophy, craft ethos, and the 4-stage client care journey (Consultation, Formulation, Execution, Aftercare).
3. [`services.html`](file:///c:/Users/Vishal/Documents/Curalor%20set%201/services.html) — **Services Directory**: Searchable and filterable menu across Hair, Skin, Makeup, Bridal, Nails, and Grooming with direct booking parameter handoff.
4. [`bridal.html`](file:///c:/Users/Vishal/Documents/Curalor%20set%201/bridal.html) — **Bridal Suite & Occasions**: The Bridal Essential, The Complete Bridal Experience, and Signature Celebration packages, plus wedding date checking form.
5. [`gallery.html`](file:///c:/Users/Vishal/Documents/Curalor%20set%201/gallery.html) — **Portfolio Lookbook**: Masonry layout with category filtering and an accessible high-resolution lightbox modal supporting arrow and escape keys.
6. [`team.html`](file:///c:/Users/Vishal/Documents/Curalor%20set%201/team.html) — **Our Artists**: Refined artist portfolios featuring Creative Directors, Master Bridal Artists, and Senior Aestheticians.
7. [`offers.html`](file:///c:/Users/Vishal/Documents/Curalor%20set%201/offers.html) — **Curated Packages**: Authentic treatment rituals and atelier gift voucher invitations.
8. [`booking.html`](file:///c:/Users/Vishal/Documents/Curalor%20set%201/booking.html) — **Appointment Enquiry**: Conversion-focused enquiry form with validation, past-date blocking, URL query pre-population, and WhatsApp concierge formatting.
9. [`contact.html`](file:///c:/Users/Vishal/Documents/Curalor%20set%201/contact.html) — **Contact & Location**: Atelier coordinates on Lavelle Road, Bengaluru, operating hours, interactive dark map embed, and mail concierge dispatch.
10. [`faq.html`](file:///c:/Users/Vishal/Documents/Curalor%20set%201/faq.html) — **FAQs & Policies**: Accessible multi-category accordion addressing appointments, patch tests, sterilizations, deposits, and hygiene standards.

---

## 3. Official Colour Tokens & Palette

| Token | Hex | Usage |
|---|---|---|
| Obsidian Black | `#0C0A10` | Primary backdrop & canvas environment |
| Velvet Charcoal | `#17131D` | Secondary cards and surface sections |
| Deep Plum | `#21182B` | Elevated panels & luxury feature modules |
| Royal Amethyst | `#7950C8` | Primary brand purple & primary CTA actions |
| Dark Purple | `#51327F` | Deep jewel-toned accents and 3D metallic textures |
| Soft Lavender | `#A78AE6` | Subheadings, editorial accents, and rim lighting |
| Chartreuse | `#C4D82E` | Small distinctive accents, tags, and indicators |
| Ivory Mist | `#F3EFF7` | Primary display & heading typography |
| Muted Lavender Grey | `#BDB5C7` | Secondary body text |
| Subtle Border | `#393140` | Architectural dividers and card outlines |

---

## 4. Central Configuration Guide

All business details, telephone numbers, hours, and WhatsApp parameters are controlled centrally in [`assets/js/config.js`](file:///c:/Users/Vishal/Documents/Curalor%20set%201/assets/js/config.js).

To update the atelier phone, address, or operating hours, edit `CURALOR_CONFIG`:

```javascript
const CURALOR_CONFIG = {
  brand: {
    name: "CURALOR",
    tagline: "THE ART OF FEELING UNMISTAKABLY YOU.",
    ...
  },
  contact: {
    phone: "+91 98765 43210",
    phoneClean: "+919876543210",
    whatsapp: "+919876543210",
    email: "concierge@curalor.com",
    address: {
      line1: "Pavilion 4, The Royal Crescent",
      line2: "Lavelle Road, Richmond Park",
      city: "Bengaluru",
      ...
    }
  },
  hours: {
    weekdays: "Tuesday – Saturday: 10:00 AM – 8:00 PM",
    weekends: "Sunday: 11:00 AM – 7:00 PM",
    closed: "Monday: Closed"
  }
};
```
All pages automatically bind these details via `data-config` HTML attributes at runtime.

---

## 5. Three.js 3D Sculpture Implementation

The homepage hero renders an abstract floral-geometric luxury sculpture created using procedural Three.js primitives:
- Smooth flowing metallic Torus Knot in Royal Amethyst.
- Multiple floating translucent rings in Soft Lavender (`MeshPhysicalMaterial` with transmission and low roughness).
- Central geometric core in Chartreuse.
- Ambient particle dust and soft directional lighting.
- Pointer-responsive parallax damping (`requestAnimationFrame`).
- **Graceful degradation:** If WebGL is unavailable or the user enables `prefers-reduced-motion`, a luxury gradient background is preserved without visual stutter or error.

---

## 6. How to Run Locally

Because this project is a static frontend website, no build step or node package manager is required.

### Method 1: Python Local Server
```bash
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your web browser.

### Method 2: VS Code Live Server / Any Static Server
Right-click `index.html` and click **"Open with Live Server"**, or drag `index.html` into any modern browser (Chrome, Edge, Firefox, Safari).

---

## 7. Verification Checklist

- [x] All 10 HTML pages created and interconnected.
- [x] Central navigation with sticky header, active page markers, and mobile drawer.
- [x] Three.js hero sculpture with mouse-parallax, responsive resize, and fallback.
- [x] jQuery interactions: Accessible FAQ accordions, mobile menu toggle, back-to-top.
- [x] Services filtering and live search with dynamic category updates.
- [x] URL parameter pre-population between services and appointment booking form.
- [x] Appointment enquiry validation with past-date blocking and WhatsApp message encoding.
- [x] Lightbox portfolio modal with keyboard navigation (Esc, Left, Right).
- [x] Semantic HTML5, WCAG 2.2 AA accessibility practices, and JSON-LD LocalBusiness metadata.

