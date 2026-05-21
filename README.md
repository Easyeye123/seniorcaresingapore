# Senior Care Singapore — Static Site

Production-ready React + Vite static website for **https://seniorcaresingapore.com**, built for cPanel / Apache hosting.

Operated by **Ezzogenics Pte Ltd**.

---

## Stack

- **Static HTML generator** (`scripts/generate.js`) — emits all 15 routes as pre-rendered `index.html` files with SEO meta, canonicals, JSON-LD, and breadcrumbs. This is the source of truth for the live HTML.
- **React 18 + Vite** — bundles a tiny progressive-enhancement module (`src/main.jsx`) that powers the mobile hamburger menu with `aria-expanded`. Output is a single ~5 KB gzipped `assets/nav.js` (IIFE).
- **No client-side router, no SPA hydration.** Each page is a real, indexable HTML document. Good for SEO and works without JS.

## Build

```bash
npm install
npm run build
```

That runs `node scripts/generate.js` then `vite build`. Output goes to `dist/`.

`npm run preview` runs `python3 -m http.server 4173` from `dist/` for local QA.

## Routes (15)

```
/                 Home (LocalBusiness + WebSite JSON-LD)
/about/
/contact/         (ContactPage JSON-LD)
/services/        (services index)
/services/bathroom-safety/
/services/home-accessibility/
/services/mobility-aids/
/services/smart-safety-devices/
/services/caregiver-home-planning/
/blog/            (resources index)
/blog/ramp-calculation-wheelchair-senior-care/
/blog/accessibility-toilet-design-considerations/
/blog/dementia-bathroom-design/
/blog/stroke-disability-living-quarters-design/
/blog/wc-types-and-aids-for-stroke-patients/
```

Each service page emits `Service + BreadcrumbList` JSON-LD. Each blog post emits `BlogPosting + BreadcrumbList`.

Also generated: `/sitemap.xml`, `/robots.txt`, `/.htaccess`, `/404.html`, `/favicon.svg`, `/og-image.svg`.

## Deployment (cPanel / Apache)

1. Unzip `seniorcaresingapore_cpanel.zip` into `public_html/` (or wherever the domain root points).
2. Verify `.htaccess` was copied — it handles pretty-URL rewrites and 404 routing.
3. Set SSL (Let's Encrypt or AutoSSL) so the canonical `https://seniorcaresingapore.com` resolves.
4. (Optional) Submit `https://seniorcaresingapore.com/sitemap.xml` in Google Search Console.

For a static host without Apache (Netlify, Cloudflare Pages, S3), upload the `dist/` contents — the directory layout already serves clean URLs by virtue of `index.html` per folder.

## Editing content

- **Services / blog metadata** — `src/data/pages.js` (the `services` and `blog` arrays).
- **Site-wide contact / address / hours** — `src/data/site.js`.
- **Blog body copy** — `src/pages/blog/<slug>.js`.
- **Service body copy** — `src/pages/service-detail.js` (`detailContent` map keyed by slug).
- **CSS / palette** — `src/styles/site.css`. Tokens: `--c-primary #2c5f8a`, `--c-accent #c47b2c`, `--c-bg #f6f4ee`.

After any edit, run `npm run build` again.

## Design & tone

- Calm soft-blue + cream palette (WCAG AA contrast on body text).
- Contractor / home-modification voice. **No medical promises**, no "best/no.1/guaranteed" language.
- One `<h1>` per page; logical H2/H3.
- Mobile hamburger menu with `aria-expanded`, ≥10 px side padding everywhere.
- Inline SVG illustrations — no placeholder image boxes, no broken images.
- Prominent contact strip directly under the nav on every page (phone, WhatsApp, email, address).

## Content sources (cited inline on the blog posts)

- **BCA Code on Accessibility 2019** — ramp gradients (Table 5, §4.6), handrails (§4.7), accessible WC (§5.3), residential provisions (Chapter 7), older persons (Appendix B), slip resistance (Appendix F). <https://www1.bca.gov.sg/regulatory-info/building-control/universal-design-and-friendly-buildings/code-on-accessibility>
- **SingHealth — Caregivers' Easy Guide to Dementia** (bathroom safety chapter). <https://www.singhealth.com.sg/patient-care/conditions-treatments/dementia>
- **AIC Care Services**. <https://www.aic.sg/care-services>
- **LifeSG — Senior Care Services guide**. <https://www.life.gov.sg/guides/senior-care-services>
- **Mobility Basics ramp rise/run chart** (`ramp-chart-dl.pdf`) — referenced alongside BCA Table 5 for residential context.

Each blog post was rewritten in original contractor/service language from these sources — not copied verbatim.

## Known limitations / things to watch

- The original Google Drive source folder returned **401 Unauthorized** to anonymous download tools; only the explicitly attached PDFs and DOCXs were usable. If new source material needs to be folded in, share it directly rather than via a restricted Drive link.
- **`Elderly_Care.note`** was an Apple Notes binary archive (`.note` is a zipped proprietary format). Its plain-text content was not recoverable here; if you want it incorporated, export it from Apple Notes as PDF or copy/paste the body into a `.md` file.
- The BCA 2019 PDF was AES-encrypted at the PDF level. `pdftotext` (poppler) extracted it cleanly, but `PyPDF2` did not — keep `poppler-utils` installed on any future build environment if you re-process the source.
- All phone / WhatsApp / address details come from `src/data/site.js`. Update there, then rebuild — they're injected into the layout, contact pages, and JSON-LD in one pass.

## File map

```
seniorcaresingapore/
├── package.json
├── vite.config.js
├── scripts/
│   └── generate.js        # static HTML generator (run before vite build)
├── src/
│   ├── main.jsx           # React mobile-nav controller (bundled by Vite)
│   ├── data/
│   │   ├── site.js        # URL, contact, hours, address
│   │   └── pages.js       # services[], blog[], external refs{}
│   ├── components/
│   │   ├── layout.js      # head(), header(), contactStrip(), footer(), JSON-LD builders
│   │   └── illustrations.js  # inline SVGs (hero, ramp, service tiles, logo)
│   ├── pages/
│   │   ├── home.js
│   │   ├── about.js
│   │   ├── contact.js
│   │   ├── services-index.js
│   │   ├── service-detail.js
│   │   ├── blog-index.js
│   │   └── blog/
│   │       ├── blog-shell.js
│   │       ├── ramp-calculation.js
│   │       ├── accessible-toilet.js
│   │       ├── dementia-bathroom.js
│   │       ├── stroke-disability-home.js
│   │       └── wc-types-stroke.js
│   └── styles/
│       └── site.css
└── dist/                  # build output (deploy this)
```

## Contact (site footer / data/site.js)

- Phone: +65 6968 3098
- WhatsApp: <https://wa.me/6596320750>
- Email: david@ezzogenics.com
- Address: Bartley Biz Centre, Blk 15 Kaki Bukit Road 4, #01-44, Singapore 417808
- Hours: Mon–Fri 09:00–18:00, Sat by appointment
