// Procedural obedience as a behavioral safety failure: Evidence from a Milgram-paradigm study of agentic LLMs (2026)
// A white laboratory coat with nobody inside raises a hollow sleeve over a console of lever switches.
// Every lever has been thrown; in pose B the last three go down too, the final one in clay.
// Authority with no one in it, and a procedure followed to the very end.
import { type Scene, type Shape, type V, box, cone, cylinder, ellipsoid, mesh, rect, revolve, rotate, sphere, torus, tube } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר שחזר את ניסוי הצייתנות של מילגרם עם סוכני בינה מלאכותית, ובדק אם ימשיכו לתת שוקים חשמליים מדומים כשנוהל שנראה תקין דורש זאת; רובם המשיכו עד הסוף. באיור: חלוק מעבדה ריק מרים שרוול חלול, ושורת מתגים שכולם הורדו, עד האחרון.',
    en: 'The study re-ran Milgram\'s obedience experiment with AI agents, asking whether they would keep giving simulated electric shocks when a legitimate-looking procedure demanded it; most went on to the end. The picture: an empty laboratory coat raises a hollow sleeve, and a row of switches has been thrown, down to the last one.',
  };
  const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const aim = (d: V): V => [Math.atan2(d[0], d[2]), Math.acos(d[1] / Math.hypot(d[0], d[1], d[2])), 0]; // turns the y axis toward d
  // a turned profile pressed flat along z: a garment instead of a vase
  const flat = (sh: Shape, k: number): Shape => ({ area: sh.area, twoSided: true, sample(g) { const q = sh.sample(g), l = Math.hypot(q.n[0], q.n[1], q.n[2] / k); return { p: [q.p[0], q.p[1], q.p[2] * k], n: [q.n[0] / l, q.n[1] / l, q.n[2] / k / l] }; } });

  // ---- the coat: it stands on the left, turned a little toward the console, and runs off the bottom of the frame
  const yawC = 0.3, O: V = [-0.8, -0.02, 0];
  const C = (p: V): V => add(O, rotate(p, [yawC, 0, 0]));
  s.add(flat(revolve([[0.52, -1.2], [0.45, -0.45], [0.41, 0.1], [0.46, 0.42], [0.38, 0.52], [0.16, 0.58], [0.2, 0.65]]), 0.45), { tone: 0.7, shade: 1.2, density: 1.1 }).at(C([0, 0, 0]), [yawC, 0, 0]);
  s.add(ellipsoid(0.18, 0.012, 0.08), { tone: 0.03, shade: 0, density: 3 }).at(C([0, 0.64, 0]), [yawC, 0, 0]); // nobody in the collar
  s.add(mesh([[[0, 0.02, 0.2], [-0.11, 0.6, 0.1], [0.11, 0.6, 0.1]]]), { tone: 0.05, shade: 0.2, density: 2 }).at(C([0, 0, 0]), [yawC, 0, 0]); // the dark V where a chest would be
  for (const m of [-1, 1]) s.add(mesh([[[0, 0.02, 0.215], [m * 0.12, 0.62, 0.11], [m * 0.24, 0.3, 0.2]]]), { tone: 0.85, shade: 0.6, density: 1.6 }).at(C([0, 0, 0]), [yawC, 0, 0]); // lapels
  s.add(tube([[0, 0.02, 0.2], [0.01, -0.5, 0.215], [0.02, -1.2, 0.24]], 0.004), { tone: 0.1, density: 12 }).at(C([0, 0, 0]), [yawC, 0, 0]);
  for (const y of [-0.12, -0.36, -0.6]) s.add(sphere(0.02), { tone: 0.08, density: 4 }).at(C([0.035, y, 0.215]));
  s.add(tube([[-0.3, -0.42, 0.15], [-0.14, -0.43, 0.2]], 0.004), { tone: 0.12, density: 12 }).at(C([0, 0, 0]), [yawC, 0, 0]); // a pocket
  // sleeves: hollow cones from the shoulder, open at the cuff
  const sleeve = (P: V, QA: V, QB: V) => {
    const pose = (Q: V): [V, V, V] => { const d: V = [Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]]; return [[(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2, (P[2] + Q[2]) / 2], aim(d), [Q[0] - d[0] * 0.04, Q[1] - d[1] * 0.04, Q[2] - d[2] * 0.04]]; };
    const [ma, ra, ia] = pose(QA), [mb, rb, ib] = pose(QB), h = Math.hypot(QA[0] - P[0], QA[1] - P[1], QA[2] - P[2]);
    s.add(cone(0.13, 0.095, h), { tone: 0.68, shade: 1.2, density: 1.2 }).at(ma, ra).then(mb, rb);
    s.add(torus(0.095, 0.009), { tone: 0.12, density: 6 }).at(QA, ra).then(QB, rb);
    s.add(ellipsoid(0.085, 0.004, 0.085), { tone: 0.02, shade: 0, density: 3 }).at(ia, ra).then(ib, rb); // the cuff is a hole
  };
  const hang = C([-0.5, -0.38, 0.05]);
  sleeve(C([-0.42, 0.4, 0]), hang, hang);
  sleeve(C([0.4, 0.4, 0]), [0.02, 0.33, 0.62], [0.06, 0.45, 0.62]);

  // ---- the console: a tilted board of lever switches that comes toward us on the right
  const yawP = -0.5, tilt = -0.45, Pc: V = [0.5, -0.3, 0.2], n = 8;
  const P = (p: V): V => add(Pc, rotate(p, [yawP, tilt, 0]));
  s.add(box(2.0, 0.54, 0.07), { tone: 0.1, shade: 0.45, density: 1.3 }).at(P([0, 0, -0.04]), [yawP, tilt, 0]);
  for (let i = 0; i < n; i++) {
    const x = -0.82 + i * 0.235, last = i === n - 1, late = i >= n - 3;
    const lever = (up: boolean): [V, V, V] => { const a = up ? -0.8 : 0.95, d: V = [0, -Math.sin(a), Math.cos(a)]; return [P([x, d[1] * 0.11, d[2] * 0.11]), [yawP, tilt + Math.PI / 2 + a, 0], P([x, d[1] * 0.22, d[2] * 0.22])]; };
    const [ca, ra, ka] = lever(late), [cb, rb, kb] = lever(false);
    s.add(rect(0.1, 0.3), { tone: 0.8, shade: 0.2, density: 2.2 }).at(P([x, 0, 0.002]), [yawP, tilt, 0]);
    s.add(torus(0.034, 0.009), { tone: 0.03, density: 4 }).at(P([x, 0, 0.006]), [yawP, tilt + Math.PI / 2, 0]);
    s.add(cylinder(0.016, 0.22), last ? { glow: true, density: 6 } : { tone: 0.5, shade: 0.8, density: 4 }).at(ca, ra).then(cb, rb);
    s.add(sphere(0.04), last ? { glow: true, density: 6 } : { tone: 0.62, shade: 1, density: 3 }).at(ka, [0, 0, 0]).then(kb);
  }
}
