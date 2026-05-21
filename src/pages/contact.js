import { site } from "../data/site.js";
import { head, header, footer, breadcrumbs, breadcrumbJsonLd, localBusinessJsonLd, escapeHtml } from "../components/layout.js";

export default function contactPage() {
  const title = "Contact Senior Care Singapore | Home Survey, Quote, WhatsApp";
  const description = `Contact Senior Care Singapore for a senior home modification survey. Phone ${site.phoneDisplay}, WhatsApp ${site.whatsapp}, email ${site.email}.`;
  const contactPageLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Senior Care Singapore",
    url: site.url + "/contact/",
    mainEntity: localBusinessJsonLd(),
  };
  return head({
    title, description, canonicalPath: "/contact/",
    jsonLd: [contactPageLd, breadcrumbJsonLd([{ href: "/", label: "Home" }, { href: "/contact/", label: "Contact" }])],
  }) + header("/contact/") + breadcrumbs([{ href: "/", label: "Home" }, { href: "/contact/", label: "Contact" }]) + `
<main id="main" class="article">
  <div class="article-wrap">
    <h1>Contact Senior Care Singapore</h1>
    <p class="lede">Tell us about the home, the user and the goal. We will reply with a survey time and an outline of likely works. There is no obligation to proceed.</p>

    <h2>Direct contact</h2>
    <ul>
      <li><strong>Phone:</strong> <a href="tel:${site.phone.replace(/[^0-9+]/g, "")}">${escapeHtml(site.phoneDisplay)}</a></li>
      <li><strong>WhatsApp:</strong> <a href="https://wa.me/${site.whatsappDigits}" rel="noopener" target="_blank">${escapeHtml(site.whatsapp)}</a></li>
      <li><strong>Email:</strong> <a href="mailto:${site.email}">${site.email}</a></li>
      <li><strong>Address:</strong> ${escapeHtml(site.address.street)}, Singapore ${escapeHtml(site.address.postalCode)}</li>
      <li><strong>Hours:</strong> ${escapeHtml(site.hours)}</li>
    </ul>

    <h2>What to mention</h2>
    <p>When you reach out, it helps to share:</p>
    <ul>
      <li>Who the home is for (yourself, a parent, a returning patient).</li>
      <li>The address or estate, and the unit type (HDB, condo, landed).</li>
      <li>Any mobility aids in use — walking cane, rollator, manual or powered wheelchair.</li>
      <li>Any urgent concern — fall in the bathroom, hospital discharge, dementia, post-stroke.</li>
      <li>A photo or two of the bathroom and the entrance if you can.</li>
    </ul>

    <h2>What happens next</h2>
    <ol>
      <li>We confirm a home survey time that works for the user and caregiver.</li>
      <li>The survey takes about 45 to 60 minutes. We walk through and take measurements.</li>
      <li>A written plan and quotation follows within a few working days.</li>
      <li>Once you accept, we schedule the works and complete most jobs within one to two visits.</li>
    </ol>

    <p style="margin-top:32px"><a class="btn btn-primary" href="https://wa.me/${site.whatsappDigits}" rel="noopener" target="_blank">Message us on WhatsApp</a> &nbsp; <a class="btn btn-outline" href="tel:${site.phone.replace(/[^0-9+]/g, "")}">Call now</a></p>
  </div>
</main>
` + footer();
}
