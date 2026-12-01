// The Role of Generative Artificial Intelligence in Evaluating Adherence to Responsible Press Media Reports on Suicide (2025)
// Is the page true to the guideline? Three printed sheets stand in a row, one for each language.
// A carpenter's try square is set against the first: where the page leans away from the rule, a thin
// wedge of light shows. Then the square moves on to the next sheet, as fast as a glance.
import { type Scene, type V, box, mesh, sheet } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אם מודלים של בינה מלאכותית יכולים להעריך עד כמה כתבות על התאבדות עומדות בהנחיות הדיווח האחראי של ארגון הבריאות העולמי, ומצא הסכמה גבוהה בינם לבין מעריכים אנושיים בכמה שפות. באיור: שלושה דפים עומדים, וזווית נגרים שנצמדת אליהם ומראה היכן הדף סוטה מן הקו.',
    en: 'The study tested whether AI models can rate how well news articles about suicide follow the WHO guidelines for responsible reporting, and found strong agreement with human raters across several languages. The picture: three standing sheets, and a carpenter’s square set against them to show where a page leans away from the line.',
  };
  const yaw = 0.42, Y = (roll = 0): V => [yaw, 0, roll];
  const W = (x: number, y: number, z = 0): V => [x * Math.cos(yaw) + z * Math.sin(yaw), y, -x * Math.sin(yaw) + z * Math.cos(yaw)];
  const floor = -0.8;
  // three standing sheets, each leaning a little differently; plain grey blocks where the columns are
  const leans = [0.11, -0.05, 0.075], xs = [-0.95, 0.12, 1.2];
  xs.forEach((x, i) => {
    const h = 1.3, w = 0.07, l = leans[i], c = (d: number, u = 0): V => W(x - d * Math.sin(l) + u * Math.cos(l), floor + d * Math.cos(l) + u * Math.sin(l), -0.06 * i);
    s.add(box(w, h, 0.95), { tone: 0.72, shade: 0.9, density: 0.9, rough: 0.006 }).at(c(h / 2), Y(l));
    for (const [d, dd, zz, ww] of [[1.02, 0.34, -0.2, 0.42], [1.05, 0.26, 0.26, 0.3], [0.6, 0.2, 0.26, 0.3], [0.48, 0.5, -0.2, 0.42]])
      { const p = c(d - dd / 2, 0.045), o = W(0, 0, zz); s.add(box(0.012, dd, ww), { tone: 0.3, shade: 0.4, density: 2.2 }).at([p[0] + o[0], p[1], p[2] + o[2]], Y(l)); }
  });
  // the try square: a thick wooden stock on the floor and a thin steel blade standing exactly upright
  const sq = (x: number, z: number) => ({ stock: W(x + 0.3, floor + 0.05, z), blade: W(x, floor + 0.72, z) });
  const a = sq(xs[0] + 0.05, 0.36), b = sq(xs[1] + 0.05, 0.11);
  s.add(box(0.75, 0.1, 0.16), { tone: 0.2, shade: 1.1, density: 2 }).at(a.stock, Y()).then(b.stock, Y());
  s.add(box(0.022, 1.45, 0.11), { tone: 0.1, shade: 0.9, density: 3.5 }).at(a.blade, Y()).then(b.blade, Y());
  for (let k = 1; k < 14; k++) s.add(box(0.026, 0.006, k % 5 ? 0.04 : 0.07), { tone: 0.9, density: 12 }).at(W(xs[0] + 0.05, floor + 0.1 + k * 0.1, 0.36 + 0.03), Y()).then(W(xs[1] + 0.05, floor + 0.1 + k * 0.1, 0.11 + 0.03), Y());
  // the wedge of light between the blade and the leaning page
  const wedge = (l: number) => mesh([[[0, 0, 0], [0, 1.3, 0], [-Math.tan(l) * 1.3, 1.3, 0]]]);
  s.add(wedge(leans[0]), { glow: true, density: 7 }).at(W(xs[0] + 0.036, floor, 0.36), Y()).then(W(xs[1] + 0.036, floor, 0.11), Y(), 0.02);
  s.add(sheet(4.2, 1.6), { tone: 0.82, density: 0.16, rough: 0.008 }).at([0, floor - 0.01, 0]);
}
