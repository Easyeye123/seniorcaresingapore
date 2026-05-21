// Custom inline SVG illustrations for Senior Care Singapore.
// Palette: primary #2c5f8a (calm blue), teal #5b9aa0, accent #c47b2c (warm amber),
// cream #f6f4ee, soft #eef3f8.  All decorative graphics use role="img" with
// descriptive aria-label so they remain meaningful to assistive tech.

// ---------- Logo ----------
export const logoSvg = `
<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-label="Senior Care Singapore logo">
  <defs>
    <linearGradient id="lgmark" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#2c5f8a"/><stop offset="1" stop-color="#5b9aa0"/>
    </linearGradient>
  </defs>
  <rect width="40" height="40" rx="10" fill="url(#lgmark)"/>
  <path d="M9 24 L20 13 L31 24" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M13 22v9h14v-9" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="20" cy="20" r="2.4" fill="#c47b2c"/>
</svg>`;

// ---------- Homepage hero: illustrated accessible-home floor plan ----------
// Shows a senior with caregiver, ramp at entrance, wheelchair turning path,
// bathroom with grab bars and shower seat, call button.
export const heroSvg = `
<svg viewBox="0 0 800 560" xmlns="http://www.w3.org/2000/svg" role="img"
     aria-label="Illustration of an accessible single-storey home with a ramp at the entrance, wheelchair turning path, bathroom with grab bars and shower seat, an SOS call button and a senior with a caregiver">
  <defs>
    <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#dceaf3"/><stop offset="1" stop-color="#f3f7fb"/>
    </linearGradient>
    <linearGradient id="floor" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#f3ede0"/><stop offset="1" stop-color="#e7dcc4"/>
    </linearGradient>
    <linearGradient id="wallpaint" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f0f5fa"/>
    </linearGradient>
    <linearGradient id="roof" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#2c5f8a"/><stop offset="1" stop-color="#1f476a"/>
    </linearGradient>
  </defs>

  <!-- backdrop -->
  <rect width="800" height="560" fill="url(#sky)"/>

  <!-- soft ground -->
  <ellipse cx="400" cy="510" rx="380" ry="50" fill="#5b9aa0" opacity="0.10"/>

  <!-- roof -->
  <polygon points="80,150 720,150 660,90 140,90" fill="url(#roof)"/>
  <polygon points="80,150 720,150 700,165 100,165" fill="#1a3a59"/>

  <!-- house wall -->
  <rect x="100" y="150" width="600" height="320" fill="url(#wallpaint)" stroke="#c9d4df" stroke-width="2"/>

  <!-- floor -->
  <rect x="100" y="430" width="600" height="40" fill="url(#floor)"/>
  <line x1="100" y1="430" x2="700" y2="430" stroke="#b9aa86" stroke-width="1.5"/>

  <!-- room divider -->
  <line x1="430" y1="170" x2="430" y2="430" stroke="#c9d4df" stroke-width="2" stroke-dasharray="6 5"/>

  <!-- ====== LEFT ROOM: living area with senior + caregiver ====== -->
  <!-- window -->
  <rect x="140" y="195" width="120" height="80" fill="#dfeaf2" stroke="#8aa6ba" stroke-width="2" rx="4"/>
  <line x1="200" y1="195" x2="200" y2="275" stroke="#8aa6ba" stroke-width="2"/>
  <line x1="140" y1="235" x2="260" y2="235" stroke="#8aa6ba" stroke-width="2"/>

  <!-- framed picture -->
  <rect x="305" y="200" width="90" height="60" fill="#ffe6c2" stroke="#c47b2c" stroke-width="2" rx="3"/>
  <circle cx="325" cy="220" r="5" fill="#c47b2c"/>
  <polygon points="305,260 340,235 370,250 395,230 395,260" fill="#5b9aa0"/>

  <!-- sofa -->
  <rect x="135" y="335" width="135" height="55" rx="10" fill="#a4b8c8"/>
  <rect x="135" y="320" width="135" height="25" rx="8" fill="#bcccda"/>
  <rect x="130" y="335" width="15" height="60" rx="4" fill="#8ea4b6"/>
  <rect x="260" y="335" width="15" height="60" rx="4" fill="#8ea4b6"/>

  <!-- caregiver standing next to senior -->
  <!-- caregiver -->
  <g transform="translate(305 320)">
    <circle cx="0" cy="-20" r="14" fill="#f6d3b3"/>
    <path d="M-12 -10 Q-18 -28 -2 -32 Q14 -34 12 -16" fill="#3a4a5c"/>
    <rect x="-14" y="-6" width="28" height="48" rx="10" fill="#5b9aa0"/>
    <rect x="-14" y="38" width="11" height="42" rx="3" fill="#2c4255"/>
    <rect x="3" y="38" width="11" height="42" rx="3" fill="#2c4255"/>
    <!-- arm reaching to senior -->
    <rect x="10" y="2" width="32" height="9" rx="4" fill="#5b9aa0" transform="rotate(20 10 2)"/>
  </g>

  <!-- senior with walking cane -->
  <g transform="translate(370 330)">
    <circle cx="0" cy="-22" r="13" fill="#f6d3b3"/>
    <!-- white hair -->
    <path d="M-12 -22 Q-10 -36 0 -36 Q12 -36 12 -22" fill="#e2e6eb"/>
    <!-- body -->
    <rect x="-12" y="-9" width="24" height="44" rx="9" fill="#c47b2c"/>
    <!-- legs -->
    <rect x="-10" y="33" width="9" height="38" rx="3" fill="#4a3522"/>
    <rect x="1" y="33" width="9" height="38" rx="3" fill="#4a3522"/>
    <!-- cane -->
    <line x1="14" y1="0" x2="22" y2="72" stroke="#2c5f8a" stroke-width="3" stroke-linecap="round"/>
    <path d="M14 0 q4 -4 6 0" stroke="#2c5f8a" stroke-width="3" fill="none" stroke-linecap="round"/>
  </g>

  <!-- ====== RIGHT ROOM: accessible bathroom ====== -->
  <!-- tile background -->
  <rect x="440" y="170" width="250" height="255" fill="#eef3f8"/>
  <g stroke="#c9d4df" stroke-width="1">
    <line x1="440" y1="225" x2="690" y2="225"/>
    <line x1="440" y1="280" x2="690" y2="280"/>
    <line x1="440" y1="335" x2="690" y2="335"/>
    <line x1="440" y1="390" x2="690" y2="390"/>
    <line x1="500" y1="170" x2="500" y2="425"/>
    <line x1="565" y1="170" x2="565" y2="425"/>
    <line x1="625" y1="170" x2="625" y2="425"/>
  </g>

  <!-- shower zone -->
  <rect x="450" y="185" width="115" height="180" rx="6" fill="#ffffff" stroke="#c9d4df" stroke-width="2"/>
  <!-- shower head -->
  <line x1="508" y1="190" x2="508" y2="218" stroke="#7a8a9a" stroke-width="4"/>
  <rect x="498" y="218" width="20" height="8" rx="3" fill="#7a8a9a"/>
  <g stroke="#a8bccd" stroke-width="1.6" opacity="0.7">
    <line x1="500" y1="232" x2="496" y2="252"/>
    <line x1="508" y1="232" x2="508" y2="256"/>
    <line x1="516" y1="232" x2="520" y2="252"/>
  </g>
  <!-- L-shaped grab bar -->
  <rect x="455" y="270" width="100" height="9" rx="4" fill="#2c5f8a"/>
  <rect x="546" y="270" width="9" height="80" rx="4" fill="#2c5f8a"/>
  <!-- shower seat -->
  <rect x="460" y="320" width="80" height="14" rx="4" fill="#c47b2c"/>
  <rect x="465" y="334" width="6" height="28" fill="#9d5f1c"/>
  <rect x="530" y="334" width="6" height="28" fill="#9d5f1c"/>

  <!-- WC -->
  <rect x="590" y="270" width="70" height="80" rx="8" fill="#ffffff" stroke="#c9d4df" stroke-width="2"/>
  <ellipse cx="625" cy="295" rx="22" ry="13" fill="#dbe5ee"/>
  <rect x="595" y="218" width="60" height="50" rx="6" fill="#ffffff" stroke="#c9d4df" stroke-width="2"/>
  <!-- WC vertical grab bar -->
  <rect x="666" y="248" width="9" height="100" rx="4" fill="#2c5f8a"/>

  <!-- ===== Wheelchair turning circle path ===== -->
  <circle cx="500" cy="395" r="38" fill="none" stroke="#c47b2c" stroke-width="2" stroke-dasharray="5 4" opacity="0.85"/>
  <text x="500" y="399" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#7a4c14">Ø 1500</text>

  <!-- ===== Entrance ramp ===== -->
  <!-- ramp -->
  <polygon points="100,440 100,460 30,470 30,460" fill="#5b9aa0"/>
  <polygon points="100,440 100,460 30,470 28,464" fill="#3f7e85"/>
  <!-- handrail -->
  <line x1="32" y1="455" x2="100" y2="425" stroke="#1f476a" stroke-width="3" stroke-linecap="round"/>
  <circle cx="32" cy="455" r="3" fill="#1f476a"/>
  <circle cx="100" cy="425" r="3" fill="#1f476a"/>
  <!-- door -->
  <rect x="106" y="370" width="40" height="60" fill="#3a6e9b" stroke="#1f476a" stroke-width="2"/>
  <circle cx="140" cy="402" r="2" fill="#c47b2c"/>

  <!-- ===== SOS call pendant floating callout ===== -->
  <g transform="translate(660 105)">
    <circle r="32" fill="#ffffff" stroke="#c47b2c" stroke-width="3"/>
    <circle r="18" fill="#c47b2c"/>
    <text x="0" y="5" text-anchor="middle" fill="#fff" font-family="system-ui, sans-serif" font-weight="700" font-size="14">SOS</text>
    <!-- pulse rings -->
    <circle r="40" fill="none" stroke="#c47b2c" stroke-width="2" opacity="0.5"/>
    <circle r="48" fill="none" stroke="#c47b2c" stroke-width="1.5" opacity="0.25"/>
  </g>

  <!-- subtle floor plan label -->
  <text x="178" y="455" font-family="system-ui, sans-serif" font-size="12" fill="#7a8a9a" font-style="italic">Living area</text>
  <text x="510" y="455" font-family="system-ui, sans-serif" font-size="12" fill="#7a8a9a" font-style="italic">Accessible bathroom</text>
</svg>`;

