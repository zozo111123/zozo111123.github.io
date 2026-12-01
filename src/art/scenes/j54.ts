// Large language model performance versus human expert ratings in automated suicide risk assessment (2025)
// Careful measurement. Four worn wooden rulers lie fanned on the table: the four experts. Above them a
// sliding caliper takes the same measure; how true its reading is depends on how its jaw is set.
import { type Scene, type V, box, sphere, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר השווה הערכות סיכון של מודל שפה להערכות של מומחים אנושיים בשיחות מקו סיוע לצעירים, ומצא שהגדרות המודל משפיעות מאוד על מהימנות ההערכה. באיור: ארבעה סרגלי עץ ותיקים, ומעליהם מד זחיח שהדיוק שלו תלוי באופן שבו מכוונים את הלסת שלו.',
    en: 'The study compared a language model’s risk ratings with those of human experts on conversations from a youth helpline, and found that the model’s settings strongly shape how reliable its ratings are. The picture: four worn wooden rulers, and above them a sliding caliper whose accuracy depends on how its jaw is set.',
  };
  // the four expert rulers, fanned flat on the table and running off the frame
  [-0.34, -0.12, 0.1, 0.33].forEach((a, i) => {
    const R: V = [1.45 + a * 0.5, 0, 0.35], c: V = [0.2, -0.66 - 0.02 * i, -0.2 + 0.9 * a];
    s.add(box(0.2, 0.012, 3.6), { tone: 0.6 + 0.05 * (i % 2), shade: 0.8, density: 0.55, rough: 0.004 }).at(c, R);
    for (let k = -14; k <= 14; k++) { const o = rotate([-0.06, 0.01, k * 0.12], R); s.add(box(k % 5 ? 0.05 : 0.08, 0.004, 0.008), { tone: 0.1, density: 9 }).at([c[0] + o[0], c[1] + o[1], c[2] + o[2]], R); }
  });
  // the caliper: beam, fixed jaw, sliding jaw; it stands in the air facing us, a little turned
  const G: V = [-0.25, 0.12, 0.1], O: V = [-0.1, 0.45, 0.3];
  const W = (x: number, y: number, z = 0): V => { const q = rotate([x, y, z], G); return [O[0] + q[0], O[1] + q[1], O[2] + q[2]]; };
  const steel = { tone: 0.2, shade: 1, density: 1.7 };
  s.add(box(2.3, 0.2, 0.035), steel).at(W(0.25, 0), G);
  for (let k = 0; k <= 34; k++) s.add(box(0.008, k % 5 ? 0.05 : 0.09, 0.04), { tone: 0.85, density: 10 }).at(W(-0.72 + k * 0.055, 0.1 - (k % 5 ? 0.025 : 0.045)), G);
  s.add(box(0.13, 0.75, 0.035), steel).at(W(-0.84, -0.28), G); // fixed jaw
  s.add(box(0.1, 0.3, 0.035), steel).at(W(-0.855, 0.24), G);
  const jaw = (x: number): [V, V, V] => [W(x, -0.28), W(x + 0.13, 0), W(x + 0.015, 0.24)];
  const a = jaw(-0.22), b = jaw(-0.47); // loose, then set true against the bead
  s.add(box(0.13, 0.75, 0.035), steel).at(a[0], G).then(b[0], G);
  s.add(box(0.42, 0.3, 0.06), { tone: 0.32, shade: 1, density: 1.8 }).at(a[1], G).then(b[1], G);
  s.add(box(0.1, 0.3, 0.035), steel).at(a[2], G).then(b[2], G);
  // what is being measured: one small bead held between the jaws
  s.add(sphere(0.12), { glow: true, density: 4 }).at(W(-0.655, -0.5, 0));
}
