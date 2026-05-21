import { site } from "../data/site.js";
import { services, blog } from "../data/pages.js";
import { head, header, footer, breadcrumbs, breadcrumbJsonLd, escapeHtml } from "../components/layout.js";
import { serviceIllustration } from "../components/illustrations.js";

// Content blocks per service slug. Each entry contributes the body of the
// service page after the hero. All copy is contractor-style, factual, no
// superlatives.
const serviceBodies = {
  "bathroom-safety": {
    palette: "blue",
    intro:
      "The bathroom is the room where most older-adult falls happen. Wet floors, low toilet seats, narrow doorways and the lack of anything to hold onto turn a routine wash into a balance test. Bathroom safety modification reduces those risks with fixings that are stable, slip-resistant and easy to use by the senior and the caregiver.",
    sections: [
      {
        h: "What a bathroom safety upgrade typically includes",
        list: [
          "<strong>Grab bars</strong> — horizontal, vertical, angle and L-shaped bars at the WC, shower and basin. We use bars rated to withstand the loading required for body weight support.",
          "<strong>Foldable shower seats and stools</strong> — fixed seats fold flat when not in use; portable stools suit homes without wall reinforcement.",
          "<strong>Raised toilet seats or higher-bowl WCs</strong> — to reduce the depth a user has to lower into for sitting, and the effort needed to stand.",
          "<strong>Anti-slip flooring</strong> — anti-slip mats, interlocking anti-slip tiles, or coatings applied to existing tiles to raise slip resistance in the wet area.",
          "<strong>Basin support bars</strong> — fixed or foldable bars beneath wash basins so a user can lean and steady themselves at the basin.",
          "<strong>Handheld shower head and lever taps</strong> — reachable while seated, easier to grip for arthritic hands.",
          "<strong>Lighting and night lighting</strong> — brighter, even lighting reduces shadows; a low-glare night light helps the path from bedroom to bathroom.",
        ],
      },
      {
        h: "Typical product range",
        body: `<p>From our installation catalogue, we work with a range of grab bars and shower fixtures sized from 30 cm to 75 cm, including white and stainless-steel finishes, foldable support bars (with and without a floor leg for added load capacity), basin support bars, foldable and portable shower seats, hook-over shower seats, mobile shower seats, raised toilet seats and commodes.</p>
                <p>We help you choose the right type for the user's grip, the wall structure and the space available, and we are happy to walk through samples and finishes on the home survey.</p>`,
      },
      {
        h: "How an installation visit usually runs",
        body: `<p>For a typical HDB bathroom upgrade we plan for one installation visit. Drilling, fixing, sealing and clean-up are completed in the same day. Heavier work — for example, replacing a kerbed shower with a level wet zone, or relocating a WC — runs across two to four days and is scheduled separately.</p>`,
      },
    ],
  },
  "home-accessibility": {
    palette: "amber",
    intro:
      "Home accessibility modification looks at the whole home as a route — entrance, main corridors, doors, switches, flooring and lighting — and removes the steps, lips and reaches that quietly limit an older person's independence.",
    sections: [
      {
        h: "Points we usually look at",
        list: [
          "<strong>Main entrance</strong> — kerbs, door thresholds, lever handles and a sheltered approach with somewhere to rest a walking aid.",
          "<strong>Doorways</strong> — clear opening width, door swing and the option of a sliding or barn-style door where space is tight.",
          "<strong>Floors</strong> — replacing or coating shiny, slippery finishes; eliminating small kerbs between rooms.",
          "<strong>Switches and sockets</strong> — heights that suit a seated or stooped reach, contrasting plates so they show against the wall.",
          "<strong>Lighting</strong> — brighter, even lighting in corridors and stairs; motion-activated night lights between bedroom and bathroom.",
          "<strong>Lever taps and handles</strong> — replacing knobs and round handles with levers that work with weaker grip.",
          "<strong>Storage at reach height</strong> — relocating daily items so the user doesn't need to bend or stretch on a stool.",
        ],
      },
      {
        h: "HDB and condo realities",
        body: `<p>Many Singapore homes have hard limits — column walls, plumbing risers, parquet condition or owner-corporation rules. We work within those constraints and tell you which modifications are quick wins, which need a longer renovation window, and which are not practical without altering the unit structure.</p>`,
      },
    ],
  },
  "mobility-aids": {
    palette: "blue",
    intro:
      "A mobility aid only works if it fits the user, the home and the typical journey. We supply and fit walking canes, rollators, manual and powered wheelchairs and mobility scooters, and we test each one against the doorways, lift sizes and corridor turns of the specific home.",
    sections: [
      {
        h: "Aids we work with",
        list: [
          "<strong>Walking canes and tripod canes</strong> — adjusted to the user's hip height and grip.",
          "<strong>Rollators (rolling walkers)</strong> — with brakes, a seat for rest stops, and a tray or basket for daily items.",
          "<strong>Manual wheelchairs</strong> — standard and lightweight folding frames, with seat-width and footrest sizing.",
          "<strong>Powered wheelchairs</strong> — for users who can no longer self-propel safely; we check turning circles inside the home.",
          "<strong>Mobility scooters</strong> — for outdoor use, with battery range and lift-clearance considerations.",
          "<strong>Transfer aids</strong> — slide boards, transfer belts and lifting devices used together with caregiver training.",
        ],
      },
      {
        h: "Fitting to the home",
        body: `<p>Before we recommend a wheelchair or scooter, we measure the lift, corridor turns, doorway widths and the path from the main door to the bedroom and bathroom. A scooter that cannot get into the lift, or a wheelchair that cannot turn into the bathroom, is not the right aid for that home.</p>`,
      },
    ],
  },
  "smart-safety-devices": {
    palette: "amber",
    intro:
      "Smart safety devices give the caregiver eyes and ears on the home without taking away the senior's independence. We focus on devices that are simple to use, with a clear physical button or wearable, and we set up the caregiver side so alerts actually reach a phone that someone is watching.",
    sections: [
      {
        h: "Devices we install and set up",
        list: [
          "<strong>Emergency SOS panic buttons</strong> — wall-mounted near the bed and the WC, or as a wearable around the neck or wrist.",
          "<strong>GPS trackers</strong> — for users who go out alone, with a separate option for users at risk of wandering.",
          "<strong>Home security cameras</strong> — placed for caregiver visibility while preserving the senior's privacy in private spaces.",
          "<strong>Door and motion sensors</strong> — notify a caregiver when the front door opens at unusual hours or when there is no movement during the day.",
          "<strong>Lifting devices</strong> — powered hoists for bed-to-wheelchair transfer, installed where there is suitable overhead structure.",
        ],
      },
      {
        h: "Set-up that actually works",
        body: `<p>Many smart devices fail in practice because the alert chain is not set up. We pair the device, test the alert path to a real caregiver phone, and walk through the actions the caregiver takes when the alert fires. We also test battery life and offer a simple maintenance schedule.</p>`,
      },
    ],
  },
  "caregiver-home-planning": {
    palette: "blue",
    intro:
      "Caregiver-friendly home planning treats the home as a system: the senior, the caregiver, the daily routines and the equipment have to fit together. We do this as a whole-home assessment that produces a phased plan, so families know what to do first, what to defer and what to budget for.",
    sections: [
      {
        h: "What the assessment covers",
        list: [
          "Fall-risk audit, room by room.",
          "Caregiver workflow — where transfers happen, where the caregiver stands, where equipment is stored.",
          "Discharge-from-hospital readiness — what must be in place before a returning patient comes home.",
          "Aids and devices — what is in use, what is missing, what is incompatible with the home.",
          "Phased modification plan — week 1 priorities, month 1, longer-term.",
        ],
      },
      {
        h: "Working with clinicians and community care",
        body: `<p>Where the user is already under the care of a hospital, polyclinic, day-care centre or home-care provider, we coordinate so the home matches their care plan. ${escapeHtml(/* citations link below */ "Singapore care services can be at home, in a centre or in a stay-in facility")}, and the Agency for Integrated Care supports community-based care for seniors living at home.</p>`,
      },
    ],
  },
};

