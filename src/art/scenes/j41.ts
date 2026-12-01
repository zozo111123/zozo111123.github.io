// The Feasibility of Large Language Models in Verbal Comprehension Assessment: Mixed Methods Feasibility Study (2025)
// Verbal knowledge as a tall stack of books, and a made-to-measure tool for it: a tailor's soft tape instead of
// the standard rigid one. In pose B the tape unrolls down the stack and its clay end lands exactly on the floor.
import { type Scene, type V, box, rect, sheet, tube, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אם מודל שפה יכול לחבר לכל נבדק מבחן הבנה מילולית אישי, ומצא התאמה טובה בין תוצאותיו לבין המבחן התקני המקובל. באיור: ערימת ספרים נמדדת בסרט מידה רך של חייטים, שנפרש לאורכה ומגיע בדיוק עד הרצפה.',
    en: 'The study tested whether a language model can compose a personal verbal comprehension test for each person, and found good agreement between its scores and the accepted standard test. The picture: a stack of books measured with a tailor\'s soft tape, which unrolls down its side and reaches exactly to the floor.',
  };
  const floor = -0.82, cx = -0.3, D = 0.62;
  // The stack: nine books. Dots are see-through, so each book is drawn only by the faces the viewer can see:
  // the spine in front (with two pale bands), the block of pages at the left end, and the edges of its covers.
  let y = floor;
  const hs = [0.2, 0.13, 0.24, 0.16, 0.11, 0.22, 0.15, 0.19, 0.12], tones = [0.1, 0.5, 0.25, 0.62, 0.14, 0.4, 0.08, 0.55, 0.2];
  let topAt: (p: V) => V = (p) => p, topYaw = 0;
  hs.forEach((h, i) => {
    const last = i === hs.length - 1, w = last ? 1.42 : 0.98 + 0.16 * s.rand(), x = last ? cx + 0.2 : cx + (s.rand() - 0.5) * 0.08, yaw = last ? 0.3 : 0.3 + (s.rand() - 0.5) * 0.16, c: V = [x, y + h / 2, 0], rot: V = [yaw, 0, 0];
    const at = (p: V): V => { const q = rotate(p, rot); return [c[0] + q[0], c[1] + q[1], c[2] + q[2]]; };
    s.add(rect(w, h), { tone: tones[i], shade: 0.3, density: 5 }).at(at([0, 0, D / 2]), rot); // spine
    for (const bx of [-0.36, 0.36]) s.add(rect(0.035, h * 0.92), { tone: 0.9, shade: 0.1, density: 9 }).at(at([bx * w, 0, D / 2 + 0.004]), rot);
    s.add(rect(D - 0.03, h * 0.78), { tone: 0.84, shade: 0.2, density: 0.7, rough: 0.003 }).at(at([-w / 2 + 0.02, 0, 0]), [yaw + Math.PI / 2, 0, 0]); // pages
    for (const e of [-0.2, 0.05, 0.25]) s.add(tube([[-w / 2 + 0.02, e * h, -D / 2 + 0.03], [-w / 2 + 0.02, e * h, D / 2 - 0.02]], 0.002), { tone: 0.5, density: 3 }).at(c, rot);
    for (const e of [-0.5, 0.5]) s.add(tube([[w / 2, e * h, D / 2], [-w / 2, e * h, D / 2], [-w / 2, e * h, -D / 2]], 0.006), { tone: 0.05, density: 5 }).at(c, rot); // cover edges
    if (last) { s.add(sheet(w, D), { tone: tones[i], shade: 0.5, density: 1.5 }).at(at([0, h / 2, 0]), rot); topAt = at; topYaw = yaw; }
    y += h;
  });
  const top = y;

  // the tape hangs from the jutting end of the top book, down the front. It is made of short links; each has a
  // place on the straight run (pose B) and, lower down, in the roll (pose A)
  const n = 44, d = (top - 0.01 - floor) / n, hook = topAt([0.56, 0, D / 2 + 0.012]), xt = hook[0], front = hook[2], hangs = 18, R0 = 0.17;
  let th = Math.PI;
  for (let i = 0; i < n; i++) {
    const b: V = [xt, top - 0.01 - (i + 0.5) * d, front];
    let a = b, roll = 0;
    if (i >= hangs) {
      const r = R0 - 0.0125 * (th - Math.PI), yc = top - 0.01 - hangs * d;
      a = [xt + (R0 + r * Math.cos(th)) * Math.cos(topYaw), yc + r * Math.sin(th), front - (R0 + r * Math.cos(th)) * Math.sin(topYaw)]; roll = th - Math.PI; th += d / r;
    }
    const last = i === n - 1;
    s.add(box(0.11, d * 1.05, 0.008), last ? { glow: true, density: 12 } : { tone: i % 2 ? 0.72 : 0.06, shade: 0.3, density: 7 }).at(a, [topYaw, 0, roll]).then(b, [topYaw, 0, 0]);
  }
  // the floor line the tape is measured against
  s.add(sheet(3.6, 1.1), { tone: 0.6, shade: 0.4, density: 0.12, rough: 0.008 }).at([0, floor - 0.006, 0.1]);
}
