// "Who Are You to Tell Us?": A Rehabilitative Commune Promotes Separation and Independence Processes Among People With Disabilities (2021)
// A hanging mobile. Five different bodies keep one another in balance: each turns freely, none could
// hang there alone. The big ring that used to hold the whole thing from above is drifting away.
import { type Scene, type V, type Shape, tube, hang, sphere, box, cone, torus, icosahedron, ellipsoid } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר עוסק בקומונה שיקומית של אנשים עם מוגבלות, ובאופן שבו החיים המשותפים מקדמים היפרדות ועצמאות. באיור: מובייל שבו חמישה גופים שונים מאזנים זה את זה, והטבעת הגדולה שהחזיקה אותם מלמעלה מתרחקת.',
    en: 'The paper is about a rehabilitative commune of people with disabilities, and how living together promotes separation and independence. The picture: a mobile in which five different bodies balance one another, while the large ring that used to hold them from above drifts away.',
  };
  const ry = (p: V, t: number): V => [p[0] * Math.cos(t) + p[2] * Math.sin(t), p[1], -p[0] * Math.sin(t) + p[2] * Math.cos(t)];
  const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const wire = { tone: 0.08, density: 11 };
  // an arm is a shallow arch of wire that turns about its own middle; returns where its two ends are in A and B
  const arm = (pA: V, pB: V, l: number, r: number, tA: number, tB: number) => {
    const L: V = [-l, -0.07, 0], Rr: V = [r, -0.07, 0];
    s.add(tube(hang(L, Rr, -0.07, 24), 0.006), wire).at(pA, [tA, 0, 0]).then(pB, [tB, 0, 0]);
    return [[add(pA, ry(L, tA)), add(pB, ry(L, tB))], [add(pA, ry(Rr, tA)), add(pB, ry(Rr, tB))]] as [V, V][];
  };
  // something hanging on a thread of the given length under a point
  const dangle = (e: [V, V], len: number, shape: Shape | null, mat: object, rotA: V = [0, 0, 0], rotB: V = rotA) => {
    s.add(tube([[0, 0, 0], [0, -len, 0]], 0.003), wire).at(e[0]).then(e[1]);
    const a: V = [e[0][0], e[0][1] - len, e[0][2]], b: V = [e[1][0], e[1][1] - len, e[1][2]];
    if (shape) s.add(shape, mat).at(a, rotA).then(b, rotB);
    return [a, b] as [V, V];
  };
  const top: V = [0, 0.66, 0], ink = (tone: number) => ({ tone, shade: 1.1, density: 2 });
  const [mL, mR] = arm(top, top, 0.95, 0.8, 0.25, -0.2);
  const [aL, aR] = arm(...dangle(mL, 0.22, null, {}), 0.42, 0.5, -0.5, 0.35);
  const [bL, bR] = arm(...dangle(mR, 0.42, null, {}), 0.5, 0.36, 0.7, -0.1);
  dangle(aL, 0.5, sphere(0.19), ink(0.25));
  dangle(aR, 0.26, box(0.26, 0.26, 0.26), ink(0.45), [0.5, 0.2, 0.1], [1.4, 0.2, 0.1]);
  dangle(bL, 0.2, cone(0.2, 0.01, 0.34), ink(0.35));
  dangle(bR, 0.62, icosahedron(0.17), ink(0.55), [0.2, 0.3, 0], [1.3, 0.3, 0]);
  dangle([top, top], 1.0, ellipsoid(0.11, 0.2, 0.11), ink(0.15));
  // the top of the thread ends in a small free hook: nothing holds it now
  s.add(torus(0.035, 0.012), { glow: true, density: 14 }).at([0, 0.7, 0], [0, Math.PI / 2, 0]);
  s.add(torus(0.42, 0.03), { tone: 0.7, shade: 0.8, density: 1.2 }).at([0.12, 1.02, -0.2], [0.3, 1.2, 0]).then([0.95, 1.3, -0.6], [0.9, 0.9, 0.3]);
}
