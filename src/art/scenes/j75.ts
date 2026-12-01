// AI-Mediated Mental Health Support: The Role of Attachment Orientation and Psychological Distress (2026)
// An open umbrella someone left on the ground: no door, no key, the nearest dry place. It is the rain,
// not the kind of bird, that decides who comes under it. As the rain goes on, more birds hop in.
import { type Scene, type Shape, type V, TAU, ellipsoid, sphere, cone, mesh, tube, ring, sheet, path, rotate } from '../kit.ts';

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

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק מי פונה לבינה מלאכותית יוצרת לתמיכה נפשית, ומצא שהגורם הבולט הוא מצוקה נפשית, יותר מסגנון ההתקשרות. באיור: מטרייה פתוחה שנשארה על הקרקע בגשם, וציפורים מכל הסוגים מתכנסות תחתיה.',
    en: 'The study asked who turns to generative AI for emotional support, and found that distress was the strongest correlate, more than attachment style. The picture: an open umbrella left on the ground in the rain, and birds of every kind gathering under it.',
  };

  // the umbrella rests on its rim and on its handle; U is the centre of the rim circle
  const RS = 1.07, PHI = 1.0, RIM = RS * Math.sin(PHI), TOP = RS * (1 - Math.cos(PHI));
  const U: V = [-0.3, -0.1, -0.1], UR: V = [-0.55, 0, 0.74], FLOOR = U[1] - RIM * Math.sin(UR[2]);
  const canopy: Shape = { area: TAU * RS * RS * (1 - Math.cos(PHI)), twoSided: true, sample(g) {
    const a = TAU * g(), max = PHI * (1 - 0.06 * Math.sin(4 * a) ** 2), phi = Math.acos(1 - g() * (1 - Math.cos(max))); // the cloth dips in between the ribs
    const n: V = [Math.sin(phi) * Math.cos(a), Math.cos(phi), Math.sin(phi) * Math.sin(a)];
    return { p: [n[0] * RS, n[1] * RS - RS * Math.cos(PHI), n[2] * RS], n };
  } };
  s.add(canopy, { tone: 0.3, shade: 1.1, density: 1.1 }).at(U, UR);
  for (let k = 0; k < 8; k++) s.add(tube(path((t) => [RS * Math.sin(t * PHI) * Math.cos((k * TAU) / 8), RS * Math.cos(t * PHI) - RS * Math.cos(PHI), RS * Math.sin(t * PHI) * Math.sin((k * TAU) / 8)], 24), 0.005), { tone: 0.05, density: 5 }).at(U, UR);
  s.add(tube([[0, TOP + 0.1, 0], [0, -0.74, 0]], 0.008), { tone: 0.08, density: 5 }).at(U, UR);
  s.add(tube(path((t) => [0.07 - 0.07 * Math.cos(t * Math.PI), -0.74 - 0.075 * Math.sin(t * Math.PI), 0], 16), 0.02), { tone: 0.15, density: 3 }).at(U, UR);

  // is a point kept dry by the canopy? follow the rain back up and see whether it meets the rim circle (depth is ignored, so the dry patch reads from where we stand)
  const axis = rotate([0, 1, 0], UR), up: V = [-0.24, 0.97, 0];
  const dry = (p: V) => {
    const t = ((U[0] - p[0]) * axis[0] + (U[1] - p[1]) * axis[1]) / (up[0] * axis[0] + up[1] * axis[1]);
    return t > 0 && Math.hypot(p[0] + up[0] * t - U[0], p[1] + up[1] * t - U[1]) < RIM * 0.97;
  };

  // rain: short slanted strokes everywhere except in the lee of the umbrella; rings where the drops land
  const drops: V[] = [];
  while (drops.length < 520) { const p: V = [-1.8 + 3.6 * s.rand(), FLOOR + 0.05 + 1.85 * s.rand(), -1 + 1.9 * s.rand()]; if (!dry(p)) drops.push(p); }
  const rain: Shape = { area: 2.6, sample(g) { const d = drops[Math.floor(g() * drops.length)], t = g() * 0.11; return { p: [d[0] - up[0] * t + (g() - 0.5) * 0.003, d[1] - up[1] * t, d[2]], n: [0, 0, 1] }; } };
  s.add(rain, { tone: 0.42, shade: 0 }).at([0, 0, 0]).then([0.02, -0.08, 0]);
  for (let i = 0; i < 46; i++) {
    const p: V = [-1.7 + 3.4 * s.rand(), FLOOR, -0.9 + 1.8 * s.rand()], r = 0.02 + 0.045 * s.rand();
    if (!dry([p[0], p[1] + 0.02, p[2]])) s.add(ring(r, r + 0.006), { tone: 0.35, density: 5 }).at(p).then(p, undefined, 1.5);
  }
  s.add(sheet(3.7, 2.0, (x, z) => 0.012 * Math.sin(x * 5 + z * 3)), { tone: 0.8, rough: 0.01, density: 0.22 }).at([0, FLOOR - 0.01, 0]);

  // birds of every kind (size, shade); some already under the canopy, the others come in from the rain
  const bird = join([ellipsoid(0.078, 0.06, 0.056)], [sphere(0.04), [0.06, 0.058, 0]], [cone(0.015, 0, 0.05), [0.118, 0.056, 0], [0, 0, -Math.PI / 2]],
    [mesh([[[-0.05, 0.015, 0], [-0.16, 0.05, 0.03], [-0.16, 0.05, -0.03]]]), [0, 0, 0]], [tube([[0.01, -0.05, 0.02], [0.01, -0.1, 0.02]], 0.004)], [tube([[0.01, -0.05, -0.02], [0.01, -0.1, -0.02]], 0.004)]);
  const flock: [V, number, number, number, V?, number?][] = [ // place (x, z on the floor), facing, size, tone, then where it goes
    [[-0.42, 0, 0.1], 0.3, 1.0, 0.2], [[-0.2, 0, -0.2], -0.4, 0.8, 0.45], [[-0.08, 0, 0.3], 2.7, 1.15, 0.12],
    [[0.95, 0, 0.35], 2.9, 1.0, 0.3, [0.44, 0, 0.6], 3.0], [[1.3, 0, -0.3], 3.3, 1.3, 0.16, [0.58, 0, -0.3], 3.2],
    [[-1.35, 0, 0.7], 0.2, 0.9, 0.38, [-0.66, 0, 0.55], 0.1], [[1.42, 0, 0.75], 2.6, 0.75, 0.5],
  ];
  for (const [p, face, size, tone, to, face2] of flock) s.add(bird, { tone, shade: 1, density: 7 }).at([p[0], FLOOR + 0.1 * size, p[2]], [face, 0, 0], size).then([(to ?? p)[0], FLOOR + 0.1 * size, (to ?? p)[2]], [face2 ?? face, 0, 0]);
  // the one that marks the point: it leaves the open rain and lands in the dry
  s.add(bird, { glow: true, density: 9 }).at([0.72, FLOOR + 0.42, -0.05], [2.9, 0, -0.3], 0.95).then([0.25, FLOOR + 0.095, 0.2], [3.05, 0, 0]);
}
