// Application of Principles From the Field of Informal Education in the Rehabilitation Processes of Young
// People With Disabilities (2017)
// The classroom of informal education is a circle round a fire: nobody at the front, every place the same
// distance from the warmth, every seat whatever its owner happened to bring. One place in the circle is
// open, and a wheelchair rolls into it.
import { type Scene, type Shape, type V, TAU, cylinder, box, ellipsoid, torus, tube, revolve, ring, rotate } from '../kit.ts';

type Piece = [Shape, V?, V?];
/** Several shapes fused into one rigid body: each piece has its own offset and turn. */
const join = (...ps: Piece[]): Shape => {
  const total = ps.reduce((a, p) => a + p[0].area, 0);
  return { area: total, sample(g) {
    let k = g() * total, i = 0;
    while (i < ps.length - 1 && k > ps[i][0].area) k -= ps[i++][0].area;
    const [sh, off = [0, 0, 0], rot = [0, 0, 0]] = ps[i], q = sh.sample(g), p = rotate(q.p, rot);
    return { p: [p[0] + off[0], p[1] + off[1], p[2] + off[2]], n: rotate(q.n, rot) };
  } };
};
/** The single [yaw, pitch, roll] that equals "turn by first, then by second". */
const both = (first: V, second: V): V => { const c = (e: V) => rotate(rotate(e, first), second), ex = c([1, 0, 0]), ey = c([0, 1, 0]), ez = c([0, 0, 1]); return [Math.atan2(ez[0], ez[2]), Math.asin(-ez[1]), Math.atan2(ex[1], ey[1])]; };

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'המאמר עוסק ביישום עקרונות מהחינוך הבלתי פורמלי בתהליכי שיקום של צעירים עם מוגבלות. באיור: מעגל סביב מדורה, שבו כל מושב שונה וכולם באותו מרחק מהאש, ומקום פנוי שאליו מצטרף כיסא גלגלים.',
    en: 'The paper is about applying principles from informal education to the rehabilitation of young people with disabilities. The picture: a circle around a campfire in which every seat is different and all are the same distance from the fire, with an open place that a wheelchair rolls into.',
  };

  // the ground is tipped towards us so the circle can be seen as a circle; O is the fire
  const O: V = [-0.12, -0.16, 0], TILT: V = [0, 0.4, 0], RAD = 1.0, K = 1.4;
  const spot = (r: number, a: number): V => { const p = rotate([r * Math.cos(a), 0, r * Math.sin(a)], TILT); return [O[0] + p[0], O[1] + p[1], O[2] + p[2]]; };
  const facing = (a: number) => both([Math.PI - a, 0, 0], TILT); // a seat at angle a looks at the fire (its own +x points inwards)
  const UPRIGHT: V = [0, Math.PI / 2, 0];

  // seven places, seven different seats: a stump, a crate, a stool, a kitchen chair, a log, a bench, and the one on wheels
  const stool = join([cylinder(0.14, 0.03), [0, 0.25, 0]], ...[0, 1, 2].map((k): Piece => [tube([[0.07 * Math.cos(k * 2.09), 0.24, 0.07 * Math.sin(k * 2.09)], [0.15 * Math.cos(k * 2.09), 0, 0.15 * Math.sin(k * 2.09)]], 0.012)]));
  const crate = join([box(0.27, 0.2, 0.27), [0, 0.1, 0]], [tube([[-0.135, 0.1, 0.136], [0.135, 0.1, 0.136]], 0.006)], [tube([[0.136, 0.1, -0.135], [0.136, 0.1, 0.135]], 0.006)]);
  const wheel = (r: number, z: number, x: number): Piece[] => [[torus(r, r * 0.09), [x, r, z], UPRIGHT], ...[0, 1, 2, 3].map((k): Piece => [tube([[x - r * Math.cos(k * 0.785), r - r * Math.sin(k * 0.785), z], [x + r * Math.cos(k * 0.785), r + r * Math.sin(k * 0.785), z]], 0.004)])];
  const chair = join(...wheel(0.18, 0.16, -0.03), ...wheel(0.18, -0.16, -0.03), ...wheel(0.05, 0.13, 0.22), ...wheel(0.05, -0.13, 0.22),
    [box(0.27, 0.02, 0.28), [0.03, 0.22, 0]], [box(0.02, 0.27, 0.28), [-0.11, 0.37, 0]], [tube([[-0.11, 0.5, 0.14], [-0.2, 0.52, 0.14]], 0.008)], [tube([[-0.11, 0.5, -0.14], [-0.2, 0.52, -0.14]], 0.008)],
    [tube([[0.16, 0.22, 0.13], [0.24, 0.07, 0.13], [0.3, 0.07, 0.13]], 0.008)], [tube([[0.16, 0.22, -0.13], [0.24, 0.07, -0.13], [0.3, 0.07, -0.13]], 0.008)], [box(0.07, 0.012, 0.3), [0.3, 0.065, 0]]);
  const legs = (dx: number, dz: number, h: number): Piece[] => [[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([a, b]): Piece => [tube([[a * dx, 0, b * dz], [a * dx, h, b * dz]], 0.011)]);
  const wooden = join([box(0.28, 0.022, 0.28), [0, 0.25, 0]], [box(0.022, 0.3, 0.28), [-0.13, 0.41, 0]], ...legs(0.12, 0.12, 0.25));
  const bench = join([box(0.18, 0.03, 0.62), [0, 0.2, 0]], [box(0.14, 0.2, 0.04), [0, 0.1, 0.22]], [box(0.14, 0.2, 0.04), [0, 0.1, -0.22]]);
  const seats: [Shape, number, number][] = [ // shape, tone, density
    [join([cylinder(0.14, 0.24), [0, 0.12, 0]], [torus(0.09, 0.004), [0, 0.242, 0]], [torus(0.045, 0.004), [0, 0.242, 0]]), 0.35, 1.6], // a stump
    [crate, 0.5, 1.2], [stool, 0.12, 2.4], [wooden, 0.2, 2.2],
    [join([cylinder(0.1, 0.5), [0, 0.1, 0], [Math.PI / 2, 0, Math.PI / 2]]), 0.4, 1.4],                                                // a log lying across
    [bench, 0.3, 1.6],
  ];
  const OPEN = -0.28; // the angle of the place kept open (on the right, where the chair is seen from the side)
  seats.forEach(([sh, tone, density], i) => { const a = OPEN + ((i + 1) * TAU) / 7; s.add(sh, { tone, shade: 1.1, rough: 0.003, density: density * 1.3 }).at(spot(RAD, a), facing(a), K); });
  s.add(chair, { tone: 0.15, shade: 0.9, density: 2.6 }).at(spot(RAD + 0.78, OPEN - 0.06), facing(OPEN - 0.25), K).then(spot(RAD, OPEN), facing(OPEN));

  // the fire: a ring of stones, crossed logs and one flame, the only warm thing in the picture
  for (let k = 0; k < 9; k++) s.add(ellipsoid(0.05, 0.035, 0.045), { tone: 0.55, shade: 1, density: 4 }).at(spot(0.2, (k * TAU) / 9 + 0.2), both([k, 0, 0], TILT), K);
  for (let k = 0; k < 4; k++) s.add(join([cylinder(0.022, 0.3), [0, 0.12, 0], [0, 0, 0.75]]), { tone: 0.2, shade: 1, density: 5 }).at(spot(0.02, k * 1.57), both([k * 1.57 + 0.4, 0, 0], TILT), K);
  s.add(revolve([[0, 0], [0.05, 0.02], [0.07, 0.08], [0.055, 0.16], [0.028, 0.24], [0.008, 0.31], [0, 0.33]]), { glow: true, density: 9 }).at(spot(0, 0), TILT, K).then(spot(0, 0), both([0.5, 0, 0], TILT), K * 1.14);
  // trodden ground: a pale ring worn by the circle, and the track the wheels have made on the way in
  s.add(ring(0.3, RAD + 0.36), { tone: 0.9, shade: 0.2, rough: 0.006, density: 0.16 }).at(O, TILT);
  s.add(tube(Array.from({ length: 73 }, (_, k) => [RAD * Math.cos((k * TAU) / 72), 0.003, RAD * Math.sin((k * TAU) / 72)] as V), 0.003), { tone: 0.5, density: 1.2 }).at(O, TILT); // the circle itself: every seat stands on it
  for (const z of [-0.2, 0.2]) s.add(tube([[RAD + 0.2, 0.004, z], [RAD + 1.1, 0.004, z]], 0.004), { tone: 0.6, density: 1.5 }).at(O, both([-OPEN, 0, 0], TILT));
}