export default function serviceDetailPage(svc) {
  const body = serviceBodies[svc.slug];
  const description = svc.metaDescription;
  const palette = body?.palette || "blue";

  // Cross-links to relevant blog posts.
  const blogLinks = pickRelatedBlog(svc.slug)
    .map((b) => `<li><a href="/blog/${b.slug}/">${escapeHtml(b.title)}</a></li>`)
    .join("");

  // JSON-LD: Service + BreadcrumbList.
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.title,
    serviceType: svc.title,
    provider: {
      "@type": "ProfessionalService",
      name: site.name,
      url: site.url,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: "Singapore",
        postalCode: site.address.postalCode,
        addressCountry: site.address.country,
      },
    },
    areaServed: site.areaServed,
    url: site.url + `/services/${svc.slug}/`,
    description: svc.summary,
  };

  const crumbs = [
    { href: "/", label: "Home" },
    { href: "/services/", label: "Services" },
    { href: `/services/${svc.slug}/`, label: svc.nav },
  ];

  const sectionsHtml = (body?.sections || [])
    .map(
      (s) => `<h2>${escapeHtml(s.h)}</h2>${s.list ? `<ul>${s.list.map((i) => `<li>${i}</li>`).join("")}</ul>` : ""}${s.body || ""}`
    )
    .join("");

  return head({
    title: svc.metaTitle,
    description,
    canonicalPath: `/services/${svc.slug}/`,
    jsonLd: [serviceLd, breadcrumbJsonLd(crumbs)],
  }) + header(`/services/${svc.slug}/`) + breadcrumbs(crumbs) + `
<main id="main">
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <span class="eyebrow" style="display:inline-block;font-size:12px;text-transform:uppercase;letter-spacing:0.10em;color:var(--c-primary-dark);background:var(--c-primary-soft);padding:5px 12px;border-radius:999px;margin-bottom:14px;font-weight:700">${escapeHtml(svc.nav)}</span>
        <h1>${escapeHtml(svc.h1)}</h1>
        <p class="lede">${escapeHtml(body?.intro || svc.summary)}</p>
        <div class="cta-row">
          <a class="btn btn-primary" href="/contact/">Book a home survey</a>
          <a class="btn btn-outline" href="tel:${site.phone.replace(/[^0-9+]/g, "")}">Call ${escapeHtml(site.phoneDisplay)}</a>
        </div>
      </div>
      ${serviceHeroArt(svc)}
    </div>
  </section>
  ${svc.slug === "bathroom-safety" ? seniorCareProjectGallery() : ""}
  <section class="alt">
    <div class="article-wrap">
      ${sectionsHtml}

      <h2>Related resources</h2>
      <ul>${blogLinks}</ul>

      <div class="callout">
        <strong>Next step:</strong> Call <a href="tel:${site.phone.replace(/[^0-9+]/g, "")}">${escapeHtml(site.phoneDisplay)}</a>, WhatsApp <a href="https://wa.me/${site.whatsappDigits}" rel="noopener" target="_blank">${escapeHtml(site.whatsapp)}</a>, or email <a href="mailto:${site.email}">${site.email}</a> to schedule a survey.
      </div>
    </div>
  </section>
</main>
` + footer();
}

