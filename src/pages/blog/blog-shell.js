import { site } from "../../data/site.js";
import { blog } from "../../data/pages.js";
import { head, header, footer, breadcrumbs, breadcrumbJsonLd, escapeHtml } from "../../components/layout.js";

export function blogShell(post, contentHtml, { jsonLdExtra = [], cta = true } = {}) {
  const crumbs = [
    { href: "/", label: "Home" },
    { href: "/blog/", label: "Resources" },
    { href: `/blog/${post.slug}/`, label: post.nav },
  ];

  const postingLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: site.name },
    publisher: {
      "@type": "Organization",
      name: site.legalName,
      logo: { "@type": "ImageObject", url: site.url + "/favicon.svg" },
    },
    mainEntityOfPage: site.url + `/blog/${post.slug}/`,
    url: site.url + `/blog/${post.slug}/`,
  };

  const ctaBlock = cta ? `
    <div class="callout">
      <strong>Need this in your home?</strong> Senior Care Singapore plans and installs senior-friendly upgrades across Singapore. Call <a href="tel:${site.phone.replace(/[^0-9+]/g, "")}">${escapeHtml(site.phoneDisplay)}</a>, WhatsApp <a href="https://wa.me/${site.whatsappDigits}" rel="noopener" target="_blank">${escapeHtml(site.whatsapp)}</a>, or visit our <a href="/contact/">contact page</a>.
    </div>` : "";

  return head({
    title: post.metaTitle,
    description: post.metaDescription,
    canonicalPath: `/blog/${post.slug}/`,
    jsonLd: [postingLd, breadcrumbJsonLd(crumbs), ...jsonLdExtra],
  }) + header(`/blog/${post.slug}/`) + breadcrumbs(crumbs) + `
<main id="main" class="article">
  <div class="article-wrap">
    <p class="article-meta">${formatDate(post.date)} · Senior Care Singapore</p>
    <h1>${escapeHtml(post.h1)}</h1>
    ${contentHtml}
    ${ctaBlock}
  </div>
</main>
` + footer();
}

function formatDate(d) {
  const dt = new Date(d);
  return dt.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
}
