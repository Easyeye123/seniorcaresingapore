import { site } from "../data/site.js";
import { services, blog } from "../data/pages.js";
import { head, header, contactStrip, footer, localBusinessJsonLd, websiteJsonLd, escapeHtml } from "../components/layout.js";
import { serviceIllustration } from "../components/illustrations.js";

export default function homePage() {
  const title = "Senior Care Singapore | Bathroom Safety, Home Modification & Mobility Aids";
  const description =
    "Senior Care Singapore designs and installs bathroom safety upgrades, home accessibility modifications, mobility aids and smart safety devices for elderly homes across Singapore.";

  const serviceCards = services
    .map((s) => `
    <a class="service-card" href="/services/${s.slug}/">
      <span class="art" aria-hidden="true">${serviceCardArt(s.slug)}</span>
      <span class="body">
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.summary)}</p>
        <span class="card-link">Explore ${escapeHtml(s.nav.toLowerCase())}</span>
      </span>
    </a>`)
    .join("");

  const blogCards = blog
    .slice(0, 3)
    .map((b) => `
    <a class="list-card" href="/blog/${b.slug}/">
      <span class="pill">Guide</span>
      <h3>${escapeHtml(b.title)}</h3>
      <p>${escapeHtml(b.summary)}</p>
      <p class="meta">${formatDate(b.date)}</p>
    </a>`)
    .join("");

  return head({
    title,
    description,
    canonicalPath: "/",
    jsonLd: [websiteJsonLd(), localBusinessJsonLd()],
  }) + header("/") + contactStrip() + `
<main id="main">
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <span class="eyebrow" style="display:inline-block;font-size:12px;text-transform:uppercase;letter-spacing:0.10em;color:var(--c-primary-dark);background:var(--c-primary-soft);padding:5px 12px;border-radius:999px;margin-bottom:14px;font-weight:700">Senior home modification — Singapore</span>
        <h1>Safer bathrooms, accessible homes and the right mobility aids for Singapore seniors</h1>
        <p class="lede">${escapeHtml(site.description)} We survey the home, plan the work room by room, and install grab bars, anti-slip flooring, shower seats, raised toilet seats, ramps, mobility aids and smart safety devices.</p>
        <div class="cta-row">
          <a class="btn btn-primary" href="/contact/">Book a home survey</a>
          <a class="btn btn-outline" href="/services/">See all services</a>
        </div>
        <div class="hero-trust" aria-label="What we cover">
          <span class="item"><span class="dot"></span> HDB, condo &amp; landed</span>
          <span class="item"><span class="dot"></span> Bathroom &amp; full-home plans</span>
          <span class="item"><span class="dot"></span> Caregiver-friendly fittings</span>
          <span class="item"><span class="dot"></span> BCA-aligned dimensions</span>
        </div>
      </div>
      <div class="hero-photo-card">
        <img src="/images/senior-care/sin-ming-senior-bathroom-collage.jpg" alt="Senior care bathroom renovation with WC grab bars, shower grab bars and accessible basin at Sin Ming Walk" width="920" height="560" loading="eager" decoding="async" />
        <div class="photo-caption">
          <strong>Actual senior-care bathroom project</strong>
          <span>Sin Ming Walk: WC support bars, safer shower zone and caregiver-friendly fittings.</span>
        </div>
      </div>
    </div>
  </section>

  <section class="alt">
    <div class="container split-section">
      <div>
        <span class="eyebrow">Real project reference</span>
        <h2>Senior-care bathroom renovation with grab bars and safer wet-zone planning</h2>
        <p>From the Ezzogenics company portfolio, the Sin Ming Walk senior-care bathroom project involved a full bathroom renovation planned for elderly safety, comfort and accessibility. The photos show practical items that matter on site: WC support, shower support, basin access, wall surfaces and clear circulation inside a compact Singapore bathroom.</p>
        <p>This is the type of real project image we will use for this website instead of empty graphic blocks or generic placeholders.</p>
      </div>
      <div class="photo-grid-four">
        <img src="/images/senior-care/sin-ming-bathroom-wc-grab-bars.jpg" alt="Accessible WC area with grab bars for senior bathroom safety" width="286" height="380" loading="lazy" decoding="async" />
        <img src="/images/senior-care/sin-ming-bathroom-shower-grab-bars.jpg" alt="Shower area with wall-mounted grab bars for elderly support" width="304" height="404" loading="lazy" decoding="async" />
        <img src="/images/senior-care/sin-ming-bathroom-wc-basin.jpg" alt="WC and basin layout in senior-care bathroom renovation" width="255" height="342" loading="lazy" decoding="async" />
        <img src="/images/senior-care/sin-ming-bathroom-long-grab-bar.jpg" alt="Long grab bar along senior-care bathroom wall" width="274" height="364" loading="lazy" decoding="async" />
      </div>
    </div>
  </section>

  <section class="alt">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">What we do</span>
        <h2>Services for elderly homes</h2>
        <p>Each modification is planned around the user, the caregiver and the layout of the home — HDB, condo or landed.</p>
      </div>
      <div class="service-grid">${serviceCards}</div>
    </div>
  </section>

  <section class="tinted">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">How we work</span>
        <h2>From home survey to installation, in clear steps</h2>
      </div>
      <ol class="grid" style="grid-template-columns:repeat(auto-fit,minmax(230px,1fr));list-style:none;padding:0;margin:0">
        <li class="card"><span class="step-num" aria-hidden="true">1</span><h3>Home survey</h3><p>We walk the home with the senior and the caregiver, identify fall-risk points and discuss daily routines.</p></li>
        <li class="card"><span class="step-num" aria-hidden="true">2</span><h3>Written plan</h3><p>A room-by-room list of recommended works with options, materials and a phased approach if needed.</p></li>
        <li class="card"><span class="step-num" aria-hidden="true">3</span><h3>Installation</h3><p>Tidy installation with structural-strength fixings for grab bars and safe finishes for wet areas.</p></li>
        <li class="card"><span class="step-num" aria-hidden="true">4</span><h3>Hand-over</h3><p>We walk through how to use each fixture, answer caregiver questions and remain available for adjustments.</p></li>
      </ol>
    </div>
  </section>

  <section class="alt">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Resources</span>
        <h2>Guides for caregivers and family decision-makers</h2>
        <p>Plain-language articles on ramps, accessible toilets, dementia bathrooms and stroke-recovery homes.</p>
      </div>
      <div class="list-cards">${blogCards}</div>
      <p style="margin-top:22px"><a href="/blog/">See all resources →</a></p>
    </div>
  </section>

  <section>
    <div class="container" style="text-align:center;max-width:720px">
      <h2>Speak with a senior-home specialist</h2>
      <p style="color:var(--c-ink-soft)">Tell us about the home, the user and the goal. We will reply with a survey time and an outline of likely works.</p>
      <div class="cta-row" style="justify-content:center">
        <a class="btn btn-primary" href="tel:${site.phone.replace(/[^0-9+]/g, "")}">Call ${escapeHtml(site.phoneDisplay)}</a>
        <a class="btn btn-outline" href="https://wa.me/${site.whatsappDigits}" rel="noopener" target="_blank">WhatsApp us</a>
      </div>
    </div>
  </section>
</main>
` + footer();
}

