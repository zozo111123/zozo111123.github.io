// Breaking bad news with reflective AI virtual experience (BRAVE): development and evaluation of a
// generative AI-based simulation tool (2026)
// Bad news cannot be made lighter. What can be practised is how it is set down. A heavy stone is lowered,
// slowly, onto a cushion that already holds a hollow for it; the polished floor reflects the whole act.
import { type Scene, type Shape, type V, sheet, ellipsoid, tube, path, rotate, TAU } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר פיתח ובחן סימולטור שבו סטודנטים לרפואה מתרגלים מסירת בשורה קשה למטופל וירטואלי, ואחר כך מתבוננים בשיחה ומקבלים משוב אישי. באיור: אבן כבדה שמונחת לאט על כרית שהוכנה בשבילה, והרצפה המבריקה משקפת את הרגע.',
    en: 'The study developed and evaluated a simulator in which medical students practise breaking bad news to a virtual patient, then reflect on the conversation and receive personal feedback. The picture: a heavy stone being set down slowly on a cushion made ready for it, with the polished floor reflecting the moment.',
  };

  // the stone: a lumpy boulder; lump(d) is its radius factor in direction d, so the pale vein can follow the same surface
  const RX = 0.6, RY = 0.47, RZ = 0.52;
  const lump = (d: V) => 1 + 0.09 * Math.sin(3.1 * d[0] + 0.5) * Math.sin(2.7 * d[1] + 1.2) + 0.06 * Math.sin(5.3 * d[2] + 2.1 * d[0]) + 0.04 * Math.sin(7 * d[1] - 3 * d[2]);
  const at = (d: V, k = 1): V => { const r = lump(d) * k; return [d[0] * RX * r, d[1] * RY * r, d[2] * RZ * r]; };
  const unit = ellipsoid(1, 1, 1);
  const rock = (flip: 1 | -1): Shape => ({ area: ellipsoid(RX, RY, RZ).area, sample(g) { const d = unit.sample(g).n, p = at(d); return { p: [p[0], p[1] * flip, p[2]], n: [d[0] / RX, (d[1] / RY) * flip, d[2] / RZ] }; } });
  const vein = (flip: 1 | -1, lat: number, k: number) => tube(path((t) => { const a = -0.4 + t * 3.6, y = lat + 0.22 * Math.sin(a * 1.7 + k), c = Math.sqrt(1 - y * y), p = at([c * Math.cos(a), y, c * Math.sin(a)], 1.003); return [p[0], p[1] * flip, p[2]] as V; }, 60), 0.004);

  // the cushion: two sheets pinched together at the seam, domed like a full pillow, with a hollow pressed into the top
  const CW = 2.1, CD = 1.4, T = 0.3, HX = 0.05;
  const puff = (x: number, z: number) => Math.sqrt(Math.max(0, 1 - (2 * x / CW) ** 2) * Math.max(0, 1 - (2 * z / CD) ** 2)) ** 0.8;
  const top = (x: number, z: number) => T * puff(x, z) - 0.17 * Math.exp(-(((x - HX) / 0.5) ** 2 + (z / 0.45) ** 2));
  // a pillow is narrower in the middle of each side than at its corners: bow() pulls the edges in
  const bow = (p: V): V => [p[0] * (1 - 0.1 * (1 - (2 * p[2] / CD) ** 2)), p[1], p[2] * (1 - 0.12 * (1 - (2 * p[0] / CW) ** 2))];
  const bowed = (sh: Shape): Shape => ({ area: sh.area, twoSided: true, sample(g) { const q = sh.sample(g); return { p: bow(q.p), n: q.n }; } });
  const seam: V[] = path((t) => { const a = t * TAU, c = Math.cos(a), q = Math.sin(a), m = Math.max(Math.abs(c), Math.abs(q)); return bow([(c / m) * CW / 2, 0, (q / m) * CD / 2]); }, 120);

  // the cushion leans a little towards us so its top can be seen; everything is drawn twice, the second time mirrored in the floor
  const FLOOR = -0.6, CC: V = [0, FLOOR + 0.24, 0], YAW = -0.3, LEAN = 0.24;
  const hollow = rotate(bow([HX, top(HX, 0), 0]), [YAW, LEAN, 0]), rest: V = [CC[0] + hollow[0], CC[1] + hollow[1], CC[2] + hollow[2]];
  const stoneB: V = [rest[0], rest[1] + RY * 0.9, rest[2]], stoneA: V = [stoneB[0], stoneB[1] + 0.27, stoneB[2]];
  const mirror = (p: V): V => [p[0], 2 * FLOOR - p[1], p[2]];

  for (const flip of [1, -1] as const) {
    const real = flip === 1, m = (p: V) => (real ? p : mirror(p)), fade = real ? 1 : 0.22, pale = real ? 0 : 0.4, rot: V = [YAW, flip * LEAN, 0];
    // the cushion and its piped seam
    s.add(bowed(sheet(CW, CD, (x, z) => flip * top(x, z))), { tone: Math.min(0.9, 0.56 + pale * 0.7), shade: 1.1, rough: 0.004, density: 1.5 * fade }).at(m(CC), rot);
    s.add(bowed(sheet(CW, CD, (x, z) => -flip * 0.6 * T * puff(x, z))), { tone: Math.min(0.9, 0.4 + pale), shade: 0.9, rough: 0.004, density: 0.9 * fade }).at(m(CC), rot);
    s.add(tube(seam, 0.006), { tone: 0.3 + pale, density: 2.2 * fade }).at(m(CC), rot);
    // quilting lines that follow the surface, so the dome and the hollow can be read like an engraving
    if (real) for (let i = -3; i <= 3; i++) {
      s.add(tube(path((u) => bow([(u - 0.5) * CW * 0.98, top((u - 0.5) * CW * 0.98, i * 0.19) + 0.003, i * 0.19]), 70), 0.003), { tone: 0.3, density: 1.3 }).at(CC, rot);
      s.add(tube(path((u) => bow([i * 0.3, top(i * 0.3, (u - 0.5) * CD * 0.98) + 0.003, (u - 0.5) * CD * 0.98]), 70), 0.003), { tone: 0.3, density: 1.3 }).at(CC, rot);
    }
    // the stone, coming down; in the floor its reflection rises to meet it
    s.add(rock(flip), { tone: 0.1 + pale * 1.4, shade: 0.95, rough: 0.006, density: 1.7 * fade }).at(m(stoneA), [0.5, 0, 0]).then(m(stoneB), [0.56, 0, 0]);
    s.add(vein(flip, 0.18, 0), { tone: 0.82, density: 5 * fade }).at(m(stoneA), [0.5, 0, 0]).then(m(stoneB), [0.56, 0, 0]);
    s.add(vein(flip, -0.3, 2), { tone: 0.7, density: 3 * fade }).at(m(stoneA), [0.5, 0, 0]).then(m(stoneB), [0.56, 0, 0]);
  }
  // the point of the picture: the soft place kept ready, exactly where the weight will rest
  s.add(ellipsoid(0.075, 0.024, 0.075), { glow: true, density: 9 }).at([rest[0], rest[1] + 0.025, rest[2]], [YAW, LEAN, 0]);
}