// ---------- Service tile illustrations — one per slug ----------
const TILE_COLORS = {
  primary: "#2c5f8a", primaryDark: "#1f476a",
  teal: "#5b9aa0", tealDark: "#3f7e85",
  amber: "#c47b2c", amberDark: "#9d5f1c",
  cream: "#f6f4ee", soft: "#eef3f8", ink: "#1d2a3a",
};

export function serviceIllustration(slug) {
  const c = TILE_COLORS;
  switch (slug) {
    case "bathroom-safety":
      return `
<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bathroom safety: shower with L-shaped grab bar, fold-down seat and anti-slip floor">
  <defs><linearGradient id="bsbg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#eef3f8"/><stop offset="1" stop-color="#dbe6f1"/></linearGradient></defs>
  <rect width="400" height="260" fill="url(#bsbg)"/>
  <!-- floor stripes (anti-slip) -->
  <rect y="210" width="400" height="50" fill="#e7dcc4"/>
  <g stroke="#c9b88c" stroke-width="1.5"><line x1="0" y1="222" x2="400" y2="222"/><line x1="0" y1="238" x2="400" y2="238"/></g>
  <!-- shower wall -->
  <rect x="60" y="40" width="200" height="180" rx="6" fill="#ffffff" stroke="#c9d4df" stroke-width="2"/>
  <line x1="60" y1="80" x2="260" y2="80" stroke="#dbe6f1" stroke-width="1"/>
  <line x1="60" y1="130" x2="260" y2="130" stroke="#dbe6f1" stroke-width="1"/>
  <line x1="60" y1="180" x2="260" y2="180" stroke="#dbe6f1" stroke-width="1"/>
  <line x1="160" y1="40" x2="160" y2="220" stroke="#dbe6f1" stroke-width="1"/>
  <!-- shower head -->
  <line x1="130" y1="55" x2="130" y2="90" stroke="#7a8a9a" stroke-width="5"/>
  <rect x="118" y="90" width="24" height="9" rx="3" fill="#7a8a9a"/>
  <!-- L grab bar -->
  <rect x="76" y="120" width="160" height="11" rx="5" fill="${c.primary}"/>
  <rect x="225" y="120" width="11" height="80" rx="5" fill="${c.primary}"/>
  <!-- shower seat (folded down) -->
  <rect x="78" y="170" width="120" height="14" rx="4" fill="${c.amber}"/>
  <rect x="86" y="184" width="6" height="26" fill="${c.amberDark}"/>
  <rect x="184" y="184" width="6" height="26" fill="${c.amberDark}"/>
  <!-- non-slip mat -->
  <rect x="280" y="195" width="100" height="20" rx="4" fill="${c.teal}" opacity="0.85"/>
  <g stroke="#fff" stroke-width="1.5" opacity="0.8">
    <line x1="290" y1="205" x2="370" y2="205"/>
    <line x1="290" y1="200" x2="290" y2="210"/>
    <line x1="310" y1="200" x2="310" y2="210"/>
    <line x1="330" y1="200" x2="330" y2="210"/>
    <line x1="350" y1="200" x2="350" y2="210"/>
  </g>
</svg>`;

    case "home-accessibility":
      return `
<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Home accessibility: entrance ramp with handrails leading to a doorway with a level threshold">
  <defs><linearGradient id="habg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f3ede0"/><stop offset="1" stop-color="#e7dcc4"/></linearGradient></defs>
  <rect width="400" height="260" fill="url(#habg)"/>
  <!-- house wall -->
  <rect x="240" y="40" width="160" height="220" fill="#ffffff"/>
  <polygon points="240,40 240,20 400,20 400,40" fill="${c.primary}"/>
  <!-- door -->
  <rect x="280" y="120" width="70" height="140" fill="${c.primary}"/>
  <rect x="285" y="125" width="60" height="60" fill="#dbe6f1" opacity="0.85"/>
  <circle cx="340" cy="195" r="3" fill="${c.amber}"/>
  <!-- ramp -->
  <polygon points="240,260 240,228 30,250 30,260" fill="${c.teal}"/>
  <polygon points="240,228 240,236 30,258 30,250" fill="${c.tealDark}"/>
  <!-- handrails both sides -->
  <line x1="35" y1="247" x2="240" y2="215" stroke="${c.primaryDark}" stroke-width="4" stroke-linecap="round"/>
  <line x1="35" y1="255" x2="240" y2="222" stroke="${c.primaryDark}" stroke-width="3" opacity="0.55" stroke-linecap="round"/>
  <!-- vertical posts -->
  <line x1="80" y1="240" x2="80" y2="247" stroke="${c.primaryDark}" stroke-width="2"/>
  <line x1="130" y1="234" x2="130" y2="244" stroke="${c.primaryDark}" stroke-width="2"/>
  <line x1="180" y1="227" x2="180" y2="240" stroke="${c.primaryDark}" stroke-width="2"/>
  <!-- gradient marker -->
  <line x1="40" y1="252" x2="230" y2="222" stroke="${c.amber}" stroke-width="1.6" stroke-dasharray="4 3"/>
  <text x="120" y="265" font-family="system-ui" font-size="11" fill="${c.amberDark}" font-weight="600">1 : 12 max</text>
  <!-- wheelchair on ramp -->
  <g transform="translate(150 200)">
    <circle r="13" fill="none" stroke="${c.ink}" stroke-width="2.4"/>
    <circle cx="-12" cy="9" r="5" fill="none" stroke="${c.ink}" stroke-width="2"/>
    <circle r="3" fill="${c.amber}"/>
  </g>
</svg>`;

    case "mobility-aids":
      return `
<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mobility aids: walking cane, rollator and wheelchair side by side">
  <defs><linearGradient id="mabg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#eef3f8"/><stop offset="1" stop-color="#dbe6f1"/></linearGradient></defs>
  <rect width="400" height="260" fill="url(#mabg)"/>
  <rect y="215" width="400" height="45" fill="#e7dcc4"/>
  <!-- cane -->
  <g transform="translate(70 60)">
    <path d="M0 0 q12 -10 18 4" stroke="${c.primaryDark}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <line x1="6" y1="0" x2="6" y2="155" stroke="${c.primaryDark}" stroke-width="5" stroke-linecap="round"/>
    <rect x="0" y="155" width="14" height="8" rx="3" fill="#1d2a3a"/>
  </g>
  <text x="60" y="240" font-family="system-ui" font-size="12" fill="${c.ink}" font-weight="600">Cane</text>
  <!-- rollator -->
  <g transform="translate(140 75)">
    <line x1="0" y1="0" x2="0" y2="120" stroke="${c.primaryDark}" stroke-width="4"/>
    <line x1="60" y1="0" x2="60" y2="120" stroke="${c.primaryDark}" stroke-width="4"/>
    <rect x="-4" y="-6" width="20" height="10" rx="3" fill="${c.ink}"/>
    <rect x="44" y="-6" width="20" height="10" rx="3" fill="${c.ink}"/>
    <!-- seat -->
    <rect x="6" y="55" width="48" height="10" rx="3" fill="${c.amber}"/>
    <!-- bar -->
    <line x1="0" y1="40" x2="60" y2="40" stroke="${c.primaryDark}" stroke-width="3"/>
    <!-- wheels -->
    <circle cx="0" cy="125" r="10" fill="none" stroke="${c.ink}" stroke-width="2.5"/>
    <circle cx="60" cy="125" r="10" fill="none" stroke="${c.ink}" stroke-width="2.5"/>
  </g>
  <text x="153" y="240" font-family="system-ui" font-size="12" fill="${c.ink}" font-weight="600">Rollator</text>
  <!-- wheelchair -->
  <g transform="translate(265 70)">
    <!-- frame -->
    <rect x="0" y="40" width="70" height="10" fill="${c.primaryDark}"/>
    <rect x="0" y="50" width="10" height="60" fill="${c.primaryDark}"/>
    <rect x="60" y="50" width="10" height="60" fill="${c.primaryDark}"/>
    <!-- backrest -->
    <rect x="0" y="-10" width="10" height="55" fill="${c.primaryDark}"/>
    <!-- seat cushion -->
    <rect x="2" y="42" width="66" height="6" fill="${c.amber}"/>
    <!-- big wheel -->
    <circle cx="35" cy="115" r="28" fill="none" stroke="${c.ink}" stroke-width="3"/>
    <circle cx="35" cy="115" r="6" fill="${c.ink}"/>
    <!-- small front wheel -->
    <circle cx="80" cy="125" r="10" fill="none" stroke="${c.ink}" stroke-width="2.5"/>
    <!-- footrest -->
    <line x1="68" y1="100" x2="92" y2="115" stroke="${c.primaryDark}" stroke-width="3"/>
  </g>
  <text x="280" y="240" font-family="system-ui" font-size="12" fill="${c.ink}" font-weight="600">Wheelchair</text>
</svg>`;

    case "smart-safety-devices":
      return `
<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Smart safety devices: SOS pendant, motion sensor and caregiver phone alert">
  <defs><linearGradient id="ssbg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f3ede0"/><stop offset="1" stop-color="#e7dcc4"/></linearGradient></defs>
  <rect width="400" height="260" fill="url(#ssbg)"/>
  <!-- SOS pendant -->
  <g transform="translate(90 130)">
    <circle r="45" fill="#fff" stroke="${c.amber}" stroke-width="4"/>
    <circle r="30" fill="${c.amber}"/>
    <text y="6" text-anchor="middle" font-family="system-ui" font-size="20" font-weight="700" fill="#fff">SOS</text>
    <circle r="55" fill="none" stroke="${c.amber}" stroke-width="2" opacity="0.5"/>
    <circle r="68" fill="none" stroke="${c.amber}" stroke-width="1.5" opacity="0.25"/>
    <!-- lanyard -->
    <path d="M-10 -45 Q-2 -75 0 -50" stroke="${c.primaryDark}" stroke-width="2" fill="none"/>
    <path d="M10 -45 Q2 -75 0 -50" stroke="${c.primaryDark}" stroke-width="2" fill="none"/>
  </g>
  <!-- wifi waves -->
  <g transform="translate(200 100)" stroke="${c.teal}" stroke-width="2.5" fill="none" stroke-linecap="round">
    <path d="M0 0 q10 -10 22 0"/>
    <path d="M-6 8 q16 -16 36 0"/>
    <path d="M-12 16 q22 -22 50 0"/>
  </g>
  <!-- phone -->
  <g transform="translate(280 80)">
    <rect width="80" height="140" rx="12" fill="${c.ink}"/>
    <rect x="5" y="14" width="70" height="108" rx="4" fill="#dbe6f1"/>
    <circle cx="40" cy="132" r="3.5" fill="#fff"/>
    <!-- alert dot -->
    <circle cx="65" cy="20" r="9" fill="${c.amber}"/>
    <text x="40" y="55" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="${c.primaryDark}">ALERT</text>
    <rect x="14" y="63" width="52" height="6" rx="2" fill="${c.primary}"/>
    <rect x="14" y="76" width="40" height="5" rx="2" fill="${c.ink}" opacity="0.4"/>
    <rect x="14" y="86" width="44" height="5" rx="2" fill="${c.ink}" opacity="0.4"/>
    <rect x="14" y="100" width="52" height="14" rx="4" fill="${c.amber}"/>
  </g>
</svg>`;

    case "caregiver-home-planning":
      return `
<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Caregiver home planning: floor plan sketch on clipboard with checklist and pen">
  <defs><linearGradient id="cpbg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#eef3f8"/><stop offset="1" stop-color="#dbe6f1"/></linearGradient></defs>
  <rect width="400" height="260" fill="url(#cpbg)"/>
  <!-- clipboard -->
  <rect x="40" y="30" width="200" height="220" rx="8" fill="#fff" stroke="${c.primaryDark}" stroke-width="2"/>
  <rect x="100" y="20" width="80" height="20" rx="4" fill="${c.primaryDark}"/>
  <!-- floor plan inside -->
  <rect x="60" y="60" width="160" height="100" fill="none" stroke="${c.primary}" stroke-width="2"/>
  <line x1="130" y1="60" x2="130" y2="160" stroke="${c.primary}" stroke-width="2"/>
  <line x1="60" y1="115" x2="130" y2="115" stroke="${c.primary}" stroke-width="2"/>
  <!-- doors -->
  <path d="M100 60 a14 14 0 0 1 14 14" stroke="${c.amber}" stroke-width="2" fill="none"/>
  <path d="M130 90 a14 14 0 0 1 14 14" stroke="${c.amber}" stroke-width="2" fill="none"/>
  <!-- icons inside rooms -->
  <rect x="68" y="75" width="20" height="14" rx="3" fill="${c.teal}" opacity="0.7"/>
  <circle cx="160" cy="90" r="8" fill="${c.amber}" opacity="0.7"/>
  <rect x="160" y="130" width="20" height="14" rx="3" fill="${c.primary}" opacity="0.7"/>
  <!-- checklist -->
  <g font-family="system-ui" font-size="11" fill="${c.ink}">
    <rect x="60" y="175" width="12" height="12" rx="2" fill="${c.teal}"/>
    <path d="M62 181 l3 3 l5 -6" stroke="#fff" stroke-width="2" fill="none"/>
    <text x="80" y="185">Bathroom audit</text>
    <rect x="60" y="195" width="12" height="12" rx="2" fill="${c.teal}"/>
    <path d="M62 201 l3 3 l5 -6" stroke="#fff" stroke-width="2" fill="none"/>
    <text x="80" y="205">Transfer plan</text>
    <rect x="60" y="215" width="12" height="12" rx="2" fill="none" stroke="${c.primary}" stroke-width="2"/>
    <text x="80" y="225">Phased works</text>
  </g>
  <!-- pen -->
  <g transform="translate(285 110) rotate(25)">
    <rect x="0" y="0" width="80" height="14" rx="3" fill="${c.amber}"/>
    <polygon points="80,0 95,7 80,14" fill="${c.amberDark}"/>
    <rect x="0" y="0" width="14" height="14" fill="${c.primaryDark}"/>
  </g>
</svg>`;

    default:
      return serviceIllustration("home-accessibility");
  }
}

