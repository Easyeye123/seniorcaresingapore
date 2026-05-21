import { services } from "../data/pages.js";
import { head, header, footer, breadcrumbs, breadcrumbJsonLd, escapeHtml } from "../components/layout.js";
import { serviceIllustration } from "../components/illustrations.js";

export default function servicesIndexPage() {
  const title = "Services | Senior Care Singapore — Bathroom, Accessibility, Mobility, Smart Safety";
  const description = "Senior home modification services in Singapore: bathroom safety, home accessibility, mobility aids, smart safety devices and caregiver-friendly home planning.";

  const cards = services
    .map(
      (s) => `
    <a class="service-card" href="/services/${s.slug}/">
      <span class="art" aria-hidden="true">${serviceCardArt(s.slug)}</span>
      <span class="body">
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.summary)}</p>
        <span class="card-link">Read about ${escapeHtml(s.nav.toLowerCase())}</span>
      </span>
    </a>`
    )
    .join("");

  return head({
    title, description, canonicalPath: "/services/",
    jsonLd: [breadcrumbJsonLd([{ href: "/", label: "Home" }, { href: "/services/", label: "Services" }])],
  }) + header("/services/") + breadcrumbs([{ href: "/", label: "Home" }, { href: "/services/", label: "Services" }]) + `
<main id="main">
  <section>
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Services</span>
        <h1>Senior home modification services in Singapore</h1>
        <p>We focus on safer bathrooms, accessible homes, mobility aids and smart safety devices. Most projects are completed in one or two installation visits after the survey.</p>
      </div>
      <div class="service-grid">${cards}</div>
    </div>
  </section>
</main>
` + footer();
}

function serviceCardArt(slug) {
  if (slug === "bathroom-safety") {
    return `<img class="card-photo" src="/images/senior-care/sin-ming-bathroom-shower-grab-bars.jpg" alt="" width="304" height="404" loading="lazy" decoding="async" />`;
  }
  return serviceIllustration(slug);
}
