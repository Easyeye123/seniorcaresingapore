# Handoff — Senior Care Singapore (v2 — visual redesign)

**Domain:** https://seniorcaresingapore.com
**Operator:** Ezzogenics Pte Ltd
**v1 delivered:** 20 May 2026 — content-complete but visually rejected as too plain
**v2 delivered:** 21 May 2026 — full visual redesign with original custom SVG graphics

## What's getting

Two ZIPs in this delivery:

1. **`seniorcaresingapore_source.zip`** (76 KB) — full source repository.  `npm install`, edit, `npm run build`.  Excludes `node_modules/` and `dist/`.
2. **`seniorcaresingapore_cpanel.zip`** (132 KB) — flat deploy bundle.  Contents go straight into `public_html/` on cPanel.  Includes pre-rendered HTML, `sitemap.xml`, `robots.txt`, `.htaccess`, `404.html`, `favicon.svg`, `og-image.svg` and the bundled nav script.

## Redesign summary (v2)

The site now reads as a polished senior-care accessibility contractor brand rather than a text-heavy template.  Changes by file:

| File | Change |
|---|---|
| `src/components/illustrations.js` | Rebuilt from ~5 simple shapes to ~860 lines of original inline SVG. Adds full hero floor-plan scene, five per-service illustrations, and five blog diagrams. |
| `src/styles/site.css` | Rewritten to a polished design system (cards with shadows, rounded service tiles, pill tags, gradient hero, sticky frosted header, designed contact strip, diagram figure styling, numbered process steps). |
| `src/pages/home.js` | New hero composition with eyebrow tag, lead, dual CTAs and a trust strip; service cards now have full-bleed art panels; numbered process cards; blog cards with category pills. |
| `src/pages/services-index.js` | Same service-card pattern with art panels. |
| `src/pages/service-detail.js` | Per-slug illustration in a styled hero panel and a dual CTA row. |
| `src/pages/blog-index.js` | Resource cards now carry category pills (Ramps & access, Accessible WC, Dementia, Stroke recovery, WC aids). |
| `src/pages/blog/ramp-calculation.js` | Embedded **rise/run ramp diagram** with slope angle, handrail, level landings, wheelchair user, formula box. |
| `src/pages/blog/accessible-toilet.js` | Embedded **plan-view diagram** of the 1500 × 1750 mm accessible WC with grab bars, transfer zone, turning circle and outward-opening door. |
| `src/pages/blog/dementia-bathroom.js` | Embedded **dementia-friendly scene** showing contrasting seat, soft-light glow, open door, uncluttered floor zone, low night light, high-contrast grab bar. |
| `src/pages/blog/stroke-disability-home.js` | Embedded **plan-view bedroom** with bed transfer zone, Ø 1500 mm turning circle, switch and socket reach heights, and path to bathroom. |
| `src/pages/blog/wc-types-stroke.js` | Embedded **five-card visual comparison** of raised WC seat, grab bar, commode/shower chair, bidet spray and emergency call button. |

All graphics are **original simplified concept diagrams drawn from scratch as inline SVG** — no copyrighted document pages, no placeholder rectangles, no broken images.

### Visual system

- **Palette:** primary calm blue `#2c5f8a`, deeper `#1f476a`, teal `#5b9aa0`, warm amber `#c47b2c`, cream background `#f6f4ee`, soft blue tint `#eef3f8`.  All body text ≥ WCAG AA on its background.
- **Hero:** illustrated single-storey accessible home — entrance ramp with handrail, senior with caregiver in the living area, accessible bathroom with L-shaped grab bar, shower seat, WC with vertical grab bar, ø 1500 mm wheelchair turning circle and a floating SOS pendant callout.
- **Service cards:** each card has a full-bleed 16:10 illustration showing the concept (shower wall with grab bar + seat; ramp with handrails; cane / rollator / wheelchair line-up; SOS pendant beaming to caregiver phone; clipboard floor plan with checklist).
- **Numbered process:** four cards with circular step numbers replace the old plain list.
- **Pills, eyebrows, callouts, spec tables, refs blocks** all visually consistent across pages.
- **Mobile:** verified on 390 × 844; safe edge padding ≥ 14 px, no content touching screen edges, hamburger menu with proper `aria-expanded` toggle.

