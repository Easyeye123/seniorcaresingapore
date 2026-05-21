import { blog } from "../data/pages.js";
import { head, header, footer, breadcrumbs, breadcrumbJsonLd, escapeHtml } from "../components/layout.js";

export default function blogIndexPage() {
  const title = "Resources | Senior Care Singapore — Ramps, Accessible Toilets, Dementia, Stroke";
  const description = "Singapore senior-care resources: wheelchair ramp design, accessible toilet layout, dementia-friendly bathrooms, stroke and disability home design, WC types and toilet aids.";

  const tagFor = (slug) => {
    if (slug.includes("ramp")) return "Ramps & access";
    if (slug.includes("toilet")) return "Accessible WC";
    if (slug.includes("dementia")) return "Dementia";
    if (slug.includes("stroke") || slug.includes("living")) return "Stroke recovery";
    if (slug.includes("wc-types")) return "WC aids";
    return "Guide";
  };
  const items = blog
    .map((b) => `
    <a class="list-card" href="/blog/${b.slug}/">
      <span class="pill">${escapeHtml(tagFor(b.slug))}</span>
      <h3>${escapeHtml(b.title)}</h3>
      <p>${escapeHtml(b.summary)}</p>
      <p class="meta">${formatDate(b.date)}</p>
    </a>`)
    .join("");

  return head({
    title, description, canonicalPath: "/blog/",
    jsonLd: [breadcrumbJsonLd([{ href: "/", label: "Home" }, { href: "/blog/", label: "Resources" }])],
  }) + header("/blog/") + breadcrumbs([{ href: "/", label: "Home" }, { href: "/blog/", label: "Resources" }]) + `
<main id="main">
  <section>
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Resources</span>
        <h1>Senior care home modification resources</h1>
        <p>Five plain-language guides for caregivers, family decision-makers and building owners, with references to the BCA Code on Accessibility 2019 and the SingHealth caregiver guide for dementia where relevant.</p>
      </div>
      <div class="list-cards">${items}</div>
    </div>
  </section>
</main>
` + footer();
}

function formatDate(d) {
  const dt = new Date(d);
  return dt.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
}