function pickRelatedBlog(slug) {
  const m = {
    "bathroom-safety": ["accessibility-toilet-design-considerations", "dementia-bathroom-design", "wc-types-and-aids-for-stroke-patients"],
    "home-accessibility": ["ramp-calculation-wheelchair-senior-care", "stroke-disability-living-quarters-design", "accessibility-toilet-design-considerations"],
    "mobility-aids": ["ramp-calculation-wheelchair-senior-care", "stroke-disability-living-quarters-design"],
    "smart-safety-devices": ["dementia-bathroom-design", "stroke-disability-living-quarters-design"],
    "caregiver-home-planning": ["dementia-bathroom-design", "stroke-disability-living-quarters-design", "wc-types-and-aids-for-stroke-patients"],
  };
  const slugs = m[slug] || [];
  return slugs.map((s) => blog.find((b) => b.slug === s)).filter(Boolean);
}

function serviceHeroArt(svc) {
  const photos = {
    "bathroom-safety": {
      src: "/images/senior-care/sin-ming-senior-bathroom-collage.jpg",
      alt: "Actual senior-care bathroom renovation with WC grab bars, shower grab bars and accessible basin",
      title: "Actual senior-care bathroom project",
      caption: "Sin Ming Walk bathroom: WC support, shower support and caregiver-friendly fixtures.",
    },
    "home-accessibility": {
      src: "/images/senior-care/home-accessibility-support-rails.jpg",
      alt: "Senior bathroom support rail used for home accessibility planning",
      title: "Access planning",
      caption: "Routes, door clearances, thresholds and ramp decisions are reviewed as one movement path.",
    },
    "mobility-aids": {
      src: "/images/senior-care/mobility-bathroom-clearance.jpg",
      alt: "Clearance around WC and basin for reduced-mobility bathroom planning",
      title: "Mobility aid fit",
      caption: "Aids should suit the user, the lift, the doorway and the everyday walking route.",
    },
    "smart-safety-devices": {
      src: "/images/senior-care/sin-ming-bathroom-wc-basin.jpg",
      alt: "Shower zone with support bars for senior safety planning",
      title: "Caregiver alerts",
      caption: "Emergency buttons and sensors are set up so alerts reach the caregiver who will respond.",
    },
    "caregiver-home-planning": {
      src: "/images/senior-care/sin-ming-bathroom-wc-grab-bars.jpg",
      alt: "WC support bars used for caregiver-friendly bathroom planning",
      title: "Caregiver workflow",
      caption: "The plan considers where transfers happen, where fixtures are fixed and where support is needed.",
    },
  };
  const photo = photos[svc.slug];
  if (!photo) return `<div class="hero-illustration">${serviceIllustration(svc.slug)}</div>`;
  return `<div class="hero-photo-card service-hero-photo">
    <img src="${photo.src}" alt="${photo.alt}" width="960" height="720" loading="eager" decoding="async" />
    <div class="photo-caption">
      <strong>${escapeHtml(photo.title)}</strong>
      <span>${escapeHtml(photo.caption)}</span>
    </div>
  </div>`;
}