## Routes (unchanged — 15)

```
/                                                          LocalBusiness + WebSite JSON-LD
/about/
/contact/                                                  ContactPage
/services/
/services/bathroom-safety/                                 Service + BreadcrumbList
/services/home-accessibility/                              Service + BreadcrumbList
/services/mobility-aids/                                   Service + BreadcrumbList
/services/smart-safety-devices/                            Service + BreadcrumbList
/services/caregiver-home-planning/                         Service + BreadcrumbList
/blog/
/blog/ramp-calculation-wheelchair-senior-care/             BlogPosting + BreadcrumbList
/blog/accessibility-toilet-design-considerations/          BlogPosting + BreadcrumbList
/blog/dementia-bathroom-design/                            BlogPosting + BreadcrumbList
/blog/stroke-disability-living-quarters-design/            BlogPosting + BreadcrumbList
/blog/wc-types-and-aids-for-stroke-patients/               BlogPosting + BreadcrumbList
```

Also generated: `/sitemap.xml` (15 URLs), `/robots.txt`, `/.htaccess`, `/404.html`, `/favicon.svg`, `/og-image.svg`.

## Build & QA (re-run after redesign)

```
$ npm run build
> seniorcaresingapore@1.0.0 build
✓ Generated 15 routes
✓ Vite built dist/assets/nav.js (143.25 kB / 45.90 kB gzip) in 26.62 s
```

| Check | Result |
|---|---|
| One `<h1>` per page (16 HTML files incl. 404) | ✅ all 1 |
| Unique `<title>`, length 60–84 chars | ✅ 15 / 15 unique, 60–84 |
| Unique meta description, length 141–184 chars | ✅ 15 / 15 unique, 141–184 |
| Canonical → `https://seniorcaresingapore.com/<path>/` | ✅ 15 / 15 |
| JSON-LD blocks per page | ✅ home & contact & services & blog posts all 2 blocks; about, services-index, blog-index 1 block |
| `sitemap.xml` URL count | ✅ 15 |
| Mobile hamburger `aria-expanded` | ✅ toggles via `src/main.jsx` |
| Edge padding (mobile) | ✅ `--pad-side: 14 px` minimum |
| Inline SVG art instead of `<img>` placeholders | ✅ no `<img>` placeholders anywhere |

## Fresh screenshots (in `/home/user/workspace/scs_screenshots/`)

Desktop (1366 × 900) and mobile (390 × 844) full-page captures:

- `home-desktop.png`, `home-mobile.png`
- `services-desktop.png`, `services-mobile.png`
- `service-bathroom-desktop.png`, `service-bathroom-mobile.png`
- `blog-desktop.png`, `blog-mobile.png`
- `blog-ramp-desktop.png`, `blog-ramp-mobile.png`
- `blog-dementia-desktop.png`, `blog-dementia-mobile.png`
- `blog-toilet-desktop.png`, `blog-toilet-mobile.png`
- `blog-stroke-desktop.png`, `blog-stroke-mobile.png`
- `blog-wc-desktop.png`, `blog-wc-mobile.png`
- `contact-desktop.png`, `contact-mobile.png`

(20 screenshots total.)

## Deployment (cPanel)

1. cPanel → File Manager → `public_html/` (or domain root).
2. Upload `seniorcaresingapore_cpanel.zip` → Extract.
3. Show hidden files — confirm `.htaccess` is in place.
4. Browse `https://seniorcaresingapore.com/` and `https://seniorcaresingapore.com/services/bathroom-safety/` to verify pretty URLs and styling.
5. Submit `https://seniorcaresingapore.com/sitemap.xml` in Google Search Console.

For static hosts without Apache (Netlify, Cloudflare Pages, S3), upload `dist/` contents directly — the directory layout already serves clean URLs by virtue of `index.html` per folder.

## Editing content