// ---------- BLOG DIAGRAMS ----------

// 1. Ramp calculation: rise/run diagram with slope explanation
export const rampDiagramSvg = `
<svg viewBox="0 0 800 380" xmlns="http://www.w3.org/2000/svg" role="img"
     aria-label="Ramp rise and run diagram showing a wheelchair ramp at 1 in 12 gradient with handrails, level landings at top and bottom, and labels for rise, run and slope angle">
  <defs>
    <linearGradient id="rampbg" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#f3ede0"/><stop offset="1" stop-color="#e7dcc4"/>
    </linearGradient>
  </defs>
  <rect width="800" height="380" fill="url(#rampbg)"/>

  <!-- ground -->
  <line x1="40" y1="310" x2="760" y2="310" stroke="#7a8a9a" stroke-width="2"/>
  <g stroke="#7a8a9a" stroke-width="1.2">
    <line x1="60" y1="315" x2="50" y2="325"/><line x1="120" y1="315" x2="110" y2="325"/>
    <line x1="180" y1="315" x2="170" y2="325"/><line x1="240" y1="315" x2="230" y2="325"/>
    <line x1="700" y1="315" x2="690" y2="325"/><line x1="740" y1="315" x2="730" y2="325"/>
  </g>

  <!-- bottom landing -->
  <rect x="60" y="298" width="120" height="12" fill="#5b9aa0"/>
  <text x="120" y="332" text-anchor="middle" font-family="system-ui" font-size="12" fill="#3f7e85" font-weight="600">Bottom landing ≥ 1500 mm</text>

  <!-- ramp surface -->
  <polygon points="180,298 600,170 600,182 180,310" fill="#2c5f8a"/>
  <polygon points="180,298 600,170 600,176 180,304" fill="#3a6e9b"/>

  <!-- top landing & door -->
  <rect x="600" y="160" width="160" height="20" fill="#5b9aa0"/>
  <rect x="600" y="80" width="160" height="80" fill="#fff" stroke="#c9d4df" stroke-width="2"/>
  <rect x="650" y="90" width="60" height="70" fill="#3a6e9b"/>
  <circle cx="700" cy="128" r="2.5" fill="#c47b2c"/>
  <text x="680" y="200" text-anchor="middle" font-family="system-ui" font-size="12" fill="#3f7e85" font-weight="600">Top landing ≥ 1500 mm</text>

  <!-- handrail top -->
  <line x1="180" y1="270" x2="600" y2="140" stroke="#1f476a" stroke-width="5" stroke-linecap="round"/>
  <!-- handrail lower -->
  <line x1="180" y1="288" x2="600" y2="158" stroke="#1f476a" stroke-width="3.5" opacity="0.7" stroke-linecap="round"/>
  <!-- vertical posts -->
  <g stroke="#1f476a" stroke-width="2.5">
    <line x1="260" y1="273" x2="260" y2="298"/>
    <line x1="340" y1="248" x2="340" y2="273"/>
    <line x1="420" y1="222" x2="420" y2="248"/>
    <line x1="500" y1="197" x2="500" y2="222"/>
  </g>

  <!-- rise dimension (vertical) -->
  <line x1="615" y1="180" x2="615" y2="310" stroke="#c47b2c" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="610" y1="180" x2="620" y2="180" stroke="#c47b2c" stroke-width="2"/>
  <line x1="610" y1="310" x2="620" y2="310" stroke="#c47b2c" stroke-width="2"/>
  <text x="625" y="250" font-family="system-ui" font-size="14" font-weight="700" fill="#7a4c14">rise</text>
  <text x="625" y="268" font-family="system-ui" font-size="12" fill="#7a4c14">e.g. 100 mm</text>

  <!-- run dimension (horizontal) -->
  <line x1="180" y1="335" x2="600" y2="335" stroke="#c47b2c" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="180" y1="330" x2="180" y2="340" stroke="#c47b2c" stroke-width="2"/>
  <line x1="600" y1="330" x2="600" y2="340" stroke="#c47b2c" stroke-width="2"/>
  <text x="390" y="358" text-anchor="middle" font-family="system-ui" font-size="14" font-weight="700" fill="#7a4c14">run  (12 × rise for 1 : 12)</text>

  <!-- angle arc + label -->
  <path d="M180 298 a40 40 0 0 0 -8 -22" stroke="#c47b2c" stroke-width="2" fill="none"/>
  <text x="200" y="288" font-family="system-ui" font-size="13" font-weight="700" fill="#7a4c14">θ ≈ 4.8°</text>

  <!-- wheelchair user mid-ramp -->
  <g transform="translate(390 215)">
    <circle cx="0" cy="-26" r="9" fill="#1d2a3a"/>
    <path d="M-7 -26 q0 -10 7 -10 q7 0 7 10" fill="#e2e6eb"/>
    <rect x="-4" y="-17" width="8" height="18" fill="#c47b2c"/>
    <rect x="-10" y="0" width="22" height="6" fill="#1d2a3a"/>
    <circle cx="-12" cy="14" r="11" fill="none" stroke="#1d2a3a" stroke-width="2.6"/>
    <circle cx="10" cy="14" r="11" fill="none" stroke="#1d2a3a" stroke-width="2.6"/>
  </g>

  <!-- key formula box -->
  <rect x="40" y="40" width="220" height="80" rx="10" fill="#fff" stroke="#c9d4df" stroke-width="1.5"/>
  <text x="56" y="64" font-family="system-ui" font-size="13" fill="#1f476a" font-weight="700">SLOPE  =  rise  ÷  run</text>
  <text x="56" y="86" font-family="system-ui" font-size="13" fill="#1d2a3a">1 : 12  →  100 mm rise needs 1200 mm run</text>
  <text x="56" y="106" font-family="system-ui" font-size="13" fill="#1d2a3a">1 : 15  →  100 mm rise needs 1500 mm run</text>
</svg>`;

