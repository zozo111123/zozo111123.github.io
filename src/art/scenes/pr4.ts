// The Relational Amplifier: How Anthropomorphism of Generative AI Backfires for Distressed Users (2026)
// A microphone on a stand is a thing that listens, and the first link of every amplifier. On the wall
// behind it we see what we project onto it: its shadow is a person. While the flame is far away, the
// shadow is the size of company. When the flame comes close, the same shadow grows and looms.
import { type Scene, type Shape, type V, TAU, cylinder, ellipsoid, torus, sphere, tube, extrude, revolve, rect, rotate } from '../kit.ts';

const local = (sh: Shape, off: V, rot: V = [0, 0, 0]): Shape => ({ area: sh.area, twoSided: sh.twoSided, sample(g) { const q = sh.sample(g), p = rotate(q.p, rot); return { p: [p[0] + off[0], p[1] + off[1], p[2] + off[2]], n: rotate(q.n, rot) }; } });

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'המחקר בדק מה קורה כשמייחסים לבינה מלאכותית תכונות אנושיות, ומצא שאצל אנשים במצוקה נמוכה ההאנשה מפחיתה חרדה כלפי הקשר איתה, ואצל אנשים במצוקה גבוהה היא דווקא מגבירה אותה. באיור: מיקרופון על מעמד שהצל שלו על הקיר הוא דמות אדם; כשהלהבה מתקרבת, הדמות גדלה ורוכנת מעליו.',
    en: 'The study examined what happens when people see generative AI as human-like: for those in low distress this eased anxiety about the bond with it, while for those in high distress it made that anxiety worse. The picture: a microphone on a stand whose shadow on the wall is a human figure; as the flame comes closer, the figure grows and looms over it.',
  };

  const FLOOR = -0.7, WALL = -0.9, M: V = [-0.5, FLOOR, 0.3], FOOT: V = [0.78, FLOOR, WALL];
  // the microphone: a heavy round foot, a pole with a clutch, a swivel, and a capsule wrapped in wire bands
  const mic = (sh: Shape, mat: Parameters<Scene['add']>[1]) => s.add(sh, mat).at(M);
  mic(revolve([[0, 0], [0.21, 0], [0.2, 0.025], [0.08, 0.045], [0.03, 0.07]]), { tone: 0.16, shade: 1.1, density: 1.6 });
  mic(tube([[0, 0.05, 0], [0, 0.97, 0]], 0.012), { tone: 0.1, shade: 1, density: 2.4 });
  mic(local(cylinder(0.022, 0.07), [0, 0.52, 0]), { tone: 0.5, density: 3 });
  mic(local(sphere(0.03), [0, 0.985, 0]), { tone: 0.1, density: 3 });
  const HEAD = 1.14, HR = 0.105, HH = 0.15;
  mic(local(ellipsoid(HR, HH, HR), [0, HEAD, 0]), { tone: 0.3, shade: 1.2, density: 1.8 });
  for (const dy of [-0.09, -0.045, 0, 0.045, 0.09]) mic(local(torus(HR * Math.sqrt(1 - (dy / HH) ** 2) * 1.02, 0.005), [0, HEAD + dy, 0]), { tone: 0.06, density: 3.5 });
  for (const a of [0, 1.05, 2.1]) mic(local(tube(Array.from({ length: 41 }, (_, k) => [HR * 1.02 * Math.sin((k * TAU) / 40), HH * 1.02 * Math.cos((k * TAU) / 40), 0] as V), 0.004), [0, HEAD, 0], [a, 0, 0]), { tone: 0.06, density: 3 });

  // what we see in it: the shadow on the wall is a person (a head, shoulders, a body) standing on the shadow of the pole
  const head: [number, number][] = Array.from({ length: 19 }, (_, k) => { const a = -1.2 + (k * (Math.PI + 2.4)) / 18; return [0.105 * Math.cos(a), 1.04 + 0.105 * Math.sin(a)] as [number, number]; });
  const right: [number, number][] = [[0.02, 0], [0.02, 0.5], [0.09, 0.53], [0.15, 0.7], [0.235, 0.84], [0.2, 0.9], [0.05, 0.935]];
  const figure = extrude([...right, ...head, ...right.slice().reverse().map(([x, y]) => [-x, y] as [number, number])], 0.002);
  s.add(figure, { tone: 0.24, shade: 0, rough: 0.012, density: 3.2 }).at(FOOT, [0.1, 0, 0], 1.02).then(FOOT, [0.1, 0, 0.07], 1.72);
  // the shadow of the pole running across the floor from the foot of the stand to the wall
  const d: V = [FOOT[0] - M[0], 0, FOOT[2] - M[2]], len = Math.hypot(d[0], d[2]);
  s.add(tube([[0, 0, 0], [1, 0, 0]], 0.012), { tone: 0.3, shade: 0, rough: 0.004, density: 1.3 }).at([M[0], FLOOR + 0.003, M[2]], [Math.atan2(-d[2], d[0]), 0, 0], len);

  // the flame: far in pose A, close in pose B. It stays on the line from the wall through the microphone.
  const back = (t: number): V => [M[0] - (d[0] / len) * t, FLOOR, M[2] - (d[2] / len) * t];
  const candle = (sh: Shape, mat: Parameters<Scene['add']>[1], lift = 0) => s.add(sh, mat).at([back(0.86)[0], FLOOR + lift, back(0.86)[2]]).then([back(0.4)[0], FLOOR + lift, back(0.4)[2]]);
  candle(cylinder(0.035, 0.16), { tone: 0.78, shade: 0.9, density: 3 }, 0.08);
  candle(revolve([[0, 0], [0.085, 0.004], [0.095, 0.02]]), { tone: 0.2, density: 3 });
  candle(tube([[0, 0, 0], [0, 0.03, 0]], 0.003), { tone: 0.05, density: 8 }, 0.16);
  candle(revolve([[0, 0], [0.022, 0.015], [0.03, 0.045], [0.02, 0.085], [0.006, 0.12], [0, 0.13]]), { glow: true, density: 12 }, 0.185);

  // the room: a wall, and the line where it meets the floor
  s.add(rect(4.6, 2.4), { tone: 0.7, shade: 0.2, rough: 0.006, density: 0.1 }).at([0.3, FLOOR + 1.2, WALL - 0.01]);
  s.add(tube([[-2, 0, 0], [2.6, 0, 0]], 0.004), { tone: 0.35, density: 1.6 }).at([0, FLOOR, WALL]);
}
