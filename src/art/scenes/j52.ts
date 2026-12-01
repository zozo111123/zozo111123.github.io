// Coping strategies during captivity: a qualitative study on released civilian abductees in Gaza (2025)
// An arch of rough stones with no mortar. Not one of these stones could stay up there alone; each stays
// because it leans on the next. The smallest stone, at the very top, is the one they all close around,
// and the one that locks them. In pose A the stones are loose; in pose B they have drawn tight.
import { type Scene, type V, extrude, sheet, tube, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'המחקר ניתח עדויות של אזרחים ששוחררו מהשבי בעזה, ומצא שהם נשענו על דרכי התמודדות אישיות, כמו שגרה, דמיון ותקווה, ועל קשרים קרובים ותמיכה הדדית, כולל דאגה לילדים. באיור: קשת של אבנים בלי מלט, שעומדת רק מפני שכל אבן נשענת על שכנתה, והאבן הקטנה שבראשה היא זו שכולן נסגרות סביבה.',
    en: 'The study analysed testimonies of civilians released from captivity in Gaza and found that they relied on personal coping, such as routine, imagination and hope, and on close bonds and mutual support, including care for the children. The picture: an arch of stones without mortar that stands only because each stone leans on the next, and the smallest stone, at the top, is the one they all close around.',
  };
  const YAW = 0.42, C: V = [0.02, -0.34, 0], R0 = 0.6, R1 = 0.93, D = 0.34, FLOOR = -0.86;
  const W = (x: number, y: number): V => { const q = rotate([x, y, 0], [YAW, 0, 0]); return [C[0] + q[0], C[1] + q[1], C[2] + q[2]]; };
  // a wedge stone between two angles, with slightly uneven corners, drawn around its own middle
  const stone = (a0: number, a1: number, r0: number, r1: number) => {
    const am = (a0 + a1) / 2, rm = (r0 + r1) / 2, cx = rm * Math.cos(am), cy = rm * Math.sin(am), j = () => (s.rand() - 0.5) * 0.03, pts: [number, number][] = [];
    for (let k = 0; k <= 4; k++) { const a = a0 + ((a1 - a0) * k) / 4, r = r0 + (k % 4 ? 0 : j()); pts.push([r * Math.cos(a) - cx, r * Math.sin(a) - cy]); }
    for (let k = 4; k >= 0; k--) { const a = a0 + ((a1 - a0) * k) / 4, r = r1 + j(); pts.push([r * Math.cos(a) - cx, r * Math.sin(a) - cy]); }
    return { shape: extrude(pts, D), edge: tube([...pts, pts[0]].map(([x, y]) => [x, y, D / 2] as V), 0.006), cx, cy, am };
  };
  // the ring: four stones on each side and the small one on top (angles measured from the right-hand springing)
  const KEY = 0.09, GAP = 0.012, side = (Math.PI / 2 - KEY) / 4;
  const cuts: [number, number, boolean][] = [];
  for (let i = 0; i < 4; i++) cuts.push([i * side + GAP, (i + 1) * side - GAP, false], [Math.PI - (i + 1) * side + GAP, Math.PI - i * side - GAP, false]);
  cuts.forEach(([a0, a1], i) => {
    const st = stone(a0, a1, R0, R1), loose = 0.035 + 0.05 * Math.sin(st.am) ** 2, tilt = (s.rand() - 0.5) * 0.22, tone = 0.2 + 0.3 * s.rand();
    const a = W(st.cx * (1 + loose), st.cy * (1 + loose) + 0.0), b = W(st.cx, st.cy);
    for (const [sh, mat] of [[st.shape, { tone, shade: 1.2, rough: 0.007, density: 1.5 }], [st.edge, { tone: 0.04, rough: 0.004, density: 5 }]] as const) s.add(sh, mat).at([a[0], a[1], a[2] + (i % 2 ? 0.03 : -0.03)], [YAW, 0, tilt]).then(b, [YAW, 0, 0]);
  });
  // the small stone at the top: above its place in pose A, home in pose B
  const key = stone(Math.PI / 2 - KEY + GAP, Math.PI / 2 + KEY - GAP, R0 + 0.06, R1 - 0.05);
  s.add(key.shape, { glow: true, density: 4 }).at(W(key.cx, key.cy + 0.2), [YAW, 0, 0.12]).then(W(key.cx, key.cy), [YAW, 0, 0]);
  // two piers of three blocks each carry the ring down to the ground
  for (const m of [-1, 1]) for (let k = 0; k < 3; k++) {
    const h = (C[1] - FLOOR) / 3, w = R1 - R0 + 0.03, x = m * (R0 + R1) / 2, y = -h * (k + 0.5), j = () => (s.rand() - 0.5) * 0.025;
    const block = extrude([[-w / 2 + j(), -h / 2 + GAP], [w / 2 + j(), -h / 2 + GAP], [w / 2 + j(), h / 2 - GAP], [-w / 2 + j(), h / 2 - GAP]], D);
    for (const [sh, mat] of [[block, { tone: 0.22 + 0.25 * s.rand(), shade: 1.2, rough: 0.007, density: 1.5 }], [tube([[-w / 2, -h / 2 + GAP, D / 2], [w / 2, -h / 2 + GAP, D / 2], [w / 2, h / 2 - GAP, D / 2], [-w / 2, h / 2 - GAP, D / 2], [-w / 2, -h / 2 + GAP, D / 2]], 0.006), { tone: 0.04, rough: 0.004, density: 5 }]] as const) s.add(sh, mat).at(W(x + m * 0.02 * (k === 0 ? 1 : 0), y), [YAW, 0, 0]).then(W(x, y), [YAW, 0, 0]);
  }
  // the ground: a pale worn strip running through the arch
  s.add(sheet(3.8, 1.6, (x, z) => 0.01 * Math.sin(x * 4 + z * 2)), { tone: 0.66, rough: 0.01, density: 0.22 }).at([0, FLOOR - 0.01, 0]);
}
