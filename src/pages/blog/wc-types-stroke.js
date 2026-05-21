import { blogShell } from "./blog-shell.js";
import { wcTypesSvg } from "../../components/illustrations.js";
import { refs } from "../../data/pages.js";

export default function wcStrokeBlog(post) {
  const content = `
    <p class="lede">A stroke often leaves one side of the body weaker than the other. Standing up from a low seat, balancing on a wet floor and reaching to clean after toileting all become harder. The water closet (WC) and the toilet aids around it are the single biggest comfort/dignity intervention in the bathroom. This article walks through the WC types we encounter in Singapore homes and the functional devices that pair with each one. Where we cite BCA dimensions we treat them as design references, not medical prescriptions; the user's clinician remains the medical decision-maker.</p>

    <figure class="diagram">
      ${wcTypesSvg}
      <figcaption>Common WC aids for stroke patients: raised seat, L-shaped grab bar (ø 32–50 mm, rated to body weight), commode / shower chair, hand-held bidet spray, and an emergency call button at WC and bedside.</figcaption>
    </figure>

    <h2>WC types you will see in Singapore homes</h2>
    <h3>1. Standard floor-mounted WC</h3>
    <p>The default in most HDB and condo bathrooms. Seat height typically 380–420 mm above floor. For a stroke user this is often <em>too low</em>, because the deeper they sit, the more effort it takes to stand. The fix is either a raised toilet seat clipped on top, or replacing the WC with a higher-bowl model.</p>

    <h3>2. High-bowl / comfort-height WC</h3>
    <p>A floor-mounted WC with a bowl height around 430–480 mm. The seated transfer is closer to a standing position; standing back up takes less effort. We often specify this for stroke and arthritis users.</p>

    <h3>3. Wall-hung WC</h3>
    <p>The bowl is bolted to a concealed steel frame inside the wall. Seat height is adjustable during installation, which is helpful for matching the user's preferred transfer height. The cleared floor underneath also helps with cleaning and with a side-approach wheelchair transfer.</p>

    <h3>4. Squat pan (still found in older units)</h3>
    <p>Not workable for stroke or wheelchair users. Where present, we replace it with a floor-mounted or wall-hung WC as part of the modification.</p>

    <h3>5. Bidet-integrated WC (washlet)</h3>
    <p>A WC with a warm-water cleansing nozzle and sometimes a warm-air dryer. For a stroke user who cannot reach with their affected hand, an integrated bidet replaces the reach-and-wipe motion with a remote-button or side-button control.</p>

    <h3>6. Portable commode chairs</h3>
    <p>A free-standing commode used beside the bed, useful in early recovery when the bathroom is too far or transfer is too risky. Models include:</p>
    <ul>
      <li><strong>3-in-1 aluminium commode</strong> — used as a bedside commode, a raised toilet seat over a WC, or a shower-chair frame with the bucket removed.</li>
      <li><strong>Foldable commode</strong> — light frame, stored flat between uses.</li>
      <li><strong>Stationary commode</strong> — heavier, sturdier, for users who lean on the armrests.</li>
      <li><strong>Stainless steel commode on castors</strong> — wheels over the WC; doubles as a shower chair in a roll-in shower.</li>
    </ul>

    <h2>Raised toilet seats and over-toilet aids</h2>
    <ul>
      <li><strong>Clip-on raised toilet seat</strong> — adds 50, 100 or 150 mm to the existing WC height. Quick to install, easy to remove. Best used with a model that has fixings that lock to the bowl rather than rely on rubber pads.</li>
      <li><strong>Raised seat with armrests</strong> — provides hand support during the sit-down and stand-up moments, helpful where wall grab bars alone are not enough.</li>
      <li><strong>Anti-slip loo support rail</strong> — a free-standing frame around the WC with both armrests, used where the walls cannot accept grab bar fixings.</li>
      <li><strong>Toilet frame combined with commode bucket</strong> — supports overnight or post-discharge use without changing the WC.</li>
    </ul>

    <h2>Grab bars and pull bars around the WC</h2>
    <ul>
      <li><strong>Horizontal grab bar</strong> on the wall beside the WC, set to the user's seated hand-resting height. BCA references around 850 mm above floor; we confirm at the survey.</li>
      <li><strong>Flip-up grab bar</strong> on the open transfer side, with a vertical pull handle. Flips up when not in use so the wheelchair can park.</li>
      <li><strong>Angle grab bar (L-bar)</strong> — combines a horizontal segment for sitting support with a vertical segment for pulling up to standing.</li>
      <li><strong>Foldable support bar with leg</strong> — for installations where the wall behind cannot take the loading on its own.</li>
    </ul>
    <p>Bar diameter is typically 32–45 mm with a clear 40 mm space from the wall (60 mm for rough wall surfaces). The BCA Code specifies that grab bars must resist a force of at least 1.3 kN — this is why the wall behind the bar must either be solid or be backed with timber noggin / steel plate at the fixing points.</p>

    <h2>Cleansing aids</h2>
    <ul>
      <li><strong>Hand-held bidet spray</strong> on a flexible hose, clipped beside the WC. Easy single-hand operation with the user's stronger hand.</li>
      <li><strong>Integrated washlet</strong> on the WC itself, controlled by a wall remote or a side panel.</li>
      <li><strong>Rapid-absorb mats and disposable commode bags</strong> for accidents and for night-time use beside the bed.</li>
    </ul>

    <h2>Transfer aids</h2>
    <ul>
      <li><strong>Slide board</strong> for caregiver-assisted lateral transfer from wheelchair to WC, where space and grab bars allow.</li>
      <li><strong>Transfer belt</strong> worn by the user, with caregiver handhold — supports a standing-and-pivot transfer.</li>
      <li><strong>Mobile shower commode</strong> — the user sits once at the bed and is rolled to the WC or shower, transferred once on return.</li>
      <li><strong>Powered hoist</strong> with a toileting sling, for users who cannot weight-bear at all. Requires sufficient overhead structure or a free-standing gantry.</li>
    </ul>

    <h2>Emergency call point and caregiver visibility</h2>
    <ul>
      <li>An SOS pull cord or wall button within reach from the WC <em>and</em> from the floor.</li>
      <li>A door that opens outward or slides, so a fallen user can be reached.</li>
      <li>A discreet bathroom-door sensor that alerts the caregiver after a set time — useful where the user may not press the SOS themselves.</li>
    </ul>

    <h2>How we choose the combination</h2>
    <p>The right combination depends on three things — the user's transfer pattern (independent, supervised, fully assisted), the side affected by the stroke, and the structure of the bathroom (wall material, plumbing, space). On the survey we test the planned transfer with the user before fixing any bar, because the geometry has to be right on the first install. Heights are <strong>set to the user</strong>, not to a universal default.</p>

    <h2>Related services</h2>
    <ul>
      <li><a href="/services/bathroom-safety/">Elderly bathroom safety modification</a></li>
      <li><a href="/services/mobility-aids/">Mobility aids and transfer equipment</a></li>
      <li><a href="/services/caregiver-home-planning/">Caregiver-friendly home planning</a></li>
      <li><a href="/blog/stroke-disability-living-quarters-design/">Stroke and disability living-quarters design</a></li>
    </ul>

    <div class="refs">
      <h3>References</h3>
      <ol>
        <li><a href="${refs.bca.href}" rel="noopener" target="_blank">${refs.bca.text}</a> — Chapter 4 (Handrails and Grab Bars: 32–45 mm diameter, 1.3 kN loading, 40/60 mm wall clearance), Chapter 5 (WC compartments, components and wheelchair transfer), Appendix C (Grab Bar Height, Water Closet Centre Lines, Toilet Seat Heights).</li>
        <li><a href="${refs.aic.href}" rel="noopener" target="_blank">${refs.aic.text}</a> — community care and rehabilitation support context.</li>
        <li><a href="${refs.lifesg.href}" rel="noopener" target="_blank">${refs.lifesg.text}</a> — Singapore care services overview.</li>
      </ol>
    </div>
  `;
  return blogShell(post, content);
}