- **Services / blog metadata** — `src/data/pages.js`.
- **Site-wide contact / address / hours** — `src/data/site.js`.
- **Service body copy** — `src/pages/service-detail.js` (`serviceBodies` map keyed by slug).
- **Blog body copy** — `src/pages/blog/<slug>.js`.
- **Graphics** — `src/components/illustrations.js`.
- **CSS / palette** — `src/styles/site.css` (tokens at the top of the file).

After any edit: `npm run build`.

## Design & tone

- Calm soft-blue + cream + teal + warm-amber accent palette.
- Contractor / home-modification voice.  **No medical promises**, no "best/no.1/guaranteed".
- One `<h1>` per page; logical H2/H3.
- Mobile hamburger with `aria-expanded`, ≥ 14 px side padding, no content touching edges.
- Inline SVG illustrations on hero, service cards, blog diagrams — no placeholder boxes.
- Prominent contact strip directly under the nav on every page (Call, WhatsApp, Email, Visit cards).

## Content sources (cited inline)

- **BCA Code on Accessibility 2019** — ramp gradients (Table 5, §4.6), handrails (§4.7), accessible WC (§5.3), residential provisions (Chapter 7), older persons (Appendix B), slip resistance (Appendix F). <https://www1.bca.gov.sg/regulatory-info/building-control/universal-design-and-friendly-buildings/code-on-accessibility>
- **SingHealth — Caregivers' Easy Guide to Dementia** (bathroom safety chapter). <https://www.singhealth.com.sg/patient-care/conditions-treatments/dementia>
- **AIC Care Services**. <https://www.aic.sg/care-services>
- **LifeSG — Senior Care Services guide**. <https://www.life.gov.sg/guides/senior-care-services>
- **Mobility Basics ramp rise/run chart** (`ramp-chart-dl.pdf`) — referenced alongside BCA Table 5.

All blog posts rewritten in original contractor/service language — not copied from the PDFs.  All diagrams are original simplified concept illustrations, **not** scans or screenshots of copyrighted document pages.

## Known limitations (carried from v1)

- Google Drive source folder returned 401 to anonymous fetchers — only directly-attached files used.
- `Elderly_Care.note` is an Apple Notes binary archive and was not parseable.  Export as PDF/text if you want it folded in.
- BCA 2019 PDF was AES-encrypted; future re-extraction needs `poppler-utils` (`pdftotext`).
- WhatsApp link uses the international format `https://wa.me/6596320750` (no `+`, no spaces) per WhatsApp spec.

## File map (changed in v2 marked ★)

```
seniorcaresingapore/
├── package.json
├── vite.config.js
├── scripts/
│   └── generate.js
├── src/
│   ├── main.jsx
│   ├── data/
│   │   ├── site.js
│   │   └── pages.js
│   ├── components/
│   │   ├── layout.js
│   │   └── illustrations.js                       ★ rewritten (~860 lines of SVG)
│   ├── pages/
│   │   ├── home.js                                ★ rebuilt hero + service grid + pills
│   │   ├── about.js
│   │   ├── contact.js
│   │   ├── services-index.js                      ★ uses serviceIllustration()
│   │   ├── service-detail.js                      ★ per-slug illustration, hero panel
│   │   ├── blog-index.js                          ★ category pills
│   │   └── blog/
│   │       ├── blog-shell.js
│   │       ├── ramp-calculation.js                ★ ramp diagram embedded
│   │       ├── accessible-toilet.js               ★ toilet layout diagram embedded
│   │       ├── dementia-bathroom.js               ★ dementia scene embedded
│   │       ├── stroke-disability-home.js          ★ bedroom plan embedded
│   │       └── wc-types-stroke.js                 ★ 5-card device strip embedded
│   └── styles/
│       └── site.css                               ★ rewritten design system
└── dist/                                          (build output)
```

## Contact (site footer / `src/data/site.js`)

- Phone: +65 6968 3098
- WhatsApp: <https://wa.me/6596320750>
- Email: david@ezzogenics.com
- Address: Bartley Biz Centre, Blk 15 Kaki Bukit Road 4, #01-44, Singapore 417808
- Hours: Mon–Fri 09:00–18:00, Sat by appointment
