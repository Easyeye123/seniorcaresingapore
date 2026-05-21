// Page content for Senior Care Singapore. Every entry produces one static HTML
// file. The body of each page is composed in `src/pages/*.js`. This file
// declares routes, navigation labels, meta titles/descriptions and dates.

export const services = [
  {
    slug: "bathroom-safety",
    title: "Elderly Bathroom Safety Modification",
    nav: "Bathroom Safety",
    summary:
      "Grab bars, anti-slip flooring, foldable shower seats, raised toilet seats and basin support installation for safer Singapore HDB and condo bathrooms.",
    metaTitle: "Elderly Bathroom Safety Modification Singapore | Grab Bars & Shower Seats",
    metaDescription:
      "Bathroom safety upgrades for Singapore seniors: grab bars, anti-slip foldable support bars, shower seats, raised toilet seats and basin support. Home survey across Singapore.",
    h1: "Elderly Bathroom Safety Modification in Singapore",
  },
  {
    slug: "home-accessibility",
    title: "Home Accessibility Modification",
    nav: "Home Accessibility",
    summary:
      "Step-free entryways, doorway widening, lever taps, lever door handles, easy-reach switches, flooring transitions and lighting changes to support aging in place.",
    metaTitle: "Home Accessibility Modification Singapore | Aging in Place Renovation",
    metaDescription:
      "Accessibility renovation in Singapore: step-free entry, wider doorways, lever handles, easy-reach switches and senior-friendly lighting for HDB flats and condos.",
    h1: "Home Accessibility Modification for Seniors",
  },
  {
    slug: "mobility-aids",
    title: "Mobility Aids",
    nav: "Mobility Aids",
    summary:
      "Walking canes, rollators, standard and motorised wheelchairs, mobility scooters and transfer aids matched to the user and the home layout.",
    metaTitle: "Mobility Aids Singapore | Wheelchairs, Rollators, Walking Canes",
    metaDescription:
      "Mobility aids for seniors and people with reduced mobility in Singapore: walking canes, rollators, manual and motorised wheelchairs, mobility scooters. Home-fit advice.",
    h1: "Mobility Aids for Seniors and Adults with Reduced Mobility",
  },
  {
    slug: "smart-safety-devices",
    title: "Smart Elderly Safety Devices",
    nav: "Smart Safety Devices",
    summary:
      "GPS trackers, emergency SOS panic buttons, home security cameras and lifting devices that help seniors stay independent while keeping caregivers informed.",
    metaTitle: "Smart Elderly Safety Devices Singapore | SOS Buttons, GPS, Cameras",
    metaDescription:
      "Smart safety devices for elderly Singaporeans: GPS trackers, emergency SOS panic buttons, home security cameras and powered lifting devices. Installation and caregiver setup.",
    h1: "Smart Safety Devices for Elderly Living",
  },
  {
    slug: "caregiver-home-planning",
    title: "Caregiver-Friendly Home Planning",
    nav: "Caregiver Planning",
    summary:
      "Whole-home assessments that map fall risks, caregiver work-flows, equipment storage and discharge-from-hospital readiness into a phased modification plan.",
    metaTitle: "Caregiver-Friendly Home Planning Singapore | Senior Home Assessment",
    metaDescription:
      "Whole-home assessment and phased modification plan for Singapore households caring for an older parent. Fall risk, caregiver flow and equipment storage covered.",
    h1: "Caregiver-Friendly Home Planning",
  },
];

