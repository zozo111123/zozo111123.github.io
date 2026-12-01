// CanvasHero: The Role of Artificial Intelligence in Cultivating Resilience Among Children and Youth
// Using the 6-Part Story Method in Mass War Trauma (2025)
// Six loose drawing sheets, each holding a broken piece of one crayon line. When the sheets fall into a
// row the pieces join: a hero, a mission, a helper, a thorny obstacle, a way of coping, a calm ending.
// (The drawing is all figures and shapes: nothing in it is a letter or a number.)
// The story runs from the far right towards us (the way Hebrew is read) and ends at the crayon's tip.
import { type Scene, type V, TAU, rect, tube, cone, cylinder, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר עוסק בשימוש בבינה מלאכותית כדי לחזק חוסן אצל ילדים ונוער בזמן מלחמה, בעזרת שיטת הסיפור בשישה חלקים. באיור: שישה דפי ציור מתיישרים לשורה, וקו אחד של צבע עובר דרך כולם והופך לסיפור.',
    en: 'The paper is about using AI to cultivate resilience in children and youth during war, through the six-part story method. The picture: six drawing sheets fall into a row, and one crayon line runs through them all and becomes a story.',
  };

  // the line, drawn along the whole strip: X runs 0..6 sheets, v is height on the sheet
  const S = 0.56, P: [number, number][] = [];
  const to = (...q: [number, number][]) => { for (const [x, v] of q) { const [x0, v0] = P[P.length - 1] ?? [x, v], n = Math.max(1, Math.round(Math.hypot((x - x0) * S, v - v0) / 0.012)); for (let k = 1; k <= n; k++) P.push([x0 + ((x - x0) * k) / n, v0 + ((v - v0) * k) / n]); } };
  const loop = (cx: number, cv: number, r: number, a0: number, turns: number, shrink = 1) => { const n = Math.round(40 * Math.abs(turns)); for (let k = 0; k <= n; k++) { const a = a0 + (turns * TAU * k) / n, q = r * (1 - (1 - shrink) * (k / n)); P.push([cx + (q * Math.cos(a)) / S, cv + q * Math.sin(a)]); } };
  const pawn = (x: number, b: number) => { to([x - 0.2, b], [x, b + 0.17]); loop(x, b + 0.235, 0.065, -TAU / 4, 1); to([x + 0.2, b]); }; // a small figure: a body and a head, without lifting the crayon
  P.push([0.12, -0.15]);
  to([0.28, -0.15]); pawn(0.5, -0.15); to([1.0, -0.12]);                                                      // 1 a hero
  to([1.5, -0.03], [1.68, 0.09], [1.5, 0.21], [1.32, 0.09], [1.5, -0.03], [2.0, 0]);                           // 2 a mission: something precious to reach
  to([2.1, 0]); pawn(2.31, 0); pawn(2.71, 0); to([3.0, 0]);                                                   // 3 a helper: now there are two
  to([3.22, 0]); for (let k = 0; k <= 16; k++) { const a = Math.PI - (k / 16) * TAU, r = k % 2 ? 0.25 + 0.06 * Math.sin(k * 2.3) : 0.09; to([3.5 + (r * Math.cos(a) + 0.09 * (k ? 1 : 0)) / S * 0.62, 0.04 + r * Math.sin(a)]); } to([3.8, 0], [4.0, 0]); // 4 the obstacle: a thorny burr the line has to go round
  for (let k = 1; k <= 60; k++) { const t = k / 60; P.push([4 + t, 0.16 * Math.sin(t * TAU * 2.5) * (1 - t) ** 1.2]); } // 5 coping: the shaking settles
  to([5.2, 0.01], [5.52, 0.1]); loop(5.52 - 0.1 / S, 0.1, 0.1, 0, 2.25, 0.25);                               // 6 an ending: the line curls into a small sun

  // the six sheets: aligned in pose B, scattered in pose A (the fourth, the obstacle, furthest out of line)
  const YAW = 0.47, C: V = [0.3, 0.02, -0.05], W = 0.535, H = 0.8;
  const off: [number, number, number, number][] = [[0.07, -0.1, -0.2, 0.06], [-0.13, 0.09, 0.15, -0.05], [0.1, 0.05, -0.1, 0.1], [0.3, -0.33, 0.3, -0.12], [-0.12, 0.12, -0.18, 0.05], [0.05, -0.07, 0.12, 0]]; // dy, roll, dyaw, dz
  const pose = (i: number, scattered: boolean): [V, V] => {
    const d = (2.5 - i) * S, o = scattered ? off[i] : [0, 0, 0, 0];
    return [[C[0] + d * Math.cos(YAW), C[1] + o[0], C[2] - d * Math.sin(YAW) + o[3]], [YAW + o[2], 0, o[1]]];
  };
  for (let i = 0; i < 6; i++) {
    const [pa, ra] = pose(i, true), [pb, rb] = pose(i, false);
    s.add(rect(W, H), { tone: 0.8, shade: 0.5, rough: 0.006, density: 0.55 }).at(pa, ra).then(pb, rb);
    s.add(tube([[-W / 2, -H / 2, 0], [W / 2, -H / 2, 0], [W / 2, H / 2, 0], [-W / 2, H / 2, 0], [-W / 2, -H / 2, 0]], 0.0025), { tone: 0.45, density: 2.2 }).at(pa, ra).then(pb, rb);
    const piece: V[] = P.filter(([x]) => Math.min(5, Math.floor(x)) === i).map(([x, v]) => [-(x - i - 0.5) * S, v, 0.006]);
    s.add(tube(piece, 0.009), { tone: 0.1, rough: 0.003, density: 2.6 }).at(pa, ra).then(pb, rb);
  }

  // the crayon, resting where the line ends on the nearest sheet; its tip is the point of the picture
  const end = P[P.length - 1], tip = (scattered: boolean): V => { const [p, r] = pose(5, scattered), q = rotate([-(end[0] - 5.5) * S, end[1], 0.012], r); return [p[0] + q[0], p[1] + q[1], p[2] + q[2]]; };
  const lean: V = [0.3, 0.75, 0.5], leanA: V = [0.3, 0.75, 0.38];
  const along = (base: V, r: V, h: number): V => { const a = rotate([0, h, 0], r); return [base[0] + a[0], base[1] + a[1], base[2] + a[2]]; };
  const crayon = (sh: Parameters<Scene['add']>[0], mat: Parameters<Scene['add']>[1], h: number) => s.add(sh, mat).at(along(tip(true), leanA, h), leanA).then(along(tip(false), lean, h), lean);
  crayon(cone(0.004, 0.045, 0.1), { glow: true, density: 9 }, 0.05);
  crayon(cylinder(0.045, 0.5), { tone: 0.22, shade: 1, density: 2 }, 0.35);
  crayon(cylinder(0.0465, 0.26, false), { tone: 0.72, shade: 0.8, density: 3 }, 0.36);
}