function formatDate(d) {
  const dt = new Date(d);
  return dt.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
}

function serviceCardArt(slug) {
  const photos = {
    "bathroom-safety": {
      src: "/images/senior-care/sin-ming-bathroom-shower-grab-bars.jpg",
      alt: "Installed senior bathroom grab bars beside a shower area",
    },
    "home-accessibility": {
      src: "/images/senior-care/home-accessibility-support-rails.jpg",
      alt: "Senior bathroom support rail used for home accessibility planning",
    },
    "mobility-aids": {
      src: "/images/senior-care/mobility-bathroom-clearance.jpg",
      alt: "Clearance around WC and basin for reduced-mobility bathroom planning",
    },
    "smart-safety-devices": {
      src: "/images/senior-care/sin-ming-bathroom-wc-basin.jpg",
      alt: "Shower zone with support bars for senior safety planning",
    },
    "caregiver-home-planning": {
      src: "/images/senior-care/sin-ming-bathroom-wc-grab-bars.jpg",
      alt: "WC support bars used for caregiver-friendly bathroom planning",
    },
  };
  const photo = photos[slug];
  if (!photo) return serviceIllustration(slug);
  return `<img class="card-photo" src="${photo.src}" alt="${photo.alt}" width="960" height="720" loading="eager" decoding="async" />`;
}
