// HTML layout helpers used by scripts/generate.js. Plain template literals so
// the generator can produce static HTML with no runtime cost.
import { site } from "../data/site.js";
import { services, blog } from "../data/pages.js";
import { logoSvg } from "./illustrations.js";

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function relativePrefix(path = "/") {
  const trimmed = String(path || "/").replace(/^\/+|\/+$/g, "");
  if (!trimmed) return "./";
  const depth = trimmed.split("/").filter(Boolean).length;
  return "../".repeat(depth);
}

const navItems = () => [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/blog/", label: "Resources" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact", cta: true },
];

function activeAttr(href, current) {
  if (!current) return "";
  if (href === "/" && current === "/") return ' aria-current="page"';
  if (href !== "/" && current.startsWith(href)) return ' aria-current="page"';
  return "";
}

export function head({ title, description, canonicalPath, jsonLd = [], extraHead = "" }) {
  const canonical = site.url + canonicalPath;
  const assetPrefix = relativePrefix(canonicalPath);
  const ldBlocks = jsonLd
    .map((b) => `<script type="application/ld+json">${JSON.stringify(b).replace(/</g, "\\u003c")}</script>`)
    .join("\n");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}" />
<link rel="canonical" href="${canonical}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${escapeHtml(site.name)}" />
<meta property="og:title" content="${escapeHtml(title)}" />
<meta property="og:description" content="${escapeHtml(description)}" />
<meta property="og:url" content="${canonical}" />
<meta name="twitter:card" content="summary" />
<meta name="theme-color" content="#2f6475" />
<link rel="icon" type="image/svg+xml" href="${assetPrefix}favicon.svg" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500;600;700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="${assetPrefix}assets/site.css" />
${extraHead}
${ldBlocks}
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>`;
}

export function header(currentPath = "/") {
  const items = navItems();
  const desktopLinks = items
    .map(
      (i) =>
        `<li><a href="${i.href}"${activeAttr(i.href, currentPath)}${i.cta ? ' class="nav-cta"' : ""}>${i.label}</a></li>`
    )
    .join("");
  const drawerLinks = items
    .map(
      (i) =>
        `<li><a href="${i.href}"${activeAttr(i.href, currentPath)}${i.cta ? ' class="drawer-cta"' : ""}>${i.label}</a></li>`
    )
    .join("");

  return `
<header class="site-header" role="banner">
  <div class="container nav-row">
    <a class="brand" href="/" aria-label="${escapeHtml(site.name)} home">
      <span class="brand-mark" aria-hidden="true">${logoSvg.replace('<svg', '<svg width="36" height="36"')}</span>
      <span>${escapeHtml(site.name)}</span>
    </a>
    <nav aria-label="Primary">
      <ul class="nav-links">${desktopLinks}</ul>
    </nav>
    <div id="site-nav-mount">
      <!-- progressive enhancement: static button toggles drawer via :target fallback;
           React replaces this with an aria-managed control -->
      <a href="#site-mobile-drawer" class="nav-burger" role="button" aria-label="Open menu" aria-controls="site-mobile-drawer" aria-expanded="false">
        <span class="nav-burger-bar" data-bar="1"></span>
        <span class="nav-burger-bar" data-bar="2"></span>
        <span class="nav-burger-bar" data-bar="3"></span>
      </a>
    </div>
  </div>
  <div id="site-mobile-drawer" class="mobile-drawer" hidden aria-hidden="true" aria-label="Mobile menu">
    <ul>${drawerLinks}</ul>
  </div>
</header>`;
}

export function contactStrip() {
  const phoneDigits = site.phone.replace(/[^0-9+]/g, "");
  return `
