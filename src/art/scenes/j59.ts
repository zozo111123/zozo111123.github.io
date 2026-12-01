// AI-simulated entrepreneurship under uncertainty: forecasting university-driven capability evolution (2026)
// A kite's frame is literally one vertical stick and one horizontal stick: the two kinds of business
// knowledge universities teach. But what keeps a kite steady in a gusty sky is its tail and the line that
// ties it to people on the ground. This one has a fine frame and almost no tail, so it tips over.
import { type Scene, type V, mesh, tube, sheet, path, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'המחקר בדק בעזרת משקיע מדומה אילו יכולות משקיעים מחפשים אצל יזמים, ומצא העדפה ליכולות פסיכולוגיות וקהילתיות לצד ידע עסקי, בעוד יזמים שנתמכו באקדמיה מדגישים בעיקר ידע מקצועי. באיור: עפיפון עם שלד מוקפד של שני מקלות אבל עם זנב קצר מדי, ולכן הוא מתהפך ברוח.',
    en: 'Using an AI investor simulation, the study found that investors value psychological and community capabilities alongside business knowledge, while academically supported entrepreneurs mostly stress specialised knowledge. The picture: a kite with a carefully built frame of two sticks but too short a tail, tipping over in the wind.',
  };

  // the kite in its own frame: top, right, bottom, left tips and the crossing of the two sticks
  const T: V = [0, 0.62, 0], R: V = [0.5, 0.2, 0], B: V = [0, -0.8, 0], L: V = [-0.5, 0.2, 0], X: V = [0, 0.2, 0], BRIDLE: V = [0, 0.02, 0.34];
  const KA: V = [0.2, 0.27, -0.1], RA: V = [-0.5, -0.32, 0.14], KB: V = [0.5, 0.08, -0.1], RB: V = [-0.62, -0.2, -0.78];
  const world = (p: V, k: V, r: V): V => { const q = rotate(p, r); return [k[0] + q[0], k[1] + q[1], k[2] + q[2]]; };
  const kite = (shape: Parameters<Scene['add']>[0], mat: Parameters<Scene['add']>[1]) => s.add(shape, mat).at(KA, RA).then(KB, RB);

  // the cloth: four panels between the sticks, each one bellied back by the wind
  const quads: [V, V][] = [[T, R], [R, B], [B, L], [L, T]];
  quads.forEach(([p, q], i) => {
    const g: V = [(X[0] + p[0] + q[0]) / 3, (X[1] + p[1] + q[1]) / 3, -0.085];
    kite(mesh([[X, p, g], [p, q, g], [q, X, g]]), { tone: i % 2 ? 0.86 : 0.62, shade: 1.1, rough: 0.004, density: 1 });
  });
  // the frame the school builds so well: the vertical stick and the horizontal stick
  kite(tube([T, B], 0.011), { tone: 0.05, density: 7 });
  kite(tube([L, R], 0.011), { tone: 0.05, density: 7 });
  kite(tube([T, R, B, L, T], 0.004), { tone: 0.2, density: 4 });
  kite(tube([[0, 0.46, 0], BRIDLE, [0, -0.36, 0]], 0.003), { tone: 0.3, density: 6 });

  // the flying line: from the bridle down to someone out of the picture; it re-aims when the kite tips
  const hand: V = [-1.95, -1.25, 0.9];
  const aim = (from: V): [V, number] => { const d: V = [hand[0] - from[0], hand[1] - from[1], hand[2] - from[2]], len = Math.hypot(d[0], d[1], d[2]); return [[Math.atan2(-d[2], d[0]), 0, Math.asin(d[1] / len)], len]; };
  const fa = world(BRIDLE, KA, RA), fb = world(BRIDLE, KB, RB), [ra, la] = aim(fa), [rb, lb] = aim(fb);
  s.add(tube([[0, 0, 0], [1, 0, 0]], 0.0016), { tone: 0.45, density: 1.6 }).at(fa, ra, la).then(fb, rb, lb);

  // the tail: far too short for this sky, two small bows on it; it swings out as the kite goes over
  const ta = world(B, KA, RA), tb = world(B, KB, RB);
  const tail = (t: number): V => [0.2 * t + 0.035 * Math.sin(t * 8), -0.4 * t, -0.08 * t];
  s.add(tube(path(tail, 30), 0.004), { tone: 0.15, density: 7 }).at(ta).then(tb, [0, 0, 0.5]);
  const bow = (c: V) => mesh([[c, [c[0] - 0.05, c[1] + 0.035, c[2]], [c[0] - 0.05, c[1] - 0.035, c[2]]], [c, [c[0] + 0.05, c[1] + 0.035, c[2]], [c[0] + 0.05, c[1] - 0.035, c[2]]]]);
  s.add(bow(tail(0.5)), { tone: 0.5, shade: 0.6, density: 9 }).at(ta).then(tb, [0, 0, 0.5]);
  s.add(bow(tail(1)), { glow: true, density: 14 }).at(ta).then(tb, [0, 0, 0.5]);

  // gusts: a few long broken strokes of wind crossing the sky, and a torn line of far hills
  for (let i = 0; i < 9; i++) {
    const y = -0.55 + 1.5 * s.rand(), x = -1.7 + 2.6 * s.rand(), z = -0.9 + 0.6 * s.rand(), len = 0.35 + 0.5 * s.rand();
    s.add(tube(path((t) => [x + len * t, y + 0.03 * Math.sin(t * 5 + i), z], 20), 0.002), { tone: 0.9, density: 0.8, rough: 0.004 }).at([0, 0, 0]).then([0.1, 0, 0]);
  }
  s.add(sheet(3.8, 0.5, (x) => 0.06 * Math.sin(x * 2.4 + 1) + 0.03 * Math.sin(x * 6.7)), { tone: 0.8, rough: 0.012, density: 0.3 }).at([0, -0.95, -0.8], [0, 0.6, 0]);
}