// 2. Accessible toilet layout
export const toiletLayoutSvg = `
<svg viewBox="0 0 700 460" xmlns="http://www.w3.org/2000/svg" role="img"
     aria-label="Plan view of an accessible toilet 1500 by 1750 mm showing WC with side and rear grab bars, basin, door swing outward and a 1500 mm wheelchair turning circle">
  <defs>
    <linearGradient id="tilebg" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#eef3f8"/><stop offset="1" stop-color="#dbe6f1"/>
    </linearGradient>
  </defs>
  <rect width="700" height="460" fill="url(#tilebg)"/>

  <!-- room rectangle 1500 x 1750 (scaled) -->
  <rect x="100" y="60" width="450" height="350" fill="#fff" stroke="#1f476a" stroke-width="3"/>

  <!-- tile grid -->
  <g stroke="#dbe6f1" stroke-width="1">
    <line x1="100" y1="130" x2="550" y2="130"/>
    <line x1="100" y1="200" x2="550" y2="200"/>
    <line x1="100" y1="270" x2="550" y2="270"/>
    <line x1="100" y1="340" x2="550" y2="340"/>
    <line x1="190" y1="60" x2="190" y2="410"/>
    <line x1="280" y1="60" x2="280" y2="410"/>
    <line x1="370" y1="60" x2="370" y2="410"/>
    <line x1="460" y1="60" x2="460" y2="410"/>
  </g>

  <!-- WC (top-right area) -->
  <rect x="380" y="80" width="150" height="80" rx="10" fill="#fff" stroke="#1f476a" stroke-width="2.5"/>
  <ellipse cx="455" cy="120" rx="55" ry="28" fill="#dbe6f1"/>
  <rect x="395" y="65" width="120" height="20" rx="6" fill="#fff" stroke="#1f476a" stroke-width="2"/>

  <!-- side grab bar (horizontal, next to WC) -->
  <rect x="380" y="170" width="150" height="12" rx="6" fill="#c47b2c"/>
  <!-- rear grab bar (vertical, behind WC) -->
  <rect x="355" y="80" width="12" height="100" rx="6" fill="#c47b2c"/>

  <!-- Basin (bottom-right) -->
  <rect x="430" y="320" width="100" height="50" rx="6" fill="#fff" stroke="#1f476a" stroke-width="2.5"/>
  <ellipse cx="480" cy="345" rx="32" ry="14" fill="#dbe6f1"/>
  <circle cx="480" cy="328" r="3" fill="#7a8a9a"/>
  <!-- basin grab/support bar -->
  <rect x="425" y="378" width="110" height="9" rx="4" fill="#c47b2c"/>

  <!-- wheelchair turning circle 1500 mm -->
  <circle cx="220" cy="240" r="115" fill="${TILE_COLORS.teal}" opacity="0.18" stroke="${TILE_COLORS.teal}" stroke-width="2.5" stroke-dasharray="7 5"/>
  <text x="220" y="244" text-anchor="middle" font-family="system-ui" font-size="14" font-weight="700" fill="${TILE_COLORS.tealDark}">Ø 1500 mm</text>
  <text x="220" y="262" text-anchor="middle" font-family="system-ui" font-size="11" fill="${TILE_COLORS.tealDark}">turning circle</text>

  <!-- door swing outward (left wall) -->
  <line x1="100" y1="260" x2="100" y2="380" stroke="#fff" stroke-width="6"/>
  <path d="M100 380 a80 80 0 0 0 80 -80" stroke="#c47b2c" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
  <rect x="40" y="378" width="60" height="6" rx="2" fill="#3a6e9b"/>
  <text x="35" y="400" font-family="system-ui" font-size="11" fill="#1f476a" font-weight="600">Door opens outward</text>

  <!-- transfer space label -->
  <rect x="280" y="80" width="90" height="100" fill="${TILE_COLORS.amber}" opacity="0.18" stroke="${TILE_COLORS.amber}" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="325" y="125" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="${TILE_COLORS.amberDark}">Side</text>
  <text x="325" y="140" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="${TILE_COLORS.amberDark}">transfer</text>
  <text x="325" y="155" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="${TILE_COLORS.amberDark}">space</text>

  <!-- overall dimensions -->
  <line x1="100" y1="40" x2="550" y2="40" stroke="#1d2a3a" stroke-width="1.5"/>
  <line x1="100" y1="34" x2="100" y2="46" stroke="#1d2a3a" stroke-width="1.5"/>
  <line x1="550" y1="34" x2="550" y2="46" stroke="#1d2a3a" stroke-width="1.5"/>
  <text x="325" y="32" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="700" fill="#1d2a3a">1750 mm minimum</text>

  <line x1="585" y1="60" x2="585" y2="410" stroke="#1d2a3a" stroke-width="1.5"/>
  <line x1="579" y1="60" x2="591" y2="60" stroke="#1d2a3a" stroke-width="1.5"/>
  <line x1="579" y1="410" x2="591" y2="410" stroke="#1d2a3a" stroke-width="1.5"/>
  <text x="610" y="240" font-family="system-ui" font-size="12" font-weight="700" fill="#1d2a3a" transform="rotate(90 610 240)">1500 mm minimum</text>

  <!-- legend -->
  <g transform="translate(40 432)" font-family="system-ui" font-size="11" fill="#1d2a3a">
    <rect width="14" height="10" rx="2" fill="#c47b2c"/>
    <text x="20" y="10">Grab bar</text>
    <rect x="100" width="14" height="10" rx="2" fill="${TILE_COLORS.teal}" opacity="0.5"/>
    <text x="120" y="10">Turning circle</text>
    <rect x="240" width="14" height="10" rx="2" fill="${TILE_COLORS.amber}" opacity="0.4"/>
    <text x="260" y="10">Transfer zone</text>
  </g>
</svg>`;

