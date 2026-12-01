// Editorial: Empowering suicide prevention efforts with generative AI technology (2025)
// A small flame in a six-sided lantern, on a windy night. Two of the glass panes stand open and the
// flame leans; they close, and it stands straight and its light widens. Each pane is one more piece of
// work (assessment, training, less stigma, earlier notice) around something fragile that must stay lit.
import { type Scene, type V, TAU, mesh, tube, cylinder, revolve, dust, torus, sheet, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'מאמר המערכת מציג אסופת מחקרים על האופן שבו בינה מלאכותית יוצרת יכולה לחזק את המאמצים למניעת אובדנות: הערכה מדויקת יותר, הכשרת אנשי מקצוע, הפחתת סטיגמה ואיתור מוקדם. באיור: להבה קטנה בפנס בלילה של רוח, ושתי זגוגיות פתוחות שנסגרות סביבה כדי שהאור יישאר דולק.',
    en: 'The editorial introduces a collection of studies on how generative AI can strengthen suicide prevention efforts: more precise assessment, training of professionals, less stigma and earlier detection. The picture: a small flame in a lantern on a windy night, and two open panes of glass closing around it so the light stays on.',
  };
  const C: V = [0.3, -0.86, 0], YAW = 0.12, y0 = 0.1, y1 = 1.02, r0 = 0.33, r1 = 0.44;
  const hex = (r: number, y: number, i: number): V => [r * Math.cos((i * 60 + 30) * TAU / 360), y, r * Math.sin((i * 60 + 30) * TAU / 360)];
  const ringOf = (r: number, y: number) => Array.from({ length: 7 }, (_, i) => hex(r, y, i));
  const world = (p: V): V => { const q = rotate(p, [YAW, 0, 0]); return [C[0] + q[0], C[1] + q[1], C[2] + q[2]]; };
  const prism = (ra: number, ya: number, rb: number, yb: number) => mesh(Array.from({ length: 6 }, (_, i) => [[hex(ra, ya, i), hex(ra, ya, i + 1), hex(rb, yb, i)], [hex(ra, ya, i + 1), hex(rb, yb, i + 1), hex(rb, yb, i)]]).flat());

  // base, top rim, roof, crown and carrying ring
  s.add(prism(0.4, 0, 0.4, y0), { tone: 0.3, shade: 1 }).at(C, [YAW, 0, 0]);
  s.add(prism(0.4, y0, 0.05, y0), { tone: 0.5, shade: 0.5, density: 0.5 }).at(C, [YAW, 0, 0]);
  s.add(prism(0.47, y1, 0.47, y1 + 0.05), { tone: 0.25, shade: 1 }).at(C, [YAW, 0, 0]);
  s.add(prism(0.5, y1 + 0.05, 0.1, y1 + 0.34), { tone: 0.35, shade: 1.2, density: 0.9 }).at(C, [YAW, 0, 0]);
  s.add(cylinder(0.07, 0.1), { tone: 0.2, density: 2 }).at([C[0], C[1] + y1 + 0.38, C[2]]);
  s.add(torus(0.1, 0.014), { tone: 0.1, density: 4 }).at([C[0], C[1] + y1 + 0.52, C[2]], [0.5, Math.PI / 2, 0]);
  // six corner posts and the edges of the frame
  s.add(tube([...ringOf(r0, y0), ...ringOf(r1, y1).reverse()], 0.01), { tone: 0.05, density: 1.4 }).at(C, [YAW, 0, 0]);
  for (let i = 0; i < 6; i++) s.add(tube([hex(r0, y0, i), hex(r1, y1, i)], 0.012), { tone: 0.03, density: 1.6 }).at(C, [YAW, 0, 0]);

  // the panes: four are shut; the two that face us hang open on their outer posts (A) and close (B)
  for (let i = 0; i < 6; i++) {
    const front = i < 2, h = front ? (i === 0 ? 0 : 2) : i, H = hex(r0, y0, h), rel = (p: V): V => [p[0] - H[0], p[1] - H[1], p[2] - H[2]];
    const a0 = rel(hex(r0, y0, i)), b0 = rel(hex(r0, y0, i + 1)), a1 = rel(hex(r1, y1, i)), b1 = rel(hex(r1, y1, i + 1)), mid = (p: V, q: V): V => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2];
    const open = front ? (i === 0 ? 1.4 : -1.8) : 0;
    s.add(mesh([[a0, b0, b1], [a0, b1, a1]]), { tone: 0.92, shade: 0.4, density: front ? 0.5 : 0.22 }).at(world(H), [YAW + open, 0, 0]).then(world(H), [YAW, 0, 0]);
    s.add(tube([a0, b0, b1, a1, a0, mid(a0, a1), mid(b0, b1)], 0.006), { tone: 0.12, density: front ? 1.2 : 0.5 }).at(world(H), [YAW + open, 0, 0]).then(world(H), [YAW, 0, 0]);
  }

  // candle, flame (leaning in the draught, then upright) and its halo of light
  const wick: V = [C[0], C[1] + y0 + 0.36, C[2]];
  s.add(cylinder(0.075, 0.34), { tone: 0.15, shade: 0.9, density: 1.2 }).at([C[0], C[1] + y0 + 0.17, C[2]]);
  s.add(revolve([[0, 0], [0.04, 0.03], [0.058, 0.09], [0.045, 0.16], [0.02, 0.23], [0, 0.3]]), { glow: true, density: 9 }).at(wick, [0, 0, -0.62], 0.8).then(wick, [0, 0, 0], 1.1);
  s.add(dust(0.2, 0.2, 0.2), { tone: 1, density: 0.8 }).at([wick[0] + 0.07, wick[1] + 0.1, wick[2]], [0, 0, 0], 0.7).then([wick[0], wick[1] + 0.16, wick[2]], [0, 0, 0], 1.5);

  // the wind: thin streaks of dust crossing the night from the left
  for (let k = 0; k < 9; k++) {
    const y = -0.7 + 1.5 * s.rand(), x = -1.5 + 1.1 * s.rand(), z = -0.5 + s.rand();
    s.add(dust(0.22 + 0.2 * s.rand(), 0.004, 0.02), { tone: 0.75, density: 0.5 }).at([x, y, z], [0, 0, 0.06]).then([x + 0.5, y + 0.03, z], [0, 0, 0.06]);
  }
  // the sill it stands on
  s.add(sheet(4, 0.6), { tone: 0.85, density: 0.1, rough: 0.006 }).at([0, -0.865, 0.05]);
}
