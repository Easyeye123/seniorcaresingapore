import { blogShell } from "./blog-shell.js";
import { dementiaSceneSvg } from "../../components/illustrations.js";
import { refs } from "../../data/pages.js";

export default function dementiaBathroomBlog(post) {
  const content = `
    <p class="lede">Dementia changes how a person sees, navigates and interprets a familiar room. A bathroom that worked yesterday can look unfamiliar today; a dark floor tile can read as a hole; a mirror reflection can be mistaken for a stranger. Bathroom design for a person with dementia is less about clinical fixtures and more about <strong>clarity, calm and visibility</strong>. We are not a medical provider, so this article focuses on the home-modification side; clinical care decisions stay with the user's doctor and care team.</p>

    <p>Singapore caregivers can find practical home-safety guidance for dementia in the <a href="${refs.singhealthDementia.href}" rel="noopener" target="_blank">${refs.singhealthDementia.text}</a>, which we reference below.</p>

    <figure class="diagram">
      ${dementiaSceneSvg}
      <figcaption>Dementia-friendly bathroom choices at a glance: high-contrast seat and grab bar, soft even lighting, low-level night light, open / visible door, mirror covered or removed, and an uncluttered floor path.</figcaption>
    </figure>

    <h2>Wayfinding: the route from bedroom to bathroom</h2>
    <p>Many incidents happen on the way to the bathroom at night, not in the bathroom itself. A few practical changes help:</p>
    <ul>
      <li><strong>A clear, uncluttered path</strong> — no rugs to trip on, no furniture jutting into the route, no laundry stacked on the floor.</li>
      <li><strong>Motion-activated night lighting</strong> at floor level along the route. The SingHealth caregiver guide notes that persons with dementia may be fearful waking up to complete darkness; a low, warm night light reduces that fear without becoming a glare source.</li>
      <li><strong>A visible bathroom door</strong> — contrast the door colour with the wall, or add a clear pictogram sign at eye level rather than relying on words alone.</li>
      <li><strong>Leave the bathroom light on a low setting at night</strong>, so the door of the bathroom is visibly different from other doors on the corridor.</li>
    </ul>

    <h2>Glare, reflection and patterns</h2>
    <p>Shiny floors, polished granite, mirrored walls and busy patterned tiles can be hard for a person with dementia to interpret. We typically recommend:</p>
    <ul>
      <li><strong>Matte, non-reflective floor finishes</strong> with documented slip resistance.</li>
      <li><strong>Plain or very lightly textured wall tiles</strong> in calm tones — avoiding bold geometric patterns and high-contrast checkerboards on the floor, which can read as steps or pits.</li>
      <li><strong>Mirror controls.</strong> Some users tolerate a single bathroom mirror; others react to reflections as if seeing another person. A mirror with a privacy slide or a removable cover lets the caregiver adjust day by day.</li>
      <li><strong>Avoid glare from light fittings</strong> — diffused fittings rather than bare bulbs, no spotlights aimed directly at glossy surfaces.</li>
    </ul>

    <h2>Colour contrast that helps</h2>
    <p>While we tone patterns <em>down</em>, we turn <em>up</em> the contrast between things that need to be found:</p>
    <ul>
      <li>The toilet seat against the floor — a coloured seat on a pale floor is easier to locate.</li>
      <li>Grab bars against the wall — a coloured or stainless bar on a pale wall reads clearly.</li>
      <li>The bathroom door against the wall — and a clear door handle in a contrasting colour.</li>
      <li>The basin against the wall — and lever taps that contrast with the basin.</li>
    </ul>
    <p>Contrast is the practical version of "make the important things easy to see". We avoid colour cues that depend on subtle hue differences, because colour perception itself can shift with age and with some medications.</p>

    <h2>Layout: simple, predictable, calm</h2>
    <ul>
      <li><strong>Keep the layout the user already knows.</strong> Where possible, do not relocate the WC or basin in a dementia home — the muscle memory of where things are is part of the user's safety.</li>
      <li><strong>Reduce decision points.</strong> One soap, one towel, one toothbrush visible at a time. Excess items can confuse — and the SingHealth caregiver guide specifically warns against confusing items placed near each other, such as shaving cream next to toothpaste.</li>
      <li><strong>Safe storage.</strong> Lock away cleaning products, medication and razors. A simple cabinet latch is often enough.</li>
      <li><strong>Familiar cues</strong> — a favourite towel colour, a familiar soap, the same toothbrush location every day.</li>
    </ul>

    <h2>Seated showering and scald prevention</h2>
    <ul>
      <li><strong>Shower seat or stool</strong> so the user does not have to balance while washing. The SingHealth guide notes that a chair or stool in the shower can prevent loss of balance during washing of the lower body.</li>
      <li><strong>Thermostatic mixer or scald limiter</strong> on the water heater set to the lowest comfortable temperature, to prevent burns if the user turns the tap fully hot.</li>
      <li><strong>Handheld shower</strong> mounted at a height the user can reach while seated; a second mount higher up suits the caregiver.</li>
      <li><strong>Non-slip mats</strong> in the wet area; the SingHealth guide highlights anti-slip mats as a baseline.</li>
    </ul>

    <h2>Door, locks and caregiver visibility</h2>
    <ul>
      <li><strong>Door that opens outward</strong> or slides, so a fallen user is not blocking the door.</li>
      <li><strong>Lockable from outside</strong> — the caregiver can release a lock from the corridor side in an emergency.</li>
      <li><strong>The SingHealth caregiver guide recommends advising the person not to lock the bathroom door</strong> so they remain accessible in case of emergency.</li>
      <li><strong>Optional bathroom-door sensor</strong> that alerts the caregiver after a set time, useful when the user starts to wander or to lose track of time in the bathroom.</li>
    </ul>

    <h2>Emergency call and supervision balance</h2>
    <p>An emergency call point reachable from the floor, near the WC and the shower, is helpful where the user can still operate one. As dementia progresses, the user may not press a button when needed; in that case, the caregiver workflow shifts to time-based checks rather than relying on the user calling out. A bathroom-door sensor or a motion sensor that flags "no movement for 15 minutes" can support that workflow without taking away dignity.</p>

    <h2>What we do not promise</h2>
    <p>Good bathroom design supports safer use; it does not cure or prevent dementia, and it does not eliminate every risk. Our role is to make the room easier to use safely; the user's clinician, therapist and care team remain the source of medical decisions.</p>

    <h2>Related services</h2>
    <ul>
      <li><a href="/services/bathroom-safety/">Elderly bathroom safety modification</a></li>
      <li><a href="/services/smart-safety-devices/">Smart safety devices (sensors and cameras)</a></li>
      <li><a href="/services/caregiver-home-planning/">Caregiver-friendly home planning</a></li>
    </ul>

    <div class="refs">
      <h3>References</h3>
      <ol>
        <li><a href="${refs.singhealthDementia.href}" rel="noopener" target="_blank">${refs.singhealthDementia.text}</a> — guidance on making the home dementia-friendly, including bathroom anti-slip mats, seated showering, scald prevention, accessible door, night lighting.</li>
        <li><a href="${refs.bca.href}" rel="noopener" target="_blank">${refs.bca.text}</a> — slip resistance (Appendix F), grab bars and accessible washroom geometry (Chapters 4 and 5).</li>
        <li><a href="${refs.aic.href}" rel="noopener" target="_blank">${refs.aic.text}</a> — community-care context for older adults living with dementia at home.</li>
      </ol>
    </div>
  `;
  return blogShell(post, content);
}
