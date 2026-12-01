// Assessing prognosis in depression: comparing perspectives of AI models, mental health professionals and the general public (2024)
// A prognosis is a forecast. Four weather vanes stand in the same wind: three point the same way,
// and one keeps its back turned to them. In pose B the wind shifts, the three turn together, the fourth does not.
import { type Scene, type V, cylinder, extrude, sphere, tube } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר השווה תחזיות להחלמה מדיכאון: רוב מודלי הבינה המלאכותית היו קרובים להערכות של אנשי מקצוע ושל הציבור, ואחד מהם היה פסימי מהם באופן מובהק. באיור: ארבע שבשבות באותה רוח, שלוש פונות לאותו כיוון ואחת מפנה להן את הגב.',
    en: 'The study compared forecasts of recovery from depression: most AI models were close to the views of professionals and the public, and one was distinctly more pessimistic. The picture: four weather vanes in the same wind, three pointing the same way and one with its back turned to them.',
  };
  const arrow: [number, number][] = [[0.42, 0], [0.24, 0.085], [0.24, 0.02], [-0.2, 0.02], [-0.3, 0.1], [-0.42, 0.1], [-0.34, 0], [-0.42, -0.1], [-0.3, -0.1], [-0.2, -0.02], [0.24, -0.02], [0.24, -0.085]];
  // [x, z, height of the pole top, size, heading in pose A, heading in pose B]
  const vanes: [number, number, number, number, number, number][] = [[-1.0, 0.5, 0.42, 1.25, 0.5, -0.4], [-0.25, -0.1, 0.6, 1, 0.56, -0.34], [0.42, -0.6, 0.38, 0.85, 0.45, -0.45], [1.02, 0.15, 0.2, 1.1, Math.PI + 0.25, Math.PI + 0.32]];
  vanes.forEach(([x, z, top, k, a, b], i) => {
    const odd = i === 3;
    s.add(cylinder(0.018 * k, top + 1.1), { tone: 0.22, shade: 1, density: 3 }).at([x, (top - 1.1) / 2, z]);
    // the fixed cross below the arrow, with a knob at each end
    for (const r of [0, Math.PI / 2]) s.add(tube([[-0.2 * k, 0, 0], [0.2 * k, 0, 0]], 0.008), { tone: 0.2, density: 7 }).at([x, top - 0.28 * k, z], [r + 0.4, 0, 0]);
    for (let q = 0; q < 4; q++) s.add(sphere(0.022 * k), { tone: 0.15, density: 5 }).at([x + 0.2 * k * Math.cos(q * 1.5708 + 0.4), top - 0.28 * k, z - 0.2 * k * Math.sin(q * 1.5708 + 0.4)]);
    s.add(sphere(0.03 * k), { tone: 0.15, shade: 1, density: 5 }).at([x, top + 0.07 * k, z]);
    s.add(extrude(arrow, 0.012), { tone: odd ? 0.1 : 0.34, shade: 0.9, density: 3.2 }).at([x, top, z], [a, 0, 0], k).then([x, top, z], [b, 0, 0]);
    if (odd) { const tip = (h: number): V => [x + 0.42 * k * Math.cos(h), top, z - 0.42 * k * Math.sin(h)]; s.add(sphere(0.035), { glow: true, density: 10 }).at(tip(a)).then(tip(b)); }
  });
  // a low line of ground, far behind
  s.add(cylinder(0.004, 3.6), { tone: 0.5, density: 6 }).at([0, -0.72, -0.8], [0, 0, Math.PI / 2]);
}