<section class="contact-strip" aria-label="Contact Senior Care Singapore">
  <div class="container contact-strip-inner">
    <a class="contact-card" href="tel:${phoneDigits}">
      <span class="icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92Z"/></svg>
      </span>
      <span><span class="label">Call</span><br/><span class="value">${escapeHtml(site.phoneDisplay)}</span></span>
    </a>
    <a class="contact-card" href="https://wa.me/${site.whatsappDigits}" rel="noopener" target="_blank">
      <span class="icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11 11 0 0 0 3.4 17.2L2 22l4.9-1.3a11 11 0 0 0 5.1 1.3 11 11 0 0 0 8.5-18.5Zm-8.5 17a9 9 0 0 1-4.6-1.2l-.3-.2-2.9.8.8-2.8-.2-.3a9 9 0 1 1 7.2 3.7Zm5-6.7c-.3-.1-1.7-.8-2-1s-.4 0-.6.1-.7.9-.8 1c-.2.2-.3.2-.6 0a7.3 7.3 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.2 0-.4.1-.5l.4-.4.2-.4a.4.4 0 0 0 0-.4l-.8-2c-.2-.5-.4-.4-.6-.5h-.5a1 1 0 0 0-.8.4 3.1 3.1 0 0 0-1 2.3 5.4 5.4 0 0 0 1.1 2.9 12.4 12.4 0 0 0 4.8 4.2c.7.3 1.2.5 1.6.6a3.8 3.8 0 0 0 1.7.1 2.9 2.9 0 0 0 1.9-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.2-.3-.3-.5-.4Z"/></svg>
      </span>
      <span><span class="label">WhatsApp</span><br/><span class="value">${escapeHtml(site.whatsapp)}</span></span>
    </a>
    <a class="contact-card" href="mailto:${site.email}">
      <span class="icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
      </span>
      <span><span class="label">Email</span><br/><span class="value">${escapeHtml(site.email)}</span></span>
    </a>
    <a class="contact-card" href="https://maps.google.com/?q=${encodeURIComponent(site.address.street + ' Singapore ' + site.address.postalCode)}" rel="noopener" target="_blank">
      <span class="icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 7-8 12-8 12s-8-5-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
      </span>
      <span><span class="label">Visit</span><br/><span class="value">${escapeHtml(site.address.street)}, Singapore ${escapeHtml(site.address.postalCode)}</span></span>
    </a>
  </div>
</section>`;
}

export function footer() {
  const svcLinks = services
    .map((s) => `<li><a href="/services/${s.slug}/">${escapeHtml(s.nav)}</a></li>`)
    .join("");
  const blogLinks = blog
    .slice(0, 5)
    .map((b) => `<li><a href="/blog/${b.slug}/">${escapeHtml(b.nav)}</a></li>`)
    .join("");
  return `
<footer class="site-footer" role="contentinfo">
  <div class="container footer-grid">
    <div>
      <h4>${escapeHtml(site.name)}</h4>
      <p style="margin:0 0 8px;color:#cdd6e1">Bathroom safety, home accessibility, mobility aids and smart safety devices for Singapore homes.</p>
      <p style="margin:0;color:#cdd6e1">${escapeHtml(site.address.street)}<br/>Singapore ${escapeHtml(site.address.postalCode)}</p>
      <p style="margin:8px 0 0;color:#cdd6e1">${escapeHtml(site.hours)}</p>
    </div>
    <div>
      <h4>Services</h4>
      <ul>${svcLinks}</ul>
    </div>
    <div>
      <h4>Resources</h4>
      <ul>${blogLinks}</ul>
      <h4 style="margin-top:16px">Contact</h4>
      <ul>
        <li><a href="tel:${site.phone.replace(/[^0-9+]/g, "")}">${escapeHtml(site.phoneDisplay)}</a></li>
        <li><a href="https://wa.me/${site.whatsappDigits}" rel="noopener" target="_blank">WhatsApp ${escapeHtml(site.whatsapp)}</a></li>
        <li><a href="mailto:${site.email}">${escapeHtml(site.email)}</a></li>
      </ul>
    </div>
  </div>
  <div class="container footer-bottom">
    <p>© ${new Date().getFullYear()} ${escapeHtml(site.name)} by ${escapeHtml(site.legalName)}. All rights reserved.</p>
  </div>
</footer>
<script type="module" src="/assets/nav.js"></script>
</body>
</html>`;
}

export function breadcrumbs(items) {
  const html = items
    .map((it, i) => {
      if (i === items.length - 1) return `<span aria-current="page">${escapeHtml(it.label)}</span>`;
      return `<a href="${it.href}">${escapeHtml(it.label)}</a> <span aria-hidden="true">/</span> `;
    })
    .join("");
  return `<nav class="crumbs container" aria-label="Breadcrumb">${html}</nav>`;
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      item: site.url + it.href,
    })),
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    image: site.url + "/og-image.svg",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: "Singapore",
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: site.areaServed,
    description: site.description,
    openingHoursSpecification: site.hoursSpec.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    inLanguage: "en-SG",
    publisher: { "@type": "Organization", name: site.legalName },
  };
}
