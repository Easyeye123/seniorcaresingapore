import { blogShell } from "./blog-shell.js";
import { rampDiagramSvg } from "../../components/illustrations.js";
import { refs } from "../../data/pages.js";

export default function rampBlog(post) {
  const content = `
    <p class="lede">A wheelchair ramp at the wrong slope is not a ramp — it is a fall risk. The right ramp for a senior or a disabled user is shallow enough to be pushed without strain, wide enough for the wheelchair, edged for safety, and broken up by level landings on long runs. This guide is a contractor's view of how we size and build ramps for Singapore homes and small entrances, with reference to the <a href="${refs.bca.href}" rel="noopener" target="_blank">${refs.bca.text}</a>.</p>

    <figure class="diagram">
      ${rampDiagramSvg}
      <figcaption>Rise, run and slope angle on a wheelchair ramp. A 1 : 12 gradient gives a 4.8° angle and needs a 1200 mm run for every 100 mm of rise.</figcaption>
    </figure>

    <h2>The rise/run idea in one sentence</h2>
    <p>Ramp slope is the ratio of the height you have to climb (rise) to the horizontal length of the ramp (run). A 1 : 12 ramp gains 1 unit of height for every 12 units of length — for a 100 mm step that is 1.2 m of ramp, which most wheelchair users can self-propel with effort. Steeper than that, and the user needs help; gentler than that, and the ramp feels effortless. The <em>Ramp Rise / Run</em> reference chart that many home-equipment suppliers publish shows the same idea visually, with slopes around 4.8° corresponding to 1 : 12 and steeper angles only suitable for portable ramps or unoccupied scooters.</p>

    <h2>Singapore reference gradients (BCA Code 2019, Table 5)</h2>
    <p>For ramps in the built environment, BCA gives this gradient/length pairing as a reference. We use it as the upper bound, then choose a gentler gradient when the user, the wheelchair or the surface call for it.</p>
    <table class="spec-table">
      <thead><tr><th>Gradient of ramp</th><th>Maximum horizontal run between level landings</th></tr></thead>
      <tbody>
        <tr><td>1 : 12</td><td>6 m</td></tr>
        <tr><td>1 : 14</td><td>9 m</td></tr>
        <tr><td>1 : 15</td><td>11 m</td></tr>
        <tr><td>1 : 20</td><td>15 m</td></tr>
        <tr><td>1 : 25 or gentler</td><td>18 m (no intermediate landing required)</td></tr>
      </tbody>
    </table>
    <p class="article-meta">Source: BCA Code on Accessibility 2019, Chapter 4, Table 5. Intermediate gradients can be interpolated. The Code recommends no more than four horizontal runs, i.e. three intermediate landings.</p>

    <h2>Width, landings and edge protection</h2>
    <ul>
      <li><strong>Width:</strong> minimum clear ramp width 1200 mm in the public Code. For a private entrance ramp we still aim for 900 mm clear at the narrowest point, which suits standard manual wheelchairs.</li>
      <li><strong>Landings:</strong> 1500 mm or more of level platform at the top, at the bottom, and wherever the ramp turns direction.</li>
      <li><strong>Edge protection:</strong> a kerb or upstand at the side of any ramp that is not against a wall, to keep wheels from running off.</li>
      <li><strong>Handrails:</strong> tubular section 32–50 mm diameter, 40–60 mm clear of the wall, slip-resistant and continuous along the run. A second lower handrail is helpful for shorter users or children.</li>
      <li><strong>Cross-fall:</strong> the ramp should not slope sideways more than 1 : 40, otherwise the wheelchair tracks off-line.</li>
    </ul>

    <h2>Surfaces and drainage</h2>
    <p>Ramp surfaces must be slip-resistant in both dry and wet conditions. The BCA Code references slip resistance grading in Appendix F — in practice we specify a finish with a documented wet pendulum value, lay drainage so water sheds off the side rather than running down the ramp, and avoid open-jointed pavers which can catch a wheelchair caster or the tip of a walking aid.</p>

    <h2>Practical contractor process</h2>
    <ol>
      <li><strong>Measure the rise honestly.</strong> The vertical distance from finished floor outside to finished floor inside, including the threshold lip.</li>
      <li><strong>Choose a gradient.</strong> Default to 1 : 12 only if the user is independent and capable; 1 : 15 or 1 : 20 is kinder, especially with a caregiver pushing.</li>
      <li><strong>Convert to length.</strong> Run = rise × gradient denominator. For a 200 mm rise at 1 : 15, the run is 3.0 m.</li>
      <li><strong>Add landings.</strong> 1500 mm at top and bottom, plus an intermediate landing if the run exceeds the figure in the table.</li>
      <li><strong>Check the door.</strong> The bottom landing must clear the door swing; the top landing must allow a wheelchair to stop, square up and reach the handle without rolling backwards.</li>
      <li><strong>Choose a finish.</strong> A slip-resistant tile, a textured concrete topping or a rubberised ramp surface — matched to the surrounding floor for visual continuity.</li>
    </ol>

    <h2>When a permanent ramp is not feasible</h2>
    <p>HDB common areas, short driveways and small entrances sometimes cannot accommodate a 1 : 12 permanent ramp. In those cases we look at:</p>
    <ul>
      <li>A <strong>portable threshold ramp</strong> for one-step entries, sized to the actual rise.</li>
      <li>A <strong>foldable channel ramp</strong> kept by the door for kerb hops with caregiver assistance.</li>
      <li>A <strong>platform lift</strong> where the rise is too great for any reasonable ramp length.</li>
    </ul>

    <h2>Where this advice fits</h2>
    <p>The figures above are a planning reference, not a universal rule for every private home. Final ramp design has to be checked against the actual site, the applicable local accessibility rules and the user's ability. For HDB common-property ramps and any public-facing work, the BCA Code is the controlling reference and approvals must be obtained where required.</p>

    <h2>Related services</h2>
    <ul>
      <li><a href="/services/home-accessibility/">Home accessibility modification</a></li>
      <li><a href="/services/mobility-aids/">Mobility aids</a></li>
      <li><a href="/services/caregiver-home-planning/">Caregiver-friendly home planning</a></li>
    </ul>

    <div class="refs">
      <h3>References</h3>
      <ol>
        <li><a href="${refs.bca.href}" rel="noopener" target="_blank">${refs.bca.text}</a> — Chapter 4 (Ramps, Handrails and Grab Bars), Table 5 (Gradient and Length of Ramps), Appendix F (Slip Resistance of Floor Finishes), Appendix B (Design Guidelines for Older Persons).</li>
        <li>Ramp Rise/Run reference chart, MobilityBasics.ca — visual cross-reference of slope angles.</li>
        <li><a href="${refs.lifesg.href}" rel="noopener" target="_blank">${refs.lifesg.text}</a> — context for senior care services in Singapore.</li>
      </ol>
    </div>
  `;
  return blogShell(post, content);
}
