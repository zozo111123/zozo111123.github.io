// Education Students With ADHD: The Relationship Between Childhood Memories and Deciding to Major in Education (2020)
// A school exercise book with one page torn out, and the paper plane that was folded from it.
// It flew a long wandering way out of the classroom. In pose B it has turned and is coming back to the book.
import { type Scene, type V, box, mesh, path, rect, rotate, sphere, torus, tube } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'המחקר בודק את הקשר בין זיכרונות הילדות של סטודנטים עם הפרעת קשב לבין הבחירה שלהם ללמוד חינוך ולחזור אל בית הספר כמורים. באיור: מטוס נייר שקופל מדף של מחברת בית ספר, עף בדרך מפותלת וחוזר אל המחברת.',
    en: 'The study examines the link between the childhood memories of students with ADHD and their choice to study education and return to school as teachers. The picture: a paper plane folded from a page of a school exercise book flies a wandering route and comes back to the book.',
  };
  // the exercise book, open on the floor: two ruled pages, a wire binding, and the stub of a torn page
  const C: V = [-0.82, -0.6, 0.35], lie: V = [0.35, -1.05, 0];
  const B = (x: number, y: number, z = 0.004): V => { const r = rotate([x, y, z], lie); return [C[0] + r[0], C[1] + r[1], C[2] + r[2]]; };
  for (const m of [-1, 1]) {
    s.add(rect(0.5, 0.7), { tone: 0.55, shade: 0.6, density: 1.3, rough: 0.004 }).at(B(m * 0.26, 0), lie);
    for (let i = 0; i < 9; i++) s.add(box(0.42, 0.005, 0.002), { tone: 0.15, density: 6 }).at(B(m * 0.26, -0.28 + i * 0.07), lie);
  }
  for (let i = 0; i < 9; i++) s.add(torus(0.022, 0.004), { tone: 0.1, density: 8 }).at(B(0, -0.3 + i * 0.075, 0.012), [lie[0], lie[1], Math.PI / 2]);
  s.add(rect(0.07, 0.7), { tone: 0.3, shade: 0.6, density: 3, rough: 0.012 }).at(B(0.05, 0, 0.02), [lie[0], lie[1] + 0.25, 0]);

  // the flight: out to the right, up, a wobble or two, and round again to where it began
  const way = (t: number): V => { const a = 2 * Math.PI * t; return [0.12 - 0.92 * Math.cos(a), -0.5 + 0.86 * Math.sin(a / 2) ** 2 - 0.42 * Math.sin(a) + 0.07 * Math.sin(5 * a) * Math.sin(a / 2), 0.35 - 0.7 * Math.sin(a / 2)]; };
  const tA = 0.3, tB = 0.78;
  path(way, 110).forEach((p, i) => { const t = i / 110; if (i % 2 === 0 && t > 0.03 && t < tB - 0.05) s.add(sphere(0.008), { tone: 0.15, density: 30 }).at(p); });

  // the plane: two wings and a keel, with the ruled lines of the page still on it. It is banked so that the
  // top of its wings is turned to the viewer in both poses: the delta shape is what makes it a paper plane.
  const N: V = [0.3, 0, 0], T: V = [-0.26, 0.015, 0], plane = mesh([[N, [-0.26, 0.05, 0.21], T], [N, T, [-0.26, 0.05, -0.21]], [N, T, [-0.24, -0.11, 0]]]);
  const unit = (v: V): V => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };
  const fly = (t: number): [V, V] => {
    const p = way(t), q = way(t + 0.01), f = unit([q[0] - p[0], q[1] - p[1], q[2] - p[2]]), u0: V = [-0.15, 0.5, 0.85], k = f[0] * u0[0] + f[1] * u0[1] + f[2] * u0[2];
    const u = unit([u0[0] - k * f[0], u0[1] - k * f[1], u0[2] - k * f[2]]), w: V = [f[1] * u[2] - f[2] * u[1], f[2] * u[0] - f[0] * u[2], f[0] * u[1] - f[1] * u[0]];
    return [p, [Math.atan2(w[0], w[2]), -Math.asin(w[1]), Math.atan2(f[1], u[1])]]; // the [yaw, pitch, roll] that carry x, y, z onto f, u, w
  };
  const [pa, ra] = fly(tA), [pb, rb] = fly(tB), K = 1.75;
  s.add(plane, { tone: 0.42, shade: 1.3, density: 6, rough: 0.003 }).at(pa, ra, K).then(pb, rb);
  s.add(tube([[-0.26, 0.05, 0.21], N, [-0.26, 0.05, -0.21], T, [-0.26, 0.05, 0.21]], 0.003), { tone: 0.08, density: 14 }).at(pa, ra, K).then(pb, rb); // the cut edges of the sheet
  for (const z of [-1, 1]) for (const k of [0.25, 0.5, 0.75]) s.add(mesh([[[0.3 - 0.56 * k, 0.012, 0], [-0.26, 0.052, z * 0.21 * k], [-0.26, 0.052, z * 0.21 * k + 0.004]]]), { tone: 0.1, density: 60 }).at(pa, ra, K).then(pb, rb);
  const nose = (p: V, r: V): V => { const o = rotate([0.3 * K, 0, 0], r); return [p[0] + o[0], p[1] + o[1], p[2] + o[2]]; };
  s.add(sphere(0.022), { glow: true, density: 12 }).at(nose(pa, ra)).then(nose(pb, rb));
}