// 3. Dementia bathroom — visual checklist scene
export const dementiaSceneSvg = `
<svg viewBox="0 0 800 460" xmlns="http://www.w3.org/2000/svg" role="img"
     aria-label="Dementia-friendly bathroom scene showing contrasting toilet seat, lit night path, uncluttered floor, soft even lighting and an open door for caregiver visibility">
  <defs>
    <linearGradient id="dbg" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#eef3f8"/><stop offset="1" stop-color="#f3ede0"/>
    </linearGradient>
    <radialGradient id="lamp" cx="0.5" cy="0.5">
      <stop offset="0" stop-color="#fff5d6" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#fff5d6" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="460" fill="url(#dbg)"/>

  <!-- back wall -->
  <rect x="60" y="40" width="680" height="320" fill="#fff" stroke="#c9d4df" stroke-width="2"/>
  <!-- tile lines -->
  <g stroke="#dbe6f1" stroke-width="1">
    <line x1="60" y1="120" x2="740" y2="120"/>
    <line x1="60" y1="200" x2="740" y2="200"/>
    <line x1="60" y1="280" x2="740" y2="280"/>
    <line x1="200" y1="40" x2="200" y2="360"/>
    <line x1="340" y1="40" x2="340" y2="360"/>
    <line x1="480" y1="40" x2="480" y2="360"/>
    <line x1="620" y1="40" x2="620" y2="360"/>
  </g>
  <!-- floor -->
  <rect x="60" y="360" width="680" height="60" fill="#e7dcc4"/>

  <!-- ceiling lamp + soft glow (even lighting, no glare) -->
  <rect x="370" y="40" width="60" height="12" rx="3" fill="${TILE_COLORS.amber}"/>
  <ellipse cx="400" cy="52" rx="180" ry="60" fill="url(#lamp)"/>
  <text x="400" y="36" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="${TILE_COLORS.amberDark}">SOFT EVEN LIGHT — no glare</text>

  <!-- WC with contrasting seat -->
  <g transform="translate(110 230)">
    <rect width="110" height="120" rx="10" fill="#fff" stroke="#1f476a" stroke-width="2.5"/>
    <!-- contrasting (dark) seat -->
    <ellipse cx="55" cy="40" rx="42" ry="20" fill="${TILE_COLORS.primaryDark}"/>
    <ellipse cx="55" cy="40" rx="32" ry="13" fill="${TILE_COLORS.soft}"/>
    <!-- cistern -->
    <rect x="15" y="-30" width="80" height="40" rx="6" fill="#fff" stroke="#1f476a" stroke-width="2"/>
    <!-- contrasting flush button -->
    <circle cx="55" cy="-10" r="6" fill="${TILE_COLORS.amber}"/>
  </g>
  <text x="165" y="395" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="#1f476a">Contrasting seat &amp; flush</text>

  <!-- Open door + caregiver visibility -->
  <g transform="translate(280 100)">
    <rect width="100" height="240" fill="${TILE_COLORS.soft}" stroke="#1f476a" stroke-width="2"/>
    <rect x="10" y="20" width="80" height="200" fill="#3a6e9b" opacity="0.85"/>
    <circle cx="80" cy="125" r="3" fill="${TILE_COLORS.amber}"/>
    <!-- arc -->
    <path d="M0 240 a90 90 0 0 1 90 -90" stroke="${TILE_COLORS.amber}" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
  </g>
  <text x="330" y="395" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="#1f476a">Open / visible door</text>

  <!-- Uncluttered floor zone -->
  <rect x="420" y="270" width="180" height="90" fill="${TILE_COLORS.teal}" opacity="0.15" stroke="${TILE_COLORS.teal}" stroke-dasharray="5 4" stroke-width="2"/>
  <text x="510" y="320" text-anchor="middle" font-family="system-ui" font-size="13" font-weight="700" fill="${TILE_COLORS.tealDark}">Uncluttered path</text>
  <text x="510" y="338" text-anchor="middle" font-family="system-ui" font-size="11" fill="${TILE_COLORS.tealDark}">No loose mats, no cords</text>

  <!-- night light, low level -->
  <g transform="translate(620 330)">
    <rect width="22" height="30" rx="3" fill="#fff" stroke="#7a8a9a" stroke-width="1.5"/>
    <circle cx="11" cy="15" r="6" fill="#fff5d6"/>
    <circle cx="11" cy="15" r="14" fill="#fff5d6" opacity="0.4"/>
  </g>
  <text x="675" y="395" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="#1f476a">Low-level night light</text>

  <!-- Mirror without reflection issues -->
  <rect x="500" y="80" width="80" height="100" rx="4" fill="${TILE_COLORS.soft}" stroke="#1f476a" stroke-width="2"/>
  <line x1="510" y1="100" x2="565" y2="100" stroke="#fff" stroke-width="2"/>
  <line x1="510" y1="120" x2="555" y2="120" stroke="#fff" stroke-width="2"/>
  <text x="540" y="200" text-anchor="middle" font-family="system-ui" font-size="10" fill="#1f476a" font-weight="600">Cover or remove at night</text>

  <!-- Grab bar in contrasting colour -->
  <rect x="640" y="220" width="80" height="11" rx="5" fill="${TILE_COLORS.amber}"/>
  <text x="680" y="255" text-anchor="middle" font-family="system-ui" font-size="10" fill="#7a4c14" font-weight="600">High-contrast grab bar</text>

  <!-- caption strip -->
  <rect x="60" y="430" width="680" height="0" stroke="none"/>
  <text x="60" y="445" font-family="system-ui" font-size="11" fill="#4a5a6e" font-style="italic">Dementia-friendly choices: high contrast, even soft light, clear sight lines, no loose items.</text>
</svg>`;