function seniorCareProjectGallery() {
  return `
  <section class="alt project-photo-gallery">
    <div class="container split-section">
      <div>
        <span class="eyebrow">Actual project photos</span>
        <h2>Sin Ming Walk senior-care bathroom reference</h2>
        <p>This project set is used as the main visual reference for bathroom safety work because it shows real installation outcomes: WC grab bars, shower support, basin clearance and a long wall support bar within a compact Singapore bathroom.</p>
      </div>
      <div class="photo-grid-four">
        <img src="/images/senior-care/sin-ming-bathroom-wc-grab-bars.jpg" alt="WC area with installed support grab bars" width="286" height="380" loading="lazy" decoding="async" />
        <img src="/images/senior-care/sin-ming-bathroom-shower-grab-bars.jpg" alt="Shower wall with installed senior support grab bars" width="304" height="404" loading="lazy" decoding="async" />
        <img src="/images/senior-care/sin-ming-bathroom-wc-basin.jpg" alt="WC and basin layout in senior-care bathroom renovation" width="255" height="342" loading="lazy" decoding="async" />
        <img src="/images/senior-care/sin-ming-bathroom-long-grab-bar.jpg" alt="Long grab bar along bathroom wall" width="274" height="364" loading="lazy" decoding="async" />
      </div>
    </div>
  </section>`;
}