// The 5 BCA / SingHealth-cited resource articles requested by the client.
// Each one has a dedicated builder in src/pages/blog/*.js.
export const blog = [
  {
    slug: "ramp-calculation-wheelchair-senior-care",
    title: "Ramp Calculation and Construction for Wheelchair and Senior Care Access",
    nav: "Ramp Design",
    metaTitle: "Wheelchair Ramp Calculation Singapore | Slope, Length, Landings",
    metaDescription:
      "How to size a wheelchair ramp for senior and disability access in Singapore: rise/run ratios, BCA gradients, landings, width, handrails and slip resistance.",
    summary:
      "A contractor's walk-through of ramp gradient, length, landing and handrail decisions for wheelchair and senior access, referenced against BCA Code 2019.",
    h1: "Ramp Calculation and Construction for Wheelchair and Senior Care Access",
    date: "2025-04-02",
  },
  {
    slug: "accessibility-toilet-design-considerations",
    title: "Design Considerations for Accessibility Toilets for Disabled and Seniors",
    nav: "Accessible Toilets",
    metaTitle: "Accessible Toilet Design Singapore | Disabled & Senior Bathroom Layout",
    metaDescription:
      "Accessible toilet design for disabled and senior users in Singapore: clear floor space, WC height, grab bar layout, wash basin reach, doors and emergency call.",
    summary:
      "Layout, fixtures and grab bar geometry that make a toilet usable for wheelchair, walker and frail-elderly users, referenced against BCA Code 2019 Chapter 5.",
    h1: "Design Considerations for Accessibility Toilets",
    date: "2025-04-10",
  },
  {
    slug: "dementia-bathroom-design",
    title: "How Dementia Affects the Design of Bathrooms for Seniors",
    nav: "Dementia Bathrooms",
    metaTitle: "Dementia-Friendly Bathroom Design Singapore | Lighting, Contrast, Layout",
    metaDescription:
      "Dementia-friendly bathroom design for Singapore homes: clear wayfinding, glare reduction, colour contrast, simple layouts, night lighting and caregiver visibility.",
    summary:
      "How cognitive changes in dementia shape practical decisions about bathroom lighting, contrast, layout, locks and caregiver visibility.",
    h1: "How Dementia Affects the Design of Bathrooms for Seniors",
    date: "2025-04-18",
  },
  {
    slug: "stroke-disability-living-quarters-design",
    title: "How Stroke and Disability Affect Living Quarters Design",
    nav: "Stroke & Disability Homes",
    metaTitle: "Stroke and Disability Home Design Singapore | Living Quarters Layout",
    metaDescription:
      "Designing living quarters after stroke or disability in Singapore: turning space, bed transfer, route widths, door swings, reachable controls, non-slip flooring.",
    summary:
      "Practical changes to bedrooms, living areas and routes that make a home work for a wheelchair or walker user after a stroke.",
    h1: "How Stroke and Disability Affect Living Quarters Design",
    date: "2025-04-26",
  },
  {
    slug: "wc-types-and-aids-for-stroke-patients",
    title: "Types of WCs and Functional Devices to Aid Stroke Patients",
    nav: "WC Types & Stroke Aids",
    metaTitle: "WCs and Toilet Aids for Stroke Patients Singapore | Types & Devices",
    metaDescription:
      "Types of water closets and toilet aids for stroke patients in Singapore: WC heights, raised seats, commode chairs, grab bars, bidet sprays and transfer aids.",
    summary:
      "WC types, raised seats, commodes, grab bar geometry and transfer aids that support seated toileting after a stroke or hemiparesis.",
    h1: "Types of WCs and Functional Devices to Aid Stroke Patients",
    date: "2025-05-04",
  },
];

// Citations re-used across blog posts.
export const refs = {
  lifesg: { text: "LifeSG senior care services guide", href: "https://www.life.gov.sg/guides/senior-care-services" },
  aic: { text: "Agency for Integrated Care care services", href: "https://www.aic.sg/care-services" },
  aicDayCare: { text: "AIC day care services", href: "https://www.aic.sg/care-services/day-care" },
  bca: {
    text: "BCA Code on Accessibility in the Built Environment 2019",
    href: "https://www1.bca.gov.sg/regulatory-info/building-control/universal-design-and-friendly-buildings/code-on-accessibility",
  },
  singhealthDementia: {
    text: "SingHealth Healthy Living Series — A Caregiver's Easy Guide: Supporting Persons with Dementia",
    href: "https://www.singhealth.com.sg/patient-care/conditions-treatments/dementia",
  },
};