// 4. Stroke / disability living quarters room plan
export const strokeRoomPlanSvg = `
<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img"
     aria-label="Plan view of a stroke recovery bedroom showing wheelchair turning circle, bed transfer zone, reachable light switch and socket heights, clear path to bathroom door">
  <defs>
    <linearGradient id="srbg" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#f3ede0"/><stop offset="1" stop-color="#e7dcc4"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#srbg)"/>

  <!-- room outline -->
  <rect x="80" y="60" width="640" height="380" fill="#fff" stroke="#1f476a" stroke-width="3"/>

  <!-- grid -->
  <g stroke="#eef3f8" stroke-width="1">
    <line x1="80" y1="140" x2="720" y2="140"/>
    <line x1="80" y1="220" x2="720" y2="220"/>
    <line x1="80" y1="300" x2="720" y2="300"/>
    <line x1="80" y1="380" x2="720" y2="380"/>
    <line x1="180" y1="60" x2="180" y2="440"/>
    <line x1="280" y1="60" x2="280" y2="440"/>
    <line x1="380" y1="60" x2="380" y2="440"/>
    <line x1="480" y1="60" x2="480" y2="440"/>
    <line x1="580" y1="60" x2="580" y2="440"/>
    <line x1="680" y1="60" x2="680" y2="440"/>
  </g>

  <!-- bed (single, 900 wide x 1900 long, headboard against top wall) -->
  <rect x="120" y="80" width="180" height="240" rx="6" fill="#dbe6f1" stroke="#1f476a" stroke-width="2.5"/>
  <rect x="120" y="80" width="180" height="40" fill="#1f476a"/>
  <rect x="135" y="100" width="35" height="20" rx="4" fill="#fff"/>
  <rect x="250" y="100" width="35" height="20" rx="4" fill="#fff"/>
  <!-- pillow line -->
  <line x1="135" y1="130" x2="285" y2="130" stroke="#fff" stroke-width="1.5"/>
  <text x="210" y="225" text-anchor="middle" font-family="system-ui" font-size="14" font-weight="700" fill="#1f476a">BED</text>
  <text x="210" y="245" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1f476a">900 × 1900</text>

  <!-- transfer zone next to bed -->
  <rect x="310" y="80" width="120" height="240" fill="${TILE_COLORS.amber}" opacity="0.18" stroke="${TILE_COLORS.amber}" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="370" y="190" text-anchor="middle" font-family="system-ui" font-size="13" font-weight="700" fill="${TILE_COLORS.amberDark}">Transfer</text>
  <text x="370" y="210" text-anchor="middle" font-family="system-ui" font-size="13" font-weight="700" fill="${TILE_COLORS.amberDark}">zone</text>
  <text x="370" y="232" text-anchor="middle" font-family="system-ui" font-size="11" fill="${TILE_COLORS.amberDark}">≥ 900 mm wide</text>

  <!-- turning circle in centre of room -->
  <circle cx="500" cy="240" r="110" fill="${TILE_COLORS.teal}" opacity="0.18" stroke="${TILE_COLORS.teal}" stroke-width="2.5" stroke-dasharray="6 5"/>
  <text x="500" y="244" text-anchor="middle" font-family="system-ui" font-size="14" font-weight="700" fill="${TILE_COLORS.tealDark}">Ø 1500 mm</text>
  <text x="500" y="262" text-anchor="middle" font-family="system-ui" font-size="11" fill="${TILE_COLORS.tealDark}">wheelchair turning</text>

  <!-- bathroom door (right wall) -->
  <line x1="720" y1="200" x2="720" y2="305" stroke="#fff" stroke-width="6"/>
  <path d="M720 305 a85 85 0 0 1 -85 -85" stroke="${TILE_COLORS.amber}" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
  <rect x="720" y="303" width="6" height="50" fill="#3a6e9b"/>
  <text x="745" y="260" font-family="system-ui" font-size="11" font-weight="600" fill="#1f476a" transform="rotate(90 745 260)">Bathroom door 850 mm</text>

  <!-- corridor path -->
  <path d="M310 380 Q500 380 680 280" stroke="${TILE_COLORS.amber}" stroke-width="3" fill="none" stroke-dasharray="8 5"/>
  <text x="500" y="402" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="600" fill="${TILE_COLORS.amberDark}">Clear path: bed → bathroom (≥ 900 mm)</text>

  <!-- light switch (height 1100, on entry wall) -->
  <g transform="translate(140 360)">
    <rect width="22" height="22" rx="3" fill="${TILE_COLORS.primaryDark}"/>
    <rect x="5" y="8" width="12" height="6" rx="1" fill="#fff"/>
    <text x="11" y="38" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="700" fill="#1f476a">Switch</text>
    <text x="11" y="50" text-anchor="middle" font-family="system-ui" font-size="9" fill="#1f476a">450–1200 mm</text>
  </g>

  <!-- low socket -->
  <g transform="translate(620 400)">
    <rect width="22" height="14" rx="3" fill="${TILE_COLORS.primaryDark}"/>
    <circle cx="7" cy="7" r="1.6" fill="#fff"/>
    <circle cx="15" cy="7" r="1.6" fill="#fff"/>
    <text x="11" y="32" text-anchor="middle" font-family="system-ui" font-size="9" fill="#1f476a">Socket</text>
    <text x="11" y="44" text-anchor="middle" font-family="system-ui" font-size="9" fill="#1f476a">≥ 450 mm</text>
  </g>

  <!-- entrance door (left wall) -->
  <line x1="80" y1="340" x2="80" y2="420" stroke="#fff" stroke-width="6"/>
  <path d="M80 340 a70 70 0 0 1 70 70" stroke="${TILE_COLORS.amber}" stroke-width="2" fill="none" stroke-dasharray="4 3"/>
  <text x="55" y="385" font-family="system-ui" font-size="11" font-weight="600" fill="#1f476a" transform="rotate(-90 55 385)">Bedroom door</text>

  <!-- dimensions -->
  <line x1="80" y1="40" x2="720" y2="40" stroke="#1d2a3a" stroke-width="1.5"/>
  <line x1="80" y1="34" x2="80" y2="46" stroke="#1d2a3a" stroke-width="1.5"/>
  <line x1="720" y1="34" x2="720" y2="46" stroke="#1d2a3a" stroke-width="1.5"/>
  <text x="400" y="32" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="700" fill="#1d2a3a">Bedroom (illustrative)</text>

  <!-- legend -->
  <g transform="translate(80 465)" font-family="system-ui" font-size="11" fill="#1d2a3a">
    <rect width="14" height="10" rx="2" fill="${TILE_COLORS.amber}" opacity="0.4"/>
    <text x="20" y="10">Transfer zone</text>
    <rect x="130" width="14" height="10" rx="2" fill="${TILE_COLORS.teal}" opacity="0.4"/>
    <text x="150" y="10">Turning circle</text>
    <line x1="280" y1="5" x2="310" y2="5" stroke="${TILE_COLORS.amber}" stroke-width="3" stroke-dasharray="6 4"/>
    <text x="315" y="10">Clear path</text>
  </g>
</svg>`;

