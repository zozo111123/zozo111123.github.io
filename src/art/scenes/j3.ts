// Trehalose in Machado-Joseph Disease: Safety, Tolerability, and Efficacy (2020)
// Trehalose is a sugar, and the disease is one of unsteadiness. A swaying tower of sugar cubes is asked
// a simple question: can something this ordinary help it stand?
import { type Scene, type V, box, revolve, tube, sheet, bezier } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'המאמר בוחן את הבטיחות, הסבילות והיעילות של טרהלוז, סוכר טבעי, כטיפול במחלת מצ׳אדו ג׳וזף, מחלה שפוגעת ביציבות ובתיאום התנועה. באיור: מגדל מתנדנד של קוביות סוכר, שמתיישר ונעמד יציב יותר.',
    en: 'The paper examines the safety, tolerability and efficacy of trehalose, a natural sugar, as a treatment for Machado-Joseph disease, which impairs balance and coordination. The picture: a swaying tower of sugar cubes that straightens and stands more steadily.',
  };
  const S = 0.24, N = 7, X = -0.25, Y0 = -0.78;
  // the tower: in pose A every cube is pushed a little further out of line and turned; in pose B it is nearly true
  for (let k = 0; k < N; k++) {
    const sway = 0.03 * k * Math.sin(k * 1.3 + 0.5) + 0.006 * k * k, turn = 0.5 * Math.sin(k * 2.1), lean = 0.03 * k;
    const a: V = [X + sway, Y0 + (k + 0.5) * S - 0.004 * k * k, 0.2 + 0.03 * Math.sin(k * 1.7) * k], b: V = [X + 0.012 * Math.sin(k * 2), Y0 + (k + 0.5) * S, 0.2];
    const mat = k === 3 ? { glow: true, density: 2.2, rough: 0.008 } : { tone: 0.62 + 0.05 * (k % 3), shade: 1.2, density: 2.4, rough: 0.008 };
    s.add(box(S, S * 0.96, S), mat).at(a, [0.45 + turn, 0, -lean]).then(b, [0.45 + 0.08 * Math.sin(k * 3), 0, 0]);
    s.add(box(S * 1.01, 0.004, S * 1.01), { tone: 0.2, density: 3 }).at([a[0], a[1] - S * 0.48, a[2]], [0.45 + turn, 0, -lean]).then([b[0], b[1] - S * 0.48, b[2]], [0.45 + 0.08 * Math.sin(k * 3), 0, 0]);
  }
  // a few cubes that are not in the tower, and the teaspoon they came with
  for (const [x, z, yaw] of [[0.55, 0.55, 0.2], [0.82, 0.4, 0.9], [0.66, 0.5, 0.5]] as V[]) s.add(box(S, S * 0.96, S), { tone: 0.7, shade: 1.2, density: 2, rough: 0.008 }).at([x, Y0 + (yaw === 0.5 ? 1.5 : 0.5) * S, z], [yaw, 0, 0]);
  s.add(revolve([[0, 0], [0.1, 0.012], [0.15, 0.045]]), { tone: 0.3, shade: 1, density: 4 }).at([1.2, Y0 + 0.01, 0.75], [0, 0, 0.08]);
  s.add(tube(bezier([1.08, Y0 + 0.03, 0.72], [0.8, Y0 + 0.06, 0.7], [0.6, Y0 + 0.02, 0.9], [0.38, Y0 + 0.02, 0.98]), 0.016), { tone: 0.3, density: 6 }).at([0, 0, 0]);
  // table edge
  s.add(sheet(3.8, 1.9), { tone: 0.72, rough: 0.01, density: 0.13 }).at([0, Y0 - 0.005, 0.15]);
  s.add(box(3.8, 0.03, 0.02), { tone: 0.3, density: 2 }).at([0, Y0 - 0.02, 1.1]);
}
