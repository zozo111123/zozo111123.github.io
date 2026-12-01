// How much of a pluralist is ChatGPT? A comparative study of value pluralism in generative AI chatbots (2025)
// The study's own instrument is a magic wand: would you use it to make everyone hold your view?
// A shelf of different solids and one sphere under the wand. In pose B the wand dips, and the two solids
// nearest to it round off into copies of the sphere, each with its old shape still small inside.
import { type Scene, type Shape, type V, box, cone, cylinder, disc, icosahedron, mesh, sphere, torus } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר מדד עד כמה צ\'טבוטים מחזיקים בכמה נקודות מבט בו בזמן, ועד כמה הם מוכנים להשאיר את השוני בין אנשים במקומו; הראשון התגלה אצלם כחזק מהשני. באיור: שרביט קסמים מעל מדף של גופים שונים, ושניים מהם כבר מתעגלים לכדור זהה.',
    en: 'The study measured how far chatbots hold several viewpoints at once, and how willing they are to leave the differences between people in place; the first turned out stronger than the second. The picture: a magic wand over a shelf of different solids, two of which are already rounding off into the same sphere.',
  };
  const shelf = -0.66, at = (i: number): V => [-1.2 + i * 0.47, shelf, 0.7 - i * 0.24]; // the row runs away from us to the right
  const up = (p: V, h: number): V => [p[0], p[1] + h, p[2]];
  s.add(box(4.2, 0.035, 0.7), { tone: 0.5, shade: 0.8, density: 0.3 }).at([0, shelf - 0.02, 0.09], [0.47, 0, 0]);

  // three solids that stay what they are
  const ink = { tone: 0.42, shade: 1.15, density: 1.6 };
  s.add(box(0.44, 0.44, 0.44), ink).at(up(at(0), 0.22), [0.75, 0, 0]);
  s.add(cone(0.25, 0, 0.56), ink).at(up(at(1), 0.28));
  s.add(disc(0.25), ink).at(up(at(1), 0.002));
  s.add(torus(0.19, 0.08), ink).at(up(at(2), 0.27), [0.6, Math.PI / 2, 0]);

  // two solids that the wand reaches: each shrinks inside a sphere that grows around it
  const tetra = (r: number): Shape => { const p: V[] = [[0, r, 0], [r * 0.94, -r / 3, 0], [-r * 0.47, -r / 3, r * 0.82], [-r * 0.47, -r / 3, -r * 0.82]]; return mesh([[p[0], p[1], p[2]], [p[0], p[2], p[3]], [p[0], p[3], p[1]], [p[1], p[3], p[2]]]); };
  const R = 0.26, tiny = 0.03;
  const reached: [Shape, number, V][] = [[icosahedron(0.3), 3, [0.4, 0.3, 0]], [tetra(0.38), 4, [0.9, 0, 0]]];
  for (const [shape, i, rot] of reached) {
    const c = up(at(i), R);
    s.add(shape, ink).at(c, rot).then(c, [rot[0] + 0.5, rot[1], rot[2]], 0.42);
    s.add(sphere(R), { tone: 0.42, shade: 1.15, density: 1.3 / (tiny * tiny) }).at(c, [0, 0, 0], tiny).then(c, [0, 0, 0], 1);
  }
  // the sphere: the wand-holder's own shape
  s.add(sphere(R), { ...ink, density: 1.3 }).at(up(at(5), R));

  // the wand: dark, with pale ends and a spark at its tip
  const aim = (d: V): V => [Math.atan2(d[0], d[2]), Math.acos(d[1] / Math.hypot(d[0], d[1], d[2])), 0];
  const wand = (tip: V, d: V): [V, V][] => { const l = Math.hypot(d[0], d[1], d[2]), u: V = [d[0] / l, d[1] / l, d[2] / l], on = (t: number): V => [tip[0] + u[0] * t, tip[1] + u[1] * t, tip[2] + u[2] * t]; return [0, 0.08, 0.75, 1.42].map((t) => [on(t), aim(d)] as [V, V]); };
  const A = wand([1.2, 0.42, -0.4], [0.42, 0.8, 0.6]), B = wand([0.62, 0.05, -0.2], [0.5, 0.85, 0.45]);
  s.add(cylinder(0.032, 1.2), { tone: 0.05, shade: 0.8, density: 3 }).at(A[2][0], A[2][1]).then(B[2][0], B[2][1]);
  s.add(cylinder(0.034, 0.14), { tone: 0.85, shade: 0.4, density: 5 }).at(A[1][0], A[1][1]).then(B[1][0], B[1][1]);
  s.add(cylinder(0.034, 0.14), { tone: 0.85, shade: 0.4, density: 5 }).at(A[3][0], A[3][1]).then(B[3][0], B[3][1]);
  s.add(sphere(0.042), { glow: true, density: 8 }).at(A[0][0]).then(B[0][0]);
}