// 5. WC types / aids comparison cards
export const wcTypesSvg = `
<svg viewBox="0 0 880 380" xmlns="http://www.w3.org/2000/svg" role="img"
     aria-label="Visual comparison of stroke-care toilet aids: raised WC seat, grab bar at WC, commode or shower chair, handheld bidet spray and an emergency call button">
  <defs>
    <linearGradient id="wcbg" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#eef3f8"/><stop offset="1" stop-color="#f3ede0"/>
    </linearGradient>
  </defs>
  <rect width="880" height="380" fill="url(#wcbg)"/>

  <!-- card template helper repeated 5 times -->
  <!-- Card 1: Raised WC seat -->
  <g transform="translate(20 40)">
    <rect width="160" height="280" rx="14" fill="#fff" stroke="#c9d4df" stroke-width="1.5"/>
    <rect width="160" height="40" rx="14" fill="${TILE_COLORS.primary}"/>
    <text x="80" y="26" text-anchor="middle" font-family="system-ui" font-size="13" font-weight="700" fill="#fff">RAISED WC SEAT</text>
    <!-- icon -->
    <g transform="translate(30 70)">
      <rect width="100" height="110" rx="10" fill="${TILE_COLORS.soft}" stroke="#1f476a" stroke-width="2"/>
      <ellipse cx="50" cy="65" rx="36" ry="18" fill="#fff" stroke="#1f476a" stroke-width="2"/>
      <ellipse cx="50" cy="50" rx="36" ry="14" fill="${TILE_COLORS.amber}"/>
      <rect x="14" y="6" width="72" height="22" rx="4" fill="#fff" stroke="#1f476a" stroke-width="1.5"/>
    </g>
    <text x="80" y="208" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="#1f476a">+ 5 to 12 cm</text>
    <text x="80" y="226" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">Less knee bend.</text>
    <text x="80" y="242" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">Easier sit / stand.</text>
    <text x="80" y="262" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">Clamps to existing</text>
    <text x="80" y="276" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">WC bowl.</text>
  </g>

  <!-- Card 2: Grab bar at WC -->
  <g transform="translate(190 40)">
    <rect width="160" height="280" rx="14" fill="#fff" stroke="#c9d4df" stroke-width="1.5"/>
    <rect width="160" height="40" rx="14" fill="${TILE_COLORS.teal}"/>
    <text x="80" y="26" text-anchor="middle" font-family="system-ui" font-size="13" font-weight="700" fill="#fff">GRAB BAR</text>
    <g transform="translate(20 70)">
      <rect width="120" height="110" rx="6" fill="${TILE_COLORS.soft}"/>
      <!-- L bar -->
      <rect x="10" y="40" width="100" height="11" rx="5" fill="${TILE_COLORS.primary}"/>
      <rect x="99" y="40" width="11" height="60" rx="5" fill="${TILE_COLORS.primary}"/>
      <!-- WC silhouette -->
      <rect x="20" y="60" width="38" height="40" rx="6" fill="#fff" stroke="#1f476a" stroke-width="1.5"/>
      <ellipse cx="39" cy="80" rx="14" ry="7" fill="${TILE_COLORS.soft}"/>
    </g>
    <text x="80" y="208" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="#1f476a">L-shape, ø 32–50 mm</text>
    <text x="80" y="226" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">Rated for body</text>
    <text x="80" y="242" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">weight (1.3 kN).</text>
    <text x="80" y="262" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">Fixed into structural</text>
    <text x="80" y="276" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">wall, not tile only.</text>
  </g>

  <!-- Card 3: Commode / shower chair -->
  <g transform="translate(360 40)">
    <rect width="160" height="280" rx="14" fill="#fff" stroke="#c9d4df" stroke-width="1.5"/>
    <rect width="160" height="40" rx="14" fill="${TILE_COLORS.amber}"/>
    <text x="80" y="26" text-anchor="middle" font-family="system-ui" font-size="13" font-weight="700" fill="#fff">COMMODE / CHAIR</text>
    <g transform="translate(35 65)">
      <!-- backrest -->
      <rect x="20" y="0" width="50" height="40" rx="4" fill="${TILE_COLORS.primary}"/>
      <!-- seat -->
      <rect x="0" y="40" width="90" height="14" fill="${TILE_COLORS.primary}"/>
      <!-- hole -->
      <ellipse cx="45" cy="46" rx="20" ry="6" fill="${TILE_COLORS.soft}"/>
      <!-- armrests -->
      <rect x="-4" y="20" width="6" height="34" rx="3" fill="${TILE_COLORS.primaryDark}"/>
      <rect x="88" y="20" width="6" height="34" rx="3" fill="${TILE_COLORS.primaryDark}"/>
      <!-- legs -->
      <rect x="2" y="54" width="6" height="50" fill="${TILE_COLORS.primaryDark}"/>
      <rect x="82" y="54" width="6" height="50" fill="${TILE_COLORS.primaryDark}"/>
      <!-- wheels -->
      <circle cx="5" cy="106" r="6" fill="none" stroke="#1d2a3a" stroke-width="2"/>
      <circle cx="85" cy="106" r="6" fill="none" stroke="#1d2a3a" stroke-width="2"/>
    </g>
    <text x="80" y="208" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="#1f476a">Bedside or shower use</text>
    <text x="80" y="226" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">Mobile during the</text>
    <text x="80" y="242" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">first weeks after</text>
    <text x="80" y="262" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">a stroke or surgery.</text>
  </g>

  <!-- Card 4: Bidet / hand-held spray -->
  <g transform="translate(530 40)">
    <rect width="160" height="280" rx="14" fill="#fff" stroke="#c9d4df" stroke-width="1.5"/>
    <rect width="160" height="40" rx="14" fill="${TILE_COLORS.tealDark}"/>
    <text x="80" y="26" text-anchor="middle" font-family="system-ui" font-size="13" font-weight="700" fill="#fff">BIDET SPRAY</text>
    <g transform="translate(35 70)">
      <!-- hose -->
      <path d="M0 80 Q10 30 50 30 Q70 30 80 50" stroke="${TILE_COLORS.primaryDark}" stroke-width="4" fill="none"/>
      <!-- nozzle -->
      <rect x="76" y="40" width="14" height="30" rx="4" fill="${TILE_COLORS.primary}"/>
      <rect x="80" y="68" width="6" height="14" fill="${TILE_COLORS.primaryDark}"/>
      <!-- droplets -->
      <circle cx="62" cy="90" r="3" fill="${TILE_COLORS.teal}"/>
      <circle cx="68" cy="100" r="2.5" fill="${TILE_COLORS.teal}"/>
      <circle cx="74" cy="108" r="2" fill="${TILE_COLORS.teal}"/>
      <!-- WC seat -->
      <rect x="0" y="80" width="90" height="14" fill="${TILE_COLORS.soft}" stroke="#1f476a" stroke-width="1.5"/>
    </g>
    <text x="80" y="208" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="#1f476a">Hand-held, low effort</text>
    <text x="80" y="226" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">Useful for limited</text>
    <text x="80" y="242" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">reach or one-hand</text>
    <text x="80" y="262" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">use after a stroke.</text>
  </g>

  <!-- Card 5: Emergency call button -->
  <g transform="translate(700 40)">
    <rect width="160" height="280" rx="14" fill="#fff" stroke="#c9d4df" stroke-width="1.5"/>
    <rect width="160" height="40" rx="14" fill="${TILE_COLORS.amberDark}"/>
    <text x="80" y="26" text-anchor="middle" font-family="system-ui" font-size="13" font-weight="700" fill="#fff">CALL BUTTON</text>
    <g transform="translate(80 130)">
      <circle r="46" fill="none" stroke="${TILE_COLORS.amber}" stroke-width="2" opacity="0.55"/>
      <circle r="58" fill="none" stroke="${TILE_COLORS.amber}" stroke-width="1.5" opacity="0.25"/>
      <circle r="34" fill="#fff" stroke="${TILE_COLORS.amber}" stroke-width="4"/>
      <circle r="22" fill="${TILE_COLORS.amber}"/>
      <text y="6" text-anchor="middle" font-family="system-ui" font-size="14" font-weight="700" fill="#fff">SOS</text>
    </g>
    <text x="80" y="208" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="#1f476a">At WC and bedside</text>
    <text x="80" y="226" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">Reach from the floor</text>
    <text x="80" y="242" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">in case of a fall.</text>
    <text x="80" y="262" text-anchor="middle" font-family="system-ui" font-size="11" fill="#1d2a3a">Alerts caregiver phone.</text>
  </g>

  <text x="440" y="365" text-anchor="middle" font-family="system-ui" font-size="11" fill="#4a5a6e" font-style="italic">Choose by user's transfer ability, reach and the home's wall structure — not by price alone.</text>
</svg>`;

// Legacy aliases used by existing pages
export const rampSvg = rampDiagramSvg;
export const serviceTileSvg = (palette = "blue") =>
  serviceIllustration(palette === "amber" ? "home-accessibility" : "bathroom-safety");
