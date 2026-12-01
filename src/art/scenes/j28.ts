// Bilateral vestibulopathy as the initial presentation of CANVAS (2024)
// A ship coming over the horizon shows its topmost canvas first; the rest of it is already there, below
// the curve of the sea, and arrives later. The first sign of a larger thing: a few sails and a pennant.
import { type Scene, type Shape, type V, TAU, mesh, extrude, tube, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר מתאר מצב שבו פגיעה במערכת שיווי המשקל בשני הצדדים הייתה הסימן הראשון של תסמונת CANVAS, שיתר מרכיביה מתגלים בהמשך. באיור: ספינה עולה מעבר לאופק, וקודם כול רואים רק את המפרשים העליונים שלה.',
    en: 'The paper describes loss of balance function on both sides as the first sign of CANVAS, a syndrome whose other features show themselves later. The picture: a ship rising over the horizon, of which only the topmost sails can be seen at first.',
  };

  // the sea: the top of a very large ball, so the horizon is a curve; short strokes of swell engraved along it
  const RH = 3.1, HOR = -0.52, SEA: V = [0.12, HOR, -0.35], CAP = 0.66;
  const onSea = (phi: number, a: number, lift = 0): V => [(RH + lift) * Math.sin(phi) * Math.cos(a), (RH + lift) * Math.cos(phi) - RH, (RH + lift) * Math.sin(phi) * Math.sin(a)];
  const sea: Shape = { area: TAU * RH * RH * (1 - Math.cos(CAP)), sample(g) { const phi = Math.acos(1 - g() * (1 - Math.cos(CAP))), a = TAU * g(), p = onSea(phi, a); return { p, n: [p[0] / RH, p[1] / RH + 1, p[2] / RH] }; } };
  s.add(sea, { tone: 0.62, shade: 0.5, rough: 0.004, density: 0.2 }).at(SEA);
  const swell = Array.from({ length: 230 }, () => ({ phi: 0.03 + 0.6 * Math.sqrt(s.rand()), a: TAU * s.rand(), len: 0.08 + 0.22 * s.rand() }));
  const waves: Shape = { area: 2.2, sample(g) { const w = swell[Math.floor(g() * swell.length)], p = onSea(w.phi, w.a + (g() * w.len) / (RH * Math.sin(w.phi)), 0.004); return { p, n: [0, 1, 0] }; } };
  s.add(waves, { tone: 0.25, shade: 0 }).at(SEA).then(SEA, [0.02, 0, 0]);

  // the ship, in its own frame: x towards the bow, y up from the waterline, z across the deck
  const K = 1.02, YAW = Math.PI + 0.62, DROP = 0.5 * K, SPECK = 0.015, SHIP: V = [0.12, HOR, -0.35];
  const sail = (w: number, h: number, b: number): Shape => { // a square sail, centred, bellied forwards by b
    const n = 5, pt = (u: number, v: number): V => [b * (1 - (2 * u - 1) ** 2) * (1 - 0.7 * (2 * v - 1) ** 2), (v - 0.5) * h, (u - 0.5) * w * (1.08 - 0.16 * v)], t: V[][] = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = pt(i / n, j / n), c = pt((i + 1) / n, j / n), d = pt((i + 1) / n, (j + 1) / n), e = pt(i / n, (j + 1) / n); t.push([a, c, d], [a, d, e]); }
    return mesh(t);
  };
  // every piece is placed by its own centre q. In pose B the whole ship stands on the horizon. In pose A it is
  // lower by DROP: pieces still above the horizon simply sit lower, pieces below it have not appeared yet
  // (they wait as a speck on the horizon line and grow from there).
  const piece = (sh: Shape, q: V, mat: Parameters<Scene['add']>[1], above: boolean) => {
    const o = rotate([q[0] * K, q[1] * K, q[2] * K], [YAW, 0, 0]), b: V = [SHIP[0] + o[0], SHIP[1] + o[1], SHIP[2] + o[2]];
    if (above) s.add(sh, mat).at([b[0], b[1] - DROP, b[2]], [YAW, 0, 0], K).then(b);
    else s.add(sh, { ...mat, density: (mat?.density ?? 1) * (K / SPECK) ** 2 }).at([b[0], HOR - 0.006, b[2]], [YAW, 0, 0], SPECK).then(b, undefined, K); // the kit hands out dots by size in pose A, so a speck needs its density raised to keep its dots
  };
  const masts: [number, number][] = [[0, 1], [0.37, 0.87], [-0.38, 0.75]]; // main, fore, mizzen: place along the deck, relative height
  for (const [x, m] of masts) {
    const tiers: [number, number, number][] = [[0.33, 0.3, 0.56], [0.64, 0.26, 0.44], [0.9, 0.2, 0.31]]; // centre height, height, width
    for (const [cy, h, w] of tiers) {
      const y = cy * m, above = (cy - h / 2) * m >= 0.5;
      piece(sail(w * m, h * m, 0.07 * m), [x + 0.02, y, 0], { tone: 0.6, shade: 1.2, rough: 0.003, density: 2.2 }, above);
      piece(tube([[0, 0, (-w * m) / 2 - 0.02], [0, 0, (w * m) / 2 + 0.02]], 0.007), [x, y + (h * m) / 2, 0], { tone: 0.1, density: 3.5 }, above); // the yard
    }
    piece(tube([[0, -0.24, 0], [0, 0.24, 0]], 0.012), [x, 0.26, 0], { tone: 0.12, density: 3 }, false);
    piece(tube([[0, 0, 0], [0, 1.08 * m - 0.5, 0]], 0.009), [x, 0.5, 0], { tone: 0.12, density: 3 }, true);
  }
  piece(extrude([[-0.62, 0.2], [-0.54, 0], [0.5, 0], [0.76, 0.18], [0.5, 0.125], [-0.46, 0.125]], 0.2), [0, 0, 0], { tone: 0.14, shade: 1, density: 2 }, false);
  piece(tube([[0, 0, 0], [0.4, 0.17, 0]], 0.008), [0.6, 0.15, 0], { tone: 0.12, density: 3 }, false);
  piece(mesh([[[0, 0, 0], [-0.52, 0.5, 0], [-0.52, 0.02, 0]]]), [0.94, 0.3, 0], { tone: 0.66, shade: 1, rough: 0.003, density: 2 }, false); // the jib
  // the pennant at the very top of the mainmast: the first thing to come over the horizon
  piece(mesh([[[0, 0.035, 0], [0, -0.035, 0], [-0.2, 0, 0.02]]]), [0, 1.1, 0], { glow: true, density: 12 }, true);
}
