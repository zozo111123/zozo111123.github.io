// How vestibular dysfunction transforms into symptoms of depersonalization and derealization? (2023)
// A spinning top is a small organ of balance: while it spins true, it stands. This one has begun to
// wobble, and as it leans its own shadow lets go of it and slides away across the floor. When the sense
// of balance fails, the feeling of being inside one's body and one's world can come loose with it.
import { type Scene, type Shape, type V, TAU, revolve, torus, tube, path, extrude, cone, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר שואל איך פגיעה במערכת שיווי המשקל הופכת לתחושות של ניתוק מהעצמי ושל עולם שנראה לא ממשי. באיור: סביבון שמתחיל להתנדנד, והצל שלו מתנתק ממנו ומחליק הלאה על הרצפה.',
    en: 'The paper asks how a disorder of the balance system turns into feelings of being detached from oneself and of a world that seems unreal. The picture: a spinning top that begins to wobble, while its own shadow lets go of it and slides away across the floor.',
  };
  const C: V = [0, -0.62, 0], TILT = 0.36, K = 1.3, c = Math.cos(TILT), sn = Math.sin(TILT);
  const P = (u: number, h: number, v: number): V => { const q = rotate([u, h, v], [0, TILT, 0]); return [C[0] + q[0], C[1] + q[1], C[2] + q[2]]; }; // a point on the floor
  const G = (yaw: number): V => [Math.atan2(Math.sin(yaw), c * Math.cos(yaw)), Math.asin(sn * Math.cos(yaw)), Math.atan2(sn * Math.sin(yaw), c)]; // turned on the floor, then tipped with it
  const flat = (sh: Shape): Shape => ({ area: sh.area, twoSided: true, sample(g) { const q = sh.sample(g); return { p: [q.p[0], q.p[2], -q.p[1]], n: [q.n[0], q.n[2], -q.n[1]] }; } }); // lay an upright outline down

  // the top: turned wood, standing on its point; it leans a little (A), then a lot (B)
  const profile: [number, number][] = [
    [0.05, 0.1], [0.16, 0.25], [0.27, 0.4], [0.34, 0.5], [0.36, 0.57], [0.33, 0.65], [0.2, 0.72], // the body
    [0.09, 0.76], [0.05, 0.8], [0.042, 0.96], [0.07, 1.01], [0.058, 1.06], [0, 1.07], // shoulder and handle
  ];
  const tip = P(-0.6, 0, 0.1), leanA: V = [0, TILT, 0.06], leanB: V = [0, TILT, -0.36];
  const top = (shape: Shape, mat: Parameters<Scene['add']>[1]) => s.add(shape, mat).at(tip, leanA, K).then(tip, leanB);
  top(revolve(profile), { tone: 0.36, shade: 1.25, density: 1.1 });
  const lift = (shape: Shape, y: number): Shape => ({ area: shape.area, sample(g) { const q = shape.sample(g); return { p: [q.p[0], q.p[1] + y, q.p[2]], n: q.n }; } });
  top(lift(cone(0.003, 0.05, 0.1), 0.05), { glow: true, density: 14 });
  for (const [y, r] of [[0.44, 0.3], [0.5, 0.342], [0.62, 0.346], [0.66, 0.315]]) top(lift(torus(r, 0.006), y), { tone: 0.06, density: 2.2 });
  top(lift(torus(0.366, 0.016), 0.56), { tone: 0.78, density: 1.2 });
  // lines of spin around it
  for (const [y, r, a0] of [[0.3, 0.42, 0.4], [0.55, 0.54, 2.6], [0.82, 0.3, 4.4]]) top(tube(path((t) => [r * Math.cos(a0 + t * 1.5), y, r * Math.sin(a0 + t * 1.5)], 20), 0.004), { tone: 0.4, density: 1.1 });

  // the wandering line its point has scratched on the floor
  s.add(tube(path((t) => { const a = t * TAU * 3.2, r = 0.05 + 0.17 * t; return [r * Math.cos(a), 0, r * Math.sin(a)] as V; }, 120), 0.003), { tone: 0.5, density: 0.9 }).at(P(-0.6, 0.002, 0.1), G(0));

  // the shadow: the top's own outline lying on the floor; joined to the point (A), then gone its own way (B)
  const outline: [number, number][] = [[0, 0], ...profile, ...profile.slice(0, -1).reverse().map(([r, y]) => [-r, y] as [number, number])];
  s.add(flat(extrude(outline.map(([x, y]) => [x, y * 1.25]), 0.004)), { tone: 0.2, shade: 0.3, density: 1.5, rough: 0.004 })
    .at(P(-0.6, 0.003, 0.1), G(-1.2), K).then(P(0.08, 0.003, -0.3), G(-1.6), K);
}
