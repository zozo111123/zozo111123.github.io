// The promise and pitfalls of generative AI (2025)
// A short viewpoint by several authors. The promise is the flame that lifts the balloon; the pitfalls are
// the sandbags, one from each voice and each of a different size, hung on the basket. They do not cancel
// the flight: they decide how fast it leaves the ground. One bag has just been let go.
import { type Scene, type Shape, type V, revolve, cone, torus, tube, path, ellipsoid, sheet, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'מאמר עמדה קצר שבו כמה חוקרים שוקלים מה בינה מלאכותית יוצרת מבטיחה ואילו מכשולים טמונים בה. באיור: כדור פורח שהלהבה מרימה, ושקי חול בגדלים שונים שתלויים על הסל ומחזיקים אותו קרוב לקרקע; אחד מהם שוחרר זה עתה.',
    en: 'A short viewpoint in which several researchers weigh what generative AI promises and which pitfalls come with it. The picture: a balloon lifted by its flame, and sandbags of different sizes hung on the basket that keep it near the ground; one of them has just been let go.',
  };

  const shift = (sh: Shape, d: V): Shape => ({ area: sh.area, twoSided: sh.twoSided, sample(g) { const q = sh.sample(g); return { p: [q.p[0] + d[0], q.p[1] + d[1], q.p[2] + d[2]], n: q.n }; } });
  // the whole craft is modelled around the widest point of the envelope and moved as one body
  const OA: V = [-0.25, 0.44, 0], RA: V = [0.3, 0, 0.03], OB: V = [-0.02, 0.66, 0], RB: V = [0.5, 0, -0.09];
  const rig = (sh: Shape, mat: object) => s.add(sh, mat).at(OA, RA).then(OB, RB);
  const world = (p: V, o: V, r: V): V => { const q = rotate(p, r); return [o[0] + q[0], o[1] + q[1], o[2] + q[2]]; };

  // envelope: a teardrop, top at +0.55, mouth at -0.6
  const ey = (t: number) => 0.55 - 1.15 * t, er = (t: number) => 0.64 * Math.sin(Math.PI * 0.93 * Math.pow(t, 0.7));
  const prof = (t0: number, t1: number, k = 1, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = t0 + ((t1 - t0) * i) / n; return [Math.max(0.0001, er(t) * k), ey(t)] as [number, number]; });
  rig(revolve(prof(0, 1)), { tone: 0.66, shade: 1.1, density: 1.1 });
  rig(revolve(prof(0.5, 0.6, 1.004, 8)), { tone: 0.2, shade: 0.9, density: 2.2 });
  rig(revolve(prof(0.66, 0.685, 1.004, 4)), { tone: 0.2, shade: 0.9, density: 2.2 });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    rig(tube(path((t) => [er(t) * 1.003 * Math.cos(a), ey(t), er(t) * 1.003 * Math.sin(a)] as V, 50), 0.003), { tone: 0.22, density: 1.6 });
  }
  rig(shift(torus(er(1), 0.009), [0, -0.6, 0]), { tone: 0.15, density: 4 });

  // basket, its weave and the lines that carry it
  rig(shift(cone(0.13, 0.16, 0.24), [0, -0.96, 0]), { tone: 0.42, shade: 1, density: 3 });
  for (let i = 0; i < 5; i++) rig(shift(torus(0.133 + 0.006 * i, 0.005), [0, -1.06 + 0.045 * i, 0]), { tone: 0.18, density: 4 });
  rig(shift(torus(0.16, 0.01), [0, -0.84, 0]), { tone: 0.75, density: 5 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    rig(tube([[er(1) * Math.cos(a), -0.6, er(1) * Math.sin(a)], [0.16 * Math.cos(a), -0.84, 0.16 * Math.sin(a)]], 0.003), { tone: 0.1, density: 7 });
  }

  // the promise: the burner flame, stronger as the craft lifts
  s.add(ellipsoid(0.03, 0.075, 0.03), { glow: true, density: 14 }).at(world([0, -0.72, 0], OA, RA), RA).then(world([0, -0.7, 0], OB, RB), RB, 1.5);

  // the pitfalls: sandbags of different sizes, each on its own short line
  const bag = (r: number, len: number, lean: V = [0, 0, 0]): Shape[] => [
    ellipsoid(r * 0.82, r, r * 0.82),
    shift(cone(r * 0.25, r * 0.5, r * 0.5), [0, r * 1.1, 0]),
    tube([[0, r * 1.3, 0], [lean[0], r * 1.3 + len, lean[2]]], 0.003), // the line leans in to the basket rim
  ];
  const mats = [{ tone: 0.16, shade: 1, density: 5, rough: 0.003 }, { tone: 0.5, density: 6 }, { tone: 0.1, density: 9 }];
  const bags: [number, number, number][] = [[0.25, 0.06, 0.1], [1.0, 0.08, 0.26], [1.75, 0.05, 0.05], [-0.7, 0.07, 0.2]]; // angle on the rim, size, line length
  for (const [a, r, len] of bags) {
    const c: V = [(0.2 + len * 0.5) * Math.cos(a), -0.84 - len - r * 1.3, (0.2 + len * 0.5) * Math.sin(a)];
    bag(r, len, [0.16 * Math.cos(a) - c[0], 0, 0.16 * Math.sin(a) - c[2]]).forEach((sh, k) => rig(shift(sh, c), mats[k]));
  }
  // the largest bag hung on the left of the rim; in pose B it lies on the ground with its line beside it
  const R = 0.105, L = 0.12, hungA = world([-0.27, -0.84 - L - R * 1.3, 0.08], OA, RA);
  bag(R, L, [0.11, 0, -0.08]).forEach((sh, k) => s.add(sh, mats[k]).at(hungA, RA).then([hungA[0] - 0.1, -0.8, hungA[2] + 0.1], [0.3, 0.2, 1.3]));

  // ground far below
  s.add(sheet(3.8, 0.7, (x) => 0.04 * Math.sin(x * 2.3 + 1) + 0.025 * Math.sin(x * 6.1)), { tone: 0.62, rough: 0.012, density: 0.6 }).at([0, -0.93, -0.2], [0, 0.45, 0]);
}
