// The effectiveness of multilingual AI-based simulator for suicide risk assessment training in improving
// self-efficacy among young psychiatrists: a pilot study across twenty languages (2026)
// Twenty doorways stand in one long row, each with a different arch: one way in for every language.
// At the nearest of them a door is being practised: it starts ajar and swings open, hand on the handle.
import { type Scene, type V, tube, extrude, box, sphere, bezier, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק סימולטור בינה מלאכותית שמאפשר לפסיכיאטריות ולפסיכיאטרים צעירים לתרגל הערכת סיכון אובדני בעשרים שפות, ומצא עלייה בתחושת המסוגלות ובנכונות לטפל. באיור: עשרים פתחים בשורה, כל אחד בקשת אחרת, ובקרוב שבהם דלת שמתרגלים לפתוח.',
    en: 'The study tested an AI simulator that lets young psychiatrists practise suicide risk assessment in twenty languages, and found gains in self-efficacy and in willingness to treat. The picture: twenty doorways in a row, each with a different arch, and at the nearest one a door being practised open.',
  };
  // the opening of a doorway, w wide, straight up to h, then one of ten arches
  const arch = (kind: number, w: number, h: number): V[] => {
    const a = w / 2, half = (pts: [number, number][]): V[] => [...pts.map(([x, y]) => [x, y, 0] as V), ...pts.slice(0, -1).reverse().map(([x, y]) => [-x, y, 0] as V)];
    const curve = (f: (t: number) => [number, number], n = 14) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
    const bz = (p: number[][]) => bezier([p[0][0], p[0][1], 0], [p[1][0], p[1][1], 0], [p[2][0], p[2][1], 0], [p[3][0], p[3][1], 0], 14).map((q) => [q[0], q[1]] as [number, number]);
    const top: [number, number][] = [
      () => curve((t) => [-a * Math.cos((t * Math.PI) / 2), h + a * Math.sin((t * Math.PI) / 2)]), // round
      () => curve((t) => [0.5 * a + 1.5 * a * Math.cos(Math.PI - t * 1.231), h + 1.5 * a * Math.sin(Math.PI - t * 1.231)]), // pointed
      () => [[-a, h + 0.2 * a], [0, h + 0.2 * a]] as [number, number][], // flat lintel
      () => curve((t) => [1.12 * a * Math.cos(Math.PI + 0.22 - t * (Math.PI / 2 + 0.22)), h + 0.24 * a + 1.12 * a * Math.sin(Math.PI + 0.22 - t * (Math.PI / 2 + 0.22))]), // horseshoe
      () => [[-a, h], [0, h + a]] as [number, number][], // gable
      () => bz([[-a, h], [-a, h + 0.7 * a], [-0.2 * a, h + 0.6 * a], [0, h + 1.5 * a]]), // ogee
      () => [...curve((t) => [-0.5 * a + 0.5 * a * Math.cos(Math.PI - t * 2.2), h + 0.5 * a * Math.sin(Math.PI - t * 2.2)], 8), ...curve((t) => [0.56 * a * Math.cos(2.5 - t * 0.93), h + 0.55 * a + 0.56 * a * Math.sin(2.5 - t * 0.93)], 8)], // trefoil
      () => curve((t) => [-a * (1 - t), h + 0.36 * a * (1 - (1 - t) * (1 - t))]), // segmental
      () => [[-a, h], [-0.72 * a, h], [-0.72 * a, h + 0.34 * a], [0, h + 0.34 * a]] as [number, number][], // shouldered
      () => bz([[-a, h], [-a, h + 0.62 * a], [-0.5 * a, h + 0.84 * a], [0, h + 0.94 * a]]), // four-centred
    ][kind]();
    return [[-a, 0, 0], ...half(top), [a, 0, 0]];
  };
  const YAW = 0.34, horizon = 0.1, near = -0.76;
  let x = -1.02;
  for (let i = 0; i < 20; i++) {
    const d = Math.pow(1.094, i), k = 1 / d, w = i ? 0.5 + 0.2 * s.rand() : 0.62, h = i ? 0.95 + 0.25 * s.rand() : 1.08;
    const at: V = [x, horizon - (horizon - near) * k, 0.55 - 1.7 * (1 - k)];
    s.add(tube(arch(i % 10, w, h), 0.022), { tone: 0.1 + 0.02 * (i % 4), density: 1.2 }).at(at, [YAW, 0, 0], k);
    s.add(box(w + 0.16, 0.035, 0.2), { tone: 0.45, shade: 0.9, density: 0.5 }).at([at[0], at[1] - 0.018 * k, at[2]], [YAW, 0, 0], k);
    x += (0.25 + 0.09 * s.rand() + (i ? 0 : 0.14)) * k;
  }
  // the practised door: a leaf with a round head hung on the first doorway, ajar (A) then open (B)
  const w = 0.62, h = 1.08, hinge = rotate([-w / 2, 0, 0], [YAW, 0, 0]), H: V = [-1.02 + hinge[0], near, 0.55 + hinge[2]];
  const leaf: [number, number][] = [[0.02, 0.02], [w - 0.02, 0.02], ...Array.from({ length: 21 }, (_, i) => [w / 2 + (w / 2 - 0.02) * Math.cos((i / 20) * Math.PI), h + (w / 2 - 0.02) * Math.sin((i / 20) * Math.PI)] as [number, number])];
  const A = YAW + 0.3, B = YAW + 1.02;
  s.add(extrude(leaf, 0.035), { tone: 0.5, shade: 1.1, density: 0.75 }).at(H, [A, 0, 0]).then(H, [B, 0, 0]);
  for (const y of [0.1, 0.62]) s.add(tube([[0.09, y, 0.02], [w - 0.09, y, 0.02], [w - 0.09, y + 0.42, 0.02], [0.09, y + 0.42, 0.02], [0.09, y, 0.02]], 0.005), { tone: 0.15, density: 2.5 }).at(H, [A, 0, 0]).then(H, [B, 0, 0]);
  const knob = (yaw: number): V => { const p = rotate([w - 0.07, 0.56, 0.05], [yaw, 0, 0]); return [H[0] + p[0], H[1] + p[1], H[2] + p[2]]; };
  s.add(sphere(0.036), { glow: true, density: 10 }).at(knob(A)).then(knob(B));
}
