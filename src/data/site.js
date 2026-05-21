// Site configuration and content data for Senior Care Singapore.
// All page content lives here so the static generator can produce consistent
// HTML for every route while React hydrates only the interactive nav.

export const site = {
  name: "Senior Care Singapore",
  shortName: "SeniorCare SG",
  url: "https://seniorcaresingapore.com",
  description:
    "Senior Care Singapore plans and installs bathroom safety upgrades, home accessibility modifications, mobility aids and smart safety devices for elderly homes across Singapore.",
  legalName: "Ezzogenics",
  phone: "+65 6968 3098",
  phoneDisplay: "+65 6968 3098",
  whatsapp: "+65 9632 0750",
  whatsappDigits: "6596320750",
  email: "david@ezzogenics.com",
  address: {
    street: "Bartley Biz Centre, Blk 15 Kaki Bukit Road 4, #01-44",
    locality: "Singapore",
    postalCode: "417808",
    country: "SG",
  },
  hours: "Mon to Fri 09:00 to 18:00. Saturday by appointment.",
  hoursSpec: [
    { days: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "09:00", closes: "18:00" },
    { days: ["Saturday"], opens: "09:00", closes: "13:00", note: "By appointment" },
  ],
  serviceArea: "Singapore",
  areaServed: ["Singapore"],
  social: [],
};
