// Deep Persona: A Psychologically Grounded Architecture and Evaluation Framework for Role-Playing Agents
// and Simulations (2026)
// "Persona" was the word for an actor's mask. A mask is all surface; this one is grounded. It grows on a
// stem, and under the line of the soil it has roots that go deeper than the mask is tall. The mask can
// turn to play its part; what holds it does not move.
import { type Scene, type Shape, type V, TAU, sphere, tube, path, sheet, dust, ellipsoid } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר מציע ארכיטקטורה ומסגרת הערכה לסוכנים שמגלמים דמויות בסימולציות, כך שהדמות תישען על בסיס פסיכולוגי ולא רק על חזות חיצונית. באיור: מסכת תיאטרון שצומחת על גבעול, ומתחת לפני הקרקע מערכת שורשים עמוקה ממנה.',
    en: 'The paper proposes an architecture and an evaluation framework for agents that play characters in simulations, so that a persona rests on a psychological foundation rather than on surface alone. The picture: a theatre mask growing on a stem, and below the ground a root system deeper than the mask is tall.',
  };

  // the mask: the front of an egg-shaped shell, narrower at the chin, with two openings to look through and nothing else
  const RX = 0.34, RY = 0.47, RZ = 0.2, EDGE = 0.1, unit = sphere(1);
  const taper = (y: number) => (y < 0 ? 1 - 0.3 * (-y / RY) ** 1.5 : 1 - 0.05 * (y / RY) ** 2);
  const skin = (d: V): V => [d[0] * RX * taper(d[1] * RY), d[1] * RY, d[2] * RZ];
  const lift = (x: number, y: number): V => [x, y, RZ * Math.sqrt(Math.max(0.01, 1 - (x / (RX * taper(y))) ** 2 - (y / RY) ** 2))]; // the point of the shell above (x, y)
  const eye = (x: number, y: number) => ((Math.abs(x) - 0.128) / 0.082) ** 2 + ((y - 0.075 + 0.1 * (Math.abs(x) - 0.128)) / 0.04) ** 2;
  const mask: Shape = { area: 1.0, twoSided: true, sample(g) {
    for (;;) { const d = unit.sample(g).n; if (d[2] < EDGE) continue; const p = skin(d); if (eye(p[0], p[1]) < 1) continue; const n: V = [d[0] / RX, d[1] / RY, d[2] / RZ], l = Math.hypot(n[0], n[1], n[2]); return { p, n: [n[0] / l, n[1] / l, n[2] / l] }; }
  } };
  const C: V = [-0.08, 0.5, 0.05], FACE_A: V = [0.42, -0.05, 0.06], FACE_B: V = [-0.4, -0.05, -0.05];
  const worn = (sh: Shape, mat: Parameters<Scene['add']>[1]) => s.add(sh, mat).at(C, FACE_A).then(C, FACE_B);
  worn(mask, { tone: 0.62, shade: 1.3, rough: 0.003, density: 2.2 });
  worn(tube(path((t) => { const a = t * TAU, q = Math.sqrt(1 - EDGE * EDGE); return skin([q * Math.cos(a), q * Math.sin(a), EDGE]); }, 80), 0.008), { tone: 0.1, density: 3 });
  for (const side of [-1, 1]) worn(tube(path((t) => { const a = t * TAU, ex = 0.082 * Math.cos(a), x = side * (0.128 + ex), y = 0.075 - 0.1 * ex + 0.04 * Math.sin(a); return lift(x, y); }, 40), 0.006), { tone: 0.08, density: 4 });

  worn(tube([lift(0, 0.07), [0, -0.02, RZ + 0.035], lift(0, -0.1)], 0.011), { tone: 0.35, density: 3 }); // the ridge of a nose, as plain theatre masks have
  for (const side of [-1, 1]) worn(tube(path((t) => [side * (RX * 0.98 + 0.3 * t), 0.06 - 0.5 * t * t + 0.03 * Math.sin(t * 9), -0.02 - 0.1 * t], 24), 0.006), { tone: 0.3, density: 3 }); // the two ribbons it is tied on with

  // the stem it grows on, the line of the soil, and the seed where stem and roots meet
  const SOIL = -0.27, CROWN: V = [-0.08, SOIL, 0.05];
  s.add(tube(path((t) => [CROWN[0] + 0.03 * Math.sin(t * 3.1), SOIL + t * (C[1] - RY * 0.98 - SOIL), CROWN[2]], 16), 0.013), { tone: 0.12, shade: 1, density: 3 }).at([0, 0, 0]);
  s.add(sheet(3.7, 0.9, (x, z) => 0.012 * Math.sin(x * 7 + z * 5) + 0.008 * Math.sin(x * 17)), { tone: 0.5, rough: 0.008, density: 0.3 }).at([0, SOIL, 0]);
  s.add(dust(1.3, 0.3, 0.3), { tone: 0.8, density: 0.12 }).at([0, SOIL - 0.5, 0]);
  for (let i = 0; i < 9; i++) s.add(ellipsoid(0.03 + 0.03 * s.rand(), 0.02 + 0.015 * s.rand(), 0.03), { tone: 0.6, shade: 1, density: 2 }).at([-1.4 + 2.9 * s.rand(), SOIL - 0.12 - 0.7 * s.rand(), -0.2 + 0.4 * s.rand()]);
  s.add(sphere(0.05), { glow: true, density: 9 }).at(CROWN);

  // the roots: five main ones, each forking twice, wandering as roots do; they reach wider and deeper than the mask
  const root = (p: V, a: number, zd: number, len: number, r: number, forks: number) => {
    const pts: V[] = [p];
    let q = p, ang = a;
    for (let i = 0; i < 7; i++) { ang = Math.max(-1.2, Math.min(1.2, ang + (s.rand() - 0.5) * 0.4)); q = [q[0] + (Math.sin(ang) * len) / 7, q[1] - (Math.cos(ang) * len) / 7, q[2] + (zd * len) / 7]; pts.push(q); }
    s.add(tube(pts, r), { tone: 0.14 + 0.1 * (2 - forks), shade: 1, density: 1.4 + 1.2 * (2 - forks) }).at([0, 0, 0]);
    if (forks > 0) for (const da of [-0.55, 0.5]) root(q, ang + da + (s.rand() - 0.5) * 0.3, zd + (s.rand() - 0.5) * 0.5, len * 0.72, r * 0.6, forks - 1);
  };
  for (const a of [-1.15, -0.58, 0.04, 0.56, 1.12]) root(CROWN, a, (s.rand() - 0.5) * 0.5, 0.42 + 0.12 * Math.abs(a), 0.016, 2);
}
