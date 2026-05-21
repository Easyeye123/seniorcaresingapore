import { site } from "../data/site.js";
import { head, header, footer, breadcrumbs, breadcrumbJsonLd, escapeHtml } from "../components/layout.js";

export default function aboutPage() {
  const title = "About Senior Care Singapore | Senior Home Modification by Ezzogenics";
  const description =
    "Senior Care Singapore is operated by Ezzogenics, a Singapore-based contractor specialising in bathroom safety upgrades, home accessibility and mobility solutions for elderly residents.";
  return head({
    title, description, canonicalPath: "/about/",
    jsonLd: [breadcrumbJsonLd([{ href: "/", label: "Home" }, { href: "/about/", label: "About" }])],
  }) + header("/about/") + breadcrumbs([{ href: "/", label: "Home" }, { href: "/about/", label: "About" }]) + `
<main id="main" class="article">
  <div class="article-wrap">
    <h1>About Senior Care Singapore</h1>
    <p class="lede">Senior Care Singapore is the senior home-modification practice of ${escapeHtml(site.legalName)}, based in Singapore. We focus on practical, room-by-room changes that make a home work for an older parent, a person recovering from a stroke, or someone using a wheelchair or walker.</p>

    <h2>What we focus on</h2>
    <ul>
      <li>Bathroom safety upgrades — grab bars, anti-slip flooring, foldable shower seats, raised toilet seats, basin support.</li>
      <li>Home accessibility modification — step-free thresholds, doorway widening where feasible, lever taps and handles, lighting and switch height changes.</li>
      <li>Mobility aids — sizing and supply of canes, rollators, manual and powered wheelchairs and scooters, fitted to the home layout.</li>
      <li>Smart safety devices — emergency SOS buttons, GPS trackers, home security cameras, and lifting devices set up with the caregiver.</li>
      <li>Caregiver-friendly home planning — whole-home assessments and phased modification plans.</li>
    </ul>

    <h2>How we work</h2>
    <p>Every project starts with a home survey. We walk through the home with the senior and the caregiver, observe daily routines, and identify the points where the user has to stretch, bend, balance or transfer. That observation becomes a written plan: which fixings to add first, what to defer, and which items are best handled by the user's own occupational therapist.</p>

    <h2>Tone of advice</h2>
    <p>We are a home-modification contractor, not a medical provider. We do not promise medical outcomes. Where the work touches clinical decisions — for example, transfer mechanics after a stroke, dementia behaviour, or rehabilitation — we coordinate with the user's clinician, therapist or community-care provider so the home matches the care plan.</p>

    <h2>Service area</h2>
    <p>We serve households across Singapore, including HDB flats, condominiums and landed homes. Our workshop is at ${escapeHtml(site.address.street)}, Singapore ${escapeHtml(site.address.postalCode)}.</p>

    <h2>Contact</h2>
    <p>Call <a href="tel:${site.phone.replace(/[^0-9+]/g, "")}">${escapeHtml(site.phoneDisplay)}</a>, WhatsApp <a href="https://wa.me/${site.whatsappDigits}" rel="noopener" target="_blank">${escapeHtml(site.whatsapp)}</a>, or email <a href="mailto:${site.email}">${site.email}</a> to book a home survey.</p>
  </div>
</main>
` + footer();
}
