// Do AI voices follow social nuances? The case of politeness and speech rate (2026)
// Two pendulums hang from one bar. The short one swings fast and wide; the long one, whose bob is a
// top hat, swings slowly. Nobody set the tempo: put on the formal hat and the swing slows by itself.
import { type Scene, type Shape, type Mat, type V, cylinder, sphere, torus, disc, tube, sheet } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'בני אדם מאטים את הדיבור כשהם מנומסים. המחקר בדק אם קולות של בינה מלאכותית עושים זאת גם בלי שהתבקשו, ומצא שכן. באיור: שתי מטוטלות על מוט אחד, הקצרה מתנדנדת מהר, והארוכה, שהמשקולת שלה היא כובע צילינדר, נעה לאט.',
    en: 'People slow their speech when they are being polite. The study asked whether AI voices do the same without being told to, and found that they do. The picture: two pendulums on one bar; the short one swings fast, and the long one, whose bob is a top hat, moves slowly.',
  };
  // the bar they hang from runs off both sides of the frame
  s.add(tube([[-1.9, 0.86, -0.3], [1.9, 0.9, 0.35]], 0.022), { tone: 0.12, shade: 0.9, density: 3 });
  const rod = (pivot: V, L: number, a: number, b: number) => {
    s.add(tube([[0, 0, 0], [0, -1, 0]], 0.004), { tone: 0.05, density: 14 }).at(pivot, [0, 0, a], L).then(pivot, [0, 0, b], L);
    return (d: number, t: number): V => [pivot[0] + d * Math.sin(t), pivot[1] - d * Math.cos(t), pivot[2]];
  };
  // casual: short, quick, wide
  const p1: V = [-0.72, 0.872, -0.1], a1 = -0.8, b1 = 0.8, at1 = rod(p1, 0.5, a1, b1);
  s.add(sphere(0.1), { tone: 0.25, shade: 1, density: 2.4 }).at(at1(0.6, a1)).then(at1(0.6, b1));
  for (const t of [-0.8, -0.4, 0, 0.4, 0.8]) s.add(sphere(0.1), { tone: 0.8, density: 0.3 }).at(at1(0.6, t)); // ghosts of the fast swing
  // polite and formal: long, slow, and wearing a top hat
  const p2: V = [0.5, 0.886, 0.12], a2 = -0.14, b2 = 0.05, L = 1.0, at2 = rod(p2, L, a2, b2);
  const hat = (shape: Shape, d: number, mat: Mat) => s.add(shape, mat).at(at2(d, a2), [0, 0, a2]).then(at2(d, b2), [0, 0, b2]);
  hat(cylinder(0.2, 0.36), L + 0.18, { tone: 0.08, shade: 1, density: 1.6 });
  hat(disc(0.34), L + 0.365, { tone: 0.14, shade: 0.8, density: 1.6 });
  hat(torus(0.34, 0.012), L + 0.365, { tone: 0.05, density: 5 });
  hat(cylinder(0.205, 0.07, false), L + 0.315, { glow: true, density: 5 });
  // the floor far below, to give the swing a room
  s.add(sheet(4, 0.6, (x) => 0.03 * Math.sin(x * 2.7)), { tone: 0.7, rough: 0.012, density: 0.35 }).at([0, -0.95, -0.6], [0, 0.4, 0]);
}
