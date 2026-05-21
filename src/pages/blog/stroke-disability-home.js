import { blogShell } from "./blog-shell.js";
import { strokeRoomPlanSvg } from "../../components/illustrations.js";
import { refs } from "../../data/pages.js";

export default function strokeHomeBlog(post) {
  const content = `
    <p class="lede">After a stroke or with a long-term disability, the home becomes both the rehabilitation space and the everyday living space. Doors that opened fine before are suddenly too narrow; carpets become trip hazards; switches that used to be reached standing now have to be reached from a wheelchair. This guide is a contractor's view of how living quarters should be redesigned to support a stroke or disabled user, in coordination with the user's clinical team. We do not promise medical outcomes; we focus on access, transfer, caregiver workflow and safety.</p>

    <figure class="diagram">
      ${strokeRoomPlanSvg}
      <figcaption>Plan view of a stroke-recovery bedroom: clear bed transfer zone (≥ 900 mm), Ø 1500 mm wheelchair turning circle, switches at 450–1200 mm reach, 850 mm clear bathroom door, and a clear path from bed to bathroom.</figcaption>
    </figure>

    <h2>Start with the routes</h2>
    <p>Map the daily routes inside the home before changing any fixture:</p>
    <ul>
      <li>Bedroom to bathroom.</li>
      <li>Bedroom to living area to dining table.</li>
      <li>Main door to lift / car / outdoor route.</li>
      <li>Kitchen access for a self-feeding user.</li>
    </ul>
    <p>Each route is walked (or rolled) with the user and the caregiver. We measure clear widths at the narrowest point, note every threshold, and identify the door swings that conflict with a wheelchair or walker.</p>

    <h2>Turning and clear floor space</h2>
    <p>A standard manual wheelchair needs about 1500 mm of clear floor space to turn 180°. An electric wheelchair needs 1500–2000 mm; a motorised scooter needs 2200–2500 mm. We confirm the actual aid in use, then we plan the bedroom and bathroom around those numbers. Where the room is too small for a 180° turn, we plan the layout for a 90° approach and a 90° exit — the user enters and leaves on the same side of the bed or chair.</p>

    <h2>Doors and door swings</h2>
    <ul>
      <li><strong>Clear door opening 850 mm or wider</strong> as a starting target. Below 800 mm, a wheelchair will scrape; below 750 mm it will not pass.</li>
      <li><strong>Sliding or barn doors</strong> on bathrooms and bedrooms where a swinging door eats into the clear floor space the user needs.</li>
      <li><strong>Lever handles, both sides.</strong> A user with one strong arm cannot turn a round knob.</li>
      <li><strong>Removable swing-clear hinges</strong> let an existing door open the extra 30–40 mm that often makes the difference at a 750 mm doorway.</li>
    </ul>

    <h2>Bed transfer</h2>
    <p>This is the single most common transfer in a stroke or disability home. We plan for:</p>
    <ul>
      <li>The bed at <strong>wheelchair seat height</strong>, so the user slides across rather than steps down.</li>
      <li><strong>Clear floor space</strong> of at least 1200 × 1500 mm on the stronger-side of the bed for the wheelchair to pull alongside.</li>
      <li>A <strong>bed grab pole</strong> or a bed rail with a transfer handle, fixed to the bed frame, used to support the standing-or-pivoting moment of the transfer.</li>
      <li>A <strong>ceiling track hoist</strong> where the user cannot weight-bear at all. The track runs from over the bed to over the wheelchair park or the bathroom doorway.</li>
      <li>A <strong>slide board</strong> kept by the bed for caregiver-assisted lateral transfers.</li>
    </ul>

    <h2>Bedroom and living-area layout</h2>
    <ul>
      <li><strong>Single-level floors.</strong> Remove small ridges between rooms; recess door tracks; level off carpet-to-tile transitions.</li>
      <li><strong>No loose mats or rugs.</strong> They catch wheelchair casters and walking-aid tips.</li>
      <li><strong>Furniture spacing.</strong> A clear 900 mm aisle between sofa and coffee table; a clear 1200 mm aisle through to the bedroom.</li>
      <li><strong>Bedside table at wheelchair height</strong> with reachable items only — water, phone, call button, light switch.</li>
    </ul>

    <h2>Reachable controls and switches</h2>
    <p>From the seated wheelchair position, a user can typically reach 400–1200 mm above floor for forward reach. We work to those limits:</p>
    <ul>
      <li><strong>Light switches</strong> at around 900–1000 mm above the floor, near the door on the user's stronger side.</li>
      <li><strong>Socket outlets</strong> at 450–1200 mm above floor — never at floor level where the user cannot reach to plug in.</li>
      <li><strong>Air-con and TV remotes</strong> in a fixed reachable spot; lanyard or magnetic mount so they do not slide out of reach.</li>
      <li><strong>Curtain controls</strong> — wand or motorised, not cords that have to be pulled in a hand-over-hand motion.</li>
    </ul>

    <h2>Flooring, lighting and contrast</h2>
    <ul>
      <li><strong>Slip-resistant floors</strong> across the wet areas and at the main door where damp shoes come in.</li>
      <li><strong>Even lighting</strong> with no dark corners; warm 3000 K tones in living areas, brighter neutral in the bathroom and kitchen.</li>
      <li><strong>Contrast at transitions</strong> — a darker strip at the edge of a step or a level change is more useful than a colour-matched threshold, especially for a user with hemianopia or low vision after stroke.</li>
    </ul>

    <h2>Bathroom and toilet for a stroke user</h2>
    <ul>
      <li>Grab bars positioned for the user's <strong>stronger side</strong>. Hemiparesis means a left-side grab bar and a right-side grab bar are not interchangeable.</li>
      <li>A <strong>shower seat with an arm rest on the stronger side</strong>, so the user can push to stand.</li>
      <li>A <strong>handheld shower</strong> with a long hose, controllable one-handed.</li>
      <li>A <strong>bidet spray or warm-water cleansing</strong> beside the WC for users who cannot easily reach to clean.</li>
      <li>An <strong>emergency call point</strong> reachable from the floor.</li>
    </ul>

    <h2>Caregiver workflow</h2>
    <p>A home designed for a disabled user is also a workplace for the caregiver. We check:</p>
    <ul>
      <li>The caregiver has room to stand on the user's transfer side.</li>
      <li>Equipment (commode chair, wheelchair, walker, hoist sling) has a defined storage place that is not in the way of the route.</li>
      <li>Linens, gloves and basic medical supplies are stored at caregiver-reach height, not user-reach height where they might be disturbed.</li>
      <li>The caregiver can see and hear the user from at least one work spot — kitchen or living room — through a sightline, a baby monitor or a discreet camera that the user has consented to.</li>
    </ul>

    <h2>Coordination with the care team</h2>
    <p>Where the user is being discharged from hospital, or is under a community rehabilitation team, the modifications should match what the therapists are training. The user's occupational therapist often has specific recommendations on grab bar placement, transfer technique and assistive devices. We sequence the work so the home is ready by the discharge date.</p>

    <h2>Related services</h2>
    <ul>
      <li><a href="/services/home-accessibility/">Home accessibility modification</a></li>
      <li><a href="/services/mobility-aids/">Mobility aids</a></li>
      <li><a href="/services/caregiver-home-planning/">Caregiver-friendly home planning</a></li>
      <li><a href="/blog/wc-types-and-aids-for-stroke-patients/">Types of WCs and toilet aids for stroke patients</a></li>
    </ul>

    <div class="refs">
      <h3>References</h3>
      <ol>
        <li><a href="${refs.bca.href}" rel="noopener" target="_blank">${refs.bca.text}</a> — Chapter 4 (Doors, Manoeuvring Space), Chapter 5 (Sanitary Provision, Wheelchair Transfer), Chapter 7 (Residential Development, Switches and Socket Outlets), Appendix B (Older Persons).</li>
        <li><a href="${refs.lifesg.href}" rel="noopener" target="_blank">${refs.lifesg.text}</a> — context for home, centre and stay-in care options in Singapore.</li>
        <li><a href="${refs.aic.href}" rel="noopener" target="_blank">${refs.aic.text}</a> — community care services and rehabilitation support at home.</li>
      </ol>
    </div>
  `;
  return blogShell(post, content);
}
