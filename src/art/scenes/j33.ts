// Integrating Previous Suicide Attempts, Gender, and Age Into Suicide Risk Assessment Using Advanced
// Artificial Intelligence Models (2024)
// Careful measurement stands on what it takes into account. A surveyor's instrument on a wooden tripod:
// two legs are firmly planted, the third stops short of the ground. To stand at all, the instrument has to lean.
import { type Scene, type Shape, type V, cylinder, cone, disc, torus, tube, ring, sheet, sphere, rotate } from '../kit.ts';

const local = (sh: Shape, off: V, rot: V = [0, 0, 0]): Shape => ({ area: sh.area, twoSided: sh.twoSided, sample(g) { const q = sh.sample(g), p = rotate(q.p, rot); return { p: [p[0] + off[0], p[1] + off[1], p[2] + off[2]], n: rotate(q.n, rot) }; } });

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אילו גורמים משנים את הערכת הסיכון האובדני של מודלי שפה, ומצא שהם נתנו משקל לניסיון קודם, אחד מהם גם למגדר, אך לא התייחסו לגיל כגורם סיכון. באיור: מכשיר מדידה על חצובה ששתיים מרגליה נטועות היטב, והשלישית אינה מגיעה לקרקע.',
    en: 'The study tested which factors change language models\' assessment of suicide risk: they gave weight to previous attempts, one of them also to gender, but did not treat age as a risk factor. The picture: a measuring instrument on a tripod with two legs firmly planted and a third that does not reach the ground.',
  };

  // tripod frame: the origin is on the ground between the two planted feet, which lie along its z axis; the short leg reaches out along +x
  const P: V = [-0.42, -0.74, 0.05], YAW = -0.5, LEAN = -0.14, HEAD: V = [0.36, 1.22, 0];
  const part = (sh: Shape, mat: Parameters<Scene['add']>[1]) => s.add(sh, mat).at(P, [YAW, 0, 0]).then(P, [YAW, 0, LEAN]);
  const leg = (foot: V, reach: number) => {
    const tip: V = [HEAD[0] + (foot[0] - HEAD[0]) * reach, HEAD[1] + (foot[1] - HEAD[1]) * reach, HEAD[2] + (foot[2] - HEAD[2]) * reach];
    const d: V = [tip[0] - HEAD[0], tip[1] - HEAD[1], tip[2] - HEAD[2]], side: V = (() => { const c: V = [d[1] * 0 - d[2] * 1, d[2] * 0 - d[0] * 0, d[0] * 1 - d[1] * 0], l = Math.hypot(c[0], c[1], c[2]) || 1; return [c[0] / l, c[1] / l, c[2] / l]; })(); // across the leg (d x up)
    const at = (t: number, w: number): V => [HEAD[0] + d[0] * t + side[0] * w, HEAD[1] + d[1] * t + side[1] * w, HEAD[2] + d[2] * t + side[2] * w];
    for (const w of [-1, 1]) part(tube([at(0.02, w * 0.075), at(0.9, w * 0.02)], 0.016), { tone: 0.3, density: 2.2 }); // the two wooden rails, closing towards the shoe
    for (const t of [0.3, 0.62]) part(tube([at(t, -0.075 + t * 0.06), at(t, 0.075 - t * 0.06)], 0.012), { tone: 0.12, density: 3 }); // ties and clamp
    part(tube([at(0.86, 0), at(1, 0)], 0.022), { tone: 0.08, density: 3 }); // the iron shoe
    return tip;
  };
  leg([0, 0, 0.52], 1); leg([0, 0, -0.52], 1);
  const short = leg([1.02, 0, 0], 0.89);

  // the instrument: a plate, a horizontal circle, two uprights and a small telescope
  part(local(cylinder(0.1, 0.035), [HEAD[0], HEAD[1], HEAD[2]]), { tone: 0.15, density: 2.5 });
  part(local(disc(0.16), [HEAD[0], HEAD[1] + 0.06, 0]), { tone: 0.6, shade: 0.6, density: 1.6 });
  part(local(torus(0.16, 0.008), [HEAD[0], HEAD[1] + 0.06, 0]), { tone: 0.08, density: 3 });
  part(local(cylinder(0.035, 0.07), [HEAD[0], HEAD[1] + 0.035, 0]), { tone: 0.2, density: 2 });
  for (const z of [-0.07, 0.07]) part(tube([[HEAD[0], HEAD[1] + 0.06, z], [HEAD[0], HEAD[1] + 0.2, z]], 0.012), { tone: 0.12, density: 3 });
  const AIM: V = [0.9, 0.06, Math.PI / 2], scope = (sh: Shape, y: number, mat: Parameters<Scene['add']>[1]) => part(local(local(sh, [0, y, 0]), [HEAD[0], HEAD[1] + 0.2, 0], AIM), mat);
  scope(cylinder(0.042, 0.42), 0, { tone: 0.3, shade: 1.1, density: 2.2 });
  scope(cone(0.042, 0.062, 0.09), 0.25, { tone: 0.22, shade: 1.1, density: 2.2 });
  scope(torus(0.062, 0.007), 0.295, { tone: 0.06, density: 4 });
  scope(cylinder(0.028, 0.08), -0.25, { tone: 0.12, density: 3 });

  // on the ground: the three places a leg should stand. Two are occupied; over the third the foot hangs in the air.
  const mark = (p: V): V => { const q = rotate(p, [YAW, 0, 0]); return [P[0] + q[0], P[1] + 0.004, P[2] + q[2]]; };
  for (const p of [[0, 0, 0.52], [0, 0, -0.52], [1.02, 0, 0]] as V[]) { s.add(ring(0.07, 0.078), { tone: 0.25, density: 5 }).at(mark(p)); s.add(ring(0.0, 0.012), { tone: 0.25, density: 8 }).at(mark(p)); }
  part(local(sphere(0.034), short), { glow: true, density: 9 });
  s.add(sheet(3.8, 2, (x, z) => 0.008 * Math.sin(x * 4 + z * 5)), { tone: 0.83, rough: 0.008, density: 0.22 }).at([0, P[1] - 0.006, 0]);
}
