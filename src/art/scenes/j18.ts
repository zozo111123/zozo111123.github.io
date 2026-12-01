// A novel intervention for treating adults with ADHD using peripheral visual stimulation (2023)
// The paradox of these glasses: small marks are added at the very edge of the lenses, and what was
// scattered in the middle of the view gathers into one point.
import { type Scene, type V, torus, tube, dust, sphere, box, bezier } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בחן משקפיים שעל שולי העדשות שלהם מוטבעים גירויים חזותיים מותאמים אישית, כטיפול במבוגרים עם הפרעת קשב, ומצא שיפור במדדים של קשב ותפקודים ניהוליים. באיור: משקפיים עם סימנים קטנים בשולי העדשות, ומאחוריהם נקודות מפוזרות שמתכנסות לנקודה אחת.',
    en: 'The study tested eyeglasses with personalised visual stimuli embedded at the edges of the lenses as an intervention for adults with ADHD, and found improvement in measures of attention and executive function. The picture: glasses with small marks at the rims of the lenses, and behind them scattered dots that gather into one point.',
  };
  const YAW = -0.3, F: V = [YAW, Math.PI / 2, 0], R = 0.5, GAP = 0.6, c = Math.cos(YAW), sn = Math.sin(YAW);
  const P = (x: number, y: number, z = 0): V => [x * c + z * sn - 0.05, y - 0.05, -x * sn + z * c + 0.45];
  for (const side of [-1, 1]) {
    // rim and a faint lens
    s.add(torus(R, 0.035), { tone: 0.1, shade: 1, density: 3 }).at(P(side * GAP, 0), F);
    s.add(torus(R * 0.5, R * 0.46), { tone: 0.85, shade: 0.2, density: 0.05 }).at(P(side * GAP, 0), F, 1);
    // the stimuli: short strokes just inside the rim; they creep round the edge in pose B
    for (let k = 0; k < 7; k++) {
      const a = 0.5 + k * 0.9 + side, r0 = R * 0.78, r1 = R * 0.92;
      s.add(tube([[r0 * Math.cos(a), r0 * Math.sin(a), 0], [r1 * Math.cos(a), r1 * Math.sin(a), 0]], 0.012), { tone: 0.3, density: 7 }).at(P(side * GAP, 0), [YAW, 0, 0]).then(P(side * GAP, 0), [YAW, 0, side * 0.45]);
    }
    // temple arm going back, with its bend
    s.add(tube(bezier([0, 0, 0], [0, 0.02, -0.7], [0, 0.02, -1.2], [0, -0.22, -1.45]), 0.025), { tone: 0.2, density: 3 }).at(P(side * (GAP + R), 0.1), [YAW, 0, 0]);
    s.add(box(0.1, 0.07, 0.05), { tone: 0.1, density: 4 }).at(P(side * (GAP + R - 0.02), 0.1), [YAW, 0, 0]);
  }
  s.add(tube(bezier([-(GAP - R), 0.08, 0], [-0.05, 0.22, 0], [0.05, 0.22, 0], [GAP - R, 0.08, 0]), 0.03), { tone: 0.1, density: 4 }).at(P(0, 0), [YAW, 0, 0]);
  // attention: forty loose puffs scattered all over in pose A; in pose B each one tightens into a small dot and
  // they settle in two orderly rings round one point seen through the right lens, which stays clear in the middle
  const focus = P(GAP, 0, -0.5);
  for (let k = 0; k < 40; k++) {
    const inner = k < 14, a = (inner ? k / 14 : (k - 14) / 26) * Math.PI * 2 + (inner ? 0 : 0.12), r = inner ? 0.17 : 0.3;
    const from: V = [(s.rand() - 0.5) * 2.7, (s.rand() - 0.5) * 1.5, -0.3 - s.rand() * 0.9];
    s.add(dust(0.13, 0.11, 0.08), { tone: inner ? 0.2 : 0.4, density: 2 }).at(from, [0, 0, s.rand() * 3]).then(P(GAP + r * Math.cos(a), r * Math.sin(a), -0.5), [0, 0, 0], 0.1);
  }
  s.add(sphere(0.06), { glow: true, density: 60 }).at(focus, [0, 0, 0], 0.4).then(focus, [0, 0, 0], 1);
}
