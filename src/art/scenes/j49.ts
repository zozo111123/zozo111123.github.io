// Using GenAI to Train Mental Health Professionals in Suicide Risk Assessment (2025)
// A practice room. One armchair is solid; the chair facing it is only drawn in wire: nobody real sits
// there, so the hardest conversation can be rehearsed. A lamp is kept on between them, and the solid
// chair moves a little closer.
import { type Scene, type V, box, tube, cone, cylinder, torus, disc, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אם תרגול ראיון הערכת סיכון מול מטופל וירטואלי, עם משוב, מחזק את תחושת המסוגלות של אנשי טיפול. באיור: כורסה מלאה מול כורסה שמשורטטת בקווים בלבד, מנורה דולקת ביניהן, והכורסה המלאה מתקרבת.',
    en: 'The study asked whether practising a risk-assessment interview with a virtual patient, followed by feedback, strengthens clinicians’ sense of self-efficacy. The picture: a solid armchair facing a chair drawn only in outline, a lamp kept on between them, and the solid chair drawing closer.',
  };
  const place = (c: V, yaw: number) => (x: number, y: number, z: number): V => { const q = rotate([x, y, z], [yaw, 0, 0]); return [c[0] + q[0], c[1] + q[1], c[2] + q[2]]; };
  // the solid armchair (the trainee's): seat, back, two arms, short feet
  const solid = (c: V, yaw: number): [V, V][] => {
    const P = place(c, yaw);
    return [[0, 0.3, 0], [0, 0.62, -0.3], [-0.36, 0.45, 0.02], [0.36, 0.45, 0.02]].map((p) => [P(p[0], p[1], p[2]), [yaw, 0, 0]] as [V, V]);
  };
  const A = solid([-0.78, -0.82, 0.25], 1.0), B = solid([-0.52, -0.82, 0.2], 1.0);
  const parts = [box(0.62, 0.3, 0.6), box(0.62, 0.95, 0.16), box(0.14, 0.6, 0.66), box(0.14, 0.6, 0.66)];
  parts.forEach((sh, i) => s.add(sh, { tone: i === 1 ? 0.22 : 0.3, shade: 1.1, density: 1.1 }).at(A[i][0], A[i][1]).then(B[i][0], B[i][1]));
  // the practice chair: the same chair, but only its edges, in thin wire
  const Q = place([0.95, -0.82, -0.2], -0.95);
  const wire = (pts: number[][]) => s.add(tube(pts.map((p) => Q(p[0], p[1], p[2])), 0.005), { tone: 0.3, density: 9 });
  const loop = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    for (const y of [y0, y1]) wire([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], [x0, y, z0]]);
    for (const [x, z] of [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) wire([[x, y0, z], [x, y1, z]]);
  };
  loop(-0.31, 0.31, 0.15, 0.45, -0.3, 0.3);
  loop(-0.31, 0.31, 0.15, 1.1, -0.38, -0.22);
  loop(-0.43, -0.29, 0.15, 0.75, -0.31, 0.35);
  loop(0.29, 0.43, 0.15, 0.75, -0.31, 0.35);
  // a standing lamp between them, kept on
  const L: V = [0.2, 0, -0.45];
  s.add(tube([[L[0], -0.82, L[2]], [L[0], 0.42, L[2]]], 0.012), { tone: 0.1, density: 6 });
  s.add(disc(0.17), { tone: 0.15, density: 2 }).at([L[0], -0.82, L[2]]);
  s.add(cone(0.26, 0.13, 0.26), { tone: 0.45, shade: 1, density: 1.8 }).at([L[0], 0.52, L[2]]);
  s.add(torus(0.26, 0.012), { glow: true, density: 9 }).at([L[0], 0.39, L[2]]);
  s.add(cylinder(0.02, 0.1), { tone: 0.1, density: 4 }).at([L[0], 0.44, L[2]]);
  // the floor: a faint round rug that both chairs share
  s.add(disc(1.5), { tone: 0.8, density: 0.22, rough: 0.01 }).at([0.1, -0.83, 0]);
}
