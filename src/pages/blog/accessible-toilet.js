import { blogShell } from "./blog-shell.js";
import { toiletLayoutSvg } from "../../components/illustrations.js";
import { refs } from "../../data/pages.js";

export default function accessibleToiletBlog(post) {
  const content = `
    <p class="lede">An accessible toilet is more than a grab bar bolted next to a standard WC. It is a layout with enough clear floor space for a wheelchair to approach and transfer, fixtures at heights that suit the user, controls within reach from a seated position, and an emergency call point in case something goes wrong. This guide is a contractor's view of accessible toilet design for disabled and senior users, with reference to the <a href="${refs.bca.href}" rel="noopener" target="_blank">${refs.bca.text}</a>, Chapter 5.</p>

    <figure class="diagram">
      ${toiletLayoutSvg}
      <figcaption>Plan view of an accessible toilet: 1500 × 1750 mm minimum cubicle, 1500 mm wheelchair turning circle, side and rear grab bars at the WC, basin support bar, door swinging outward.</figcaption>
    </figure>

    <h2>The non-negotiables</h2>
    <ul>
      <li><strong>Clear floor space.</strong> An accessible water-closet compartment in the BCA Code has clear internal dimensions of at least 1500 mm by 1750 mm. That space lets a wheelchair user roll in, square up to the WC and transfer.</li>
      <li><strong>Door and approach.</strong> The door swings outward or slides, so a user who falls behind it can still be reached. A clear floor approach of 1500 × 1500 mm outside the door.</li>
      <li><strong>Grab bars at the WC.</strong> A horizontal bar on the wall beside the WC and a flip-up bar on the open side. Grab bar height is set so the user's hand drops naturally onto it from a seated position.</li>
      <li><strong>Wash basin reachable from the WC.</strong> A wall-hung basin with clearance below for knees, so a wheelchair user can roll up to it. Lever or sensor taps, not knobs.</li>
      <li><strong>Emergency call bell.</strong> A pull cord or button at 400–600 mm above floor — reachable from the floor if the user has fallen.</li>
      <li><strong>Anti-slip floor.</strong> Documented slip resistance, falls graded to the floor drain rather than the door.</li>
    </ul>

    <h2>WC height, grab bar height and the user</h2>
    <p>The Code references WC seat heights in the 380–480 mm range depending on user group, and grab bar heights around the WC at 850 mm above floor for the horizontal bar, with vertical bars rising 900–1100 mm. In practice we set the WC seat height to the user's preferred standing-to-sitting transfer height, then we set the horizontal grab bar so the user's hand naturally rests on it with the elbow slightly bent. For a typical Singaporean adult that is around 800–850 mm above the floor — but it is always confirmed at the survey.</p>

    <h2>Layout patterns we use</h2>
    <h3>Wheelchair-accessible WC compartment</h3>
    <ul>
      <li>1500 × 1750 mm internal clear space, WC against one side wall.</li>
      <li>Horizontal grab bar fixed to the wall beside the WC.</li>
      <li>Flip-up grab bar on the open (transfer) side, locked in the down position when in use.</li>
      <li>Vertical pull handle on the door, both sides.</li>
      <li>Toilet roll dispenser reachable without releasing the grab bar.</li>
      <li>Water spray (bidet spray) clipped beside the WC.</li>
      <li>Coat hooks at two heights — typically 1100 mm and 1500 mm.</li>
    </ul>

    <h3>Wash basin for a person with disability</h3>
    <ul>
      <li>Wall-hung basin, with the rim around 800 mm above floor.</li>
      <li>Clear knee space underneath — no cabinetry that blocks a wheelchair from rolling up.</li>
      <li>Lever or sensor tap; mirror tilted slightly forward for a seated viewing angle.</li>
      <li>Optional anti-slip basin support bar fixed to the front of the basin, useful for ambulant elderly users who lean while washing.</li>
    </ul>

    <h2>Wheelchair transfer approaches</h2>
    <p>The BCA Code illustrates three transfer approaches to the WC — <em>diagonal</em>, <em>side / parallel</em> and <em>frontal</em>. Which one suits the user depends on their dominant side, whether they self-transfer or are assisted, and how their wheelchair brakes line up with the WC.</p>
    <ul>
      <li><strong>Side approach:</strong> wheelchair parks beside the WC, user slides across. Needs clear space on at least one side of the WC.</li>
      <li><strong>Diagonal:</strong> wheelchair parks at 45°, user pushes up and pivots. Useful where space is tight.</li>
      <li><strong>Frontal:</strong> wheelchair faces the WC, user stands and turns. Suits standing-capable users.</li>
    </ul>
    <p>We confirm the planned approach with the user and the caregiver before fixing the grab bars, because the bar geometry depends on which side the user transfers from.</p>

    <h2>Lighting, contrast and door hardware</h2>
    <ul>
      <li><strong>Lighting</strong> bright and even — avoid spotlights that create dark shadows around the WC.</li>
      <li><strong>Colour contrast</strong> between the wall and the grab bar, between the floor and the WC, and between the door and the door handle, helps users with low vision locate fixtures.</li>
      <li><strong>Door hardware</strong> — lever handles, not knobs. Locks that can be released from the outside in an emergency.</li>
    </ul>

    <h2>Adapting these ideas to a private home</h2>
    <p>The BCA Code applies to the built environment, not directly to a single private home. For a private flat the goal is the same — safe transfer, clear floor space, reachable controls — but the layout has to fit the existing plumbing and the structure of the unit. In a typical HDB bathroom we usually focus on:</p>
    <ul>
      <li>A flip-up grab bar on the open side of the WC.</li>
      <li>A horizontal grab bar on the wall beside the WC.</li>
      <li>A raised toilet seat or a higher-bowl WC if the user struggles to stand.</li>
      <li>An anti-slip floor finish in the wet zone.</li>
      <li>A handheld shower beside the WC for cleansing.</li>
      <li>An SOS button reachable from the WC.</li>
    </ul>

    <h2>Related services</h2>
    <ul>
      <li><a href="/services/bathroom-safety/">Elderly bathroom safety modification</a></li>
      <li><a href="/services/caregiver-home-planning/">Caregiver-friendly home planning</a></li>
      <li><a href="/services/smart-safety-devices/">Smart safety devices (SOS, sensors)</a></li>
    </ul>

    <div class="refs">
      <h3>References</h3>
      <ol>
        <li><a href="${refs.bca.href}" rel="noopener" target="_blank">${refs.bca.text}</a> — Chapter 5 (Sanitary Provision), in particular 5.2 Accessible Individual Washrooms, 5.3 Accessible Water Closet Compartments, 5.6 Components in the Accessible Washroom, 5.9 Wheelchair Transfer; Appendix C grab bar height reference.</li>
        <li><a href="${refs.lifesg.href}" rel="noopener" target="_blank">${refs.lifesg.text}</a> — context for senior care services in Singapore.</li>
      </ol>
    </div>
  `;
  return blogShell(post, content);
}
