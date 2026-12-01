// Applying language models for suicide prevention: evaluating news article adherence to WHO reporting guidelines (2025)
// Careful measurement. A folded newspaper lies on the table; two checking frames of fifteen windows each,
// one held by a human reviewer and one by a language model, come down over it and settle as one.
import { type Scene, type V, sheet, tube, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אם מודלי שפה יכולים להעריך כתבות חדשותיות על התאבדות לפי הנחיות הסיקור האחראי של ארגון הבריאות העולמי, ומצא הסכמה גבוהה בין הערכותיהם לבין הערכות של סוקרים אנושיים. באיור: עיתון מקופל, ומעליו שתי מסגרות בדיקה של חמישה עשר חלונות שיורדות אליו ומתלכדות.',
    en: 'The study asked whether language models can assess news articles about suicide against the WHO guidelines for responsible reporting, and found strong agreement between their ratings and those of human reviewers. The picture: a folded newspaper, and above it two checking frames of fifteen windows that come down over it and settle into one.',
  };
  const ROT: V = [0.38, 0.72, 0], C: V = [0, -0.3, 0], up = rotate([0, 1, 0], ROT), ax = rotate([1, 0, 0], ROT);
  const lift = (h: number, dx = 0): V => [C[0] + up[0] * h + ax[0] * dx, C[1] + up[1] * h + ax[1] * dx, C[2] + up[2] * h + ax[2] * dx];
  // the newspaper: a few loose leaves folded once, with a soft bulge at the fold
  const fold = (k: number) => (x: number, z: number) => 0.035 * k * Math.exp(-((z + 0.02) ** 2) / 0.012) + 0.006 * Math.sin(x * 5 + k);
  for (let k = 0; k < 4; k++) s.add(sheet(2.3 - k * 0.03, 1.5 - k * 0.02, fold(k)), { tone: 0.66 - k * 0.05, shade: 0.6, rough: 0.006, density: 1.1 }).at(lift(k * 0.014, k * 0.012), ROT);
  // blocks of the page layout: a picture, a headline bar and columns (plain blocks, nothing to read)
  const block = (x: number, z: number, w: number, d: number, tone: number) => s.add(sheet(w, d), { tone, shade: 0.3, density: 3.2 }).at(lift(0.062, 0).map((v, i) => v + ax[i] * x + rotate([0, 0, 1], ROT)[i] * z) as V, ROT);
  block(-0.6, -0.45, 0.8, 0.42, 0.22);
  block(0.5, -0.57, 1.0, 0.1, 0.15);
  for (let i = 0; i < 3; i++) block(0.17 + i * 0.33, -0.3, 0.27, 0.32, 0.45);
  for (let i = 0; i < 6; i++) block(-0.85 + i * 0.34, 0.38, 0.28, 0.5, 0.48);
  // a checking frame: 5 x 3 windows, one window for each of the fifteen criteria
  const GW = 2.0, GD = 1.2, grid = (tone: number, r: number, density: number, hA: number, dxA: number, hB: number) => {
    const lines: V[][] = [];
    for (let i = 0; i <= 5; i++) lines.push([[-GW / 2 + (i * GW) / 5, 0, -GD / 2], [-GW / 2 + (i * GW) / 5, 0, GD / 2]]);
    for (let j = 0; j <= 3; j++) lines.push([[-GW / 2, 0, -GD / 2 + (j * GD) / 3], [GW / 2, 0, -GD / 2 + (j * GD) / 3]]);
    for (const l of lines) s.add(tube(l, r), { tone, density }).at(lift(hA, dxA), [ROT[0] + dxA * 0.25, ROT[1], 0]).then(lift(hB), ROT);
  };
  grid(0.08, 0.012, 5, 0.62, -0.3, 0.12);
  grid(0.5, 0.008, 6, 0.95, 0.28, 0.135);
  // the one window where both frames stop: a passage that needs care
  s.add(sheet(GW / 5 - 0.03, GD / 3 - 0.03), { glow: true, density: 2.5 }).at(lift(0.07, 0).map((v, i) => v + ax[i] * 0.4 + rotate([0, 0, 1], ROT)[i] * 0) as V, ROT);
}
