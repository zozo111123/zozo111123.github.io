// Beyond human expertise: the promise and limitations of ChatGPT in suicide risk assessment (2023)
// Careful measurement: two thermometers taking the same reading side by side. In pose B both columns
// rise, and one of them stops well short of the other. The clay mark is the level it did not reach.
import { type Scene, type V, box, cylinder, rotate, sphere, torus } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר השווה את הערכות הסיכון האובדני של ChatGPT לאלה של אנשי מקצוע בבריאות הנפש, ומצא שהמודל העריך את הסיכון כנמוך יותר בכל התנאים שנבדקו. באיור: שני מדי חום שמודדים אותו דבר, ואחד מהם נעצר נמוך מהשני.',
    en: 'The study compared ChatGPT\'s assessments of suicide risk with those of mental health professionals, and found that the model rated the risk lower in every condition tested. The picture: two thermometers measuring the same thing, one of which stops lower than the other.',
  };
  const tilt: V = [0.3, 0, -0.5], O: V = [0.12, 0.12, 0];
  const G = (p: V): V => { const r = rotate(p, tilt); return [O[0] + r[0], O[1] + r[1], O[2] + r[2]]; };
  const len = 1.95, base = -0.92, n = 34, seg = 0.06;
  // [offset across, column height in pose A, in pose B]
  const pair: [number, number, number][] = [[-0.27, 0.4, 1.55], [0.27, 0.38, 0.9]];
  pair.forEach(([x, hA, hB], k) => {
    s.add(cylinder(0.085, len, false), { tone: 0.82, shade: 0.9, density: 0.8 }).at(G([x, base + len / 2, 0]), tilt); // the glass
    s.add(sphere(0.085), { tone: 0.82, shade: 0.9, density: 0.6 }).at(G([x, base + len, 0]));
    for (const y of [0.02, len]) s.add(torus(0.085, 0.005), { tone: 0.2, density: 6 }).at(G([x, base + y, 0]), tilt);
    s.add(sphere(0.15), { tone: 0.12, shade: 1.2, density: 2.2 }).at(G([x, base - 0.1, 0])); // the bulb
    for (let i = 0; i < 16; i++) s.add(box(i % 3 ? 0.05 : 0.09, 0.008, 0.008), { tone: 0.1, density: 9 }).at(G([x + (k ? 0.1 : -0.1) + (i % 3 ? 0 : k ? 0.02 : -0.02), base + 0.3 + i * 0.1, 0.07]), tilt);
    for (let i = 0; i < n; i++) s.add(cylinder(0.026, seg), { tone: 0.1, shade: 1, density: 3 }).at(G([x, base + ((i + 0.5) * hA) / n, 0]), tilt).then(G([x, base + ((i + 0.5) * hB) / n, 0]));
  });
  // the level the first column reaches, marked across both
  s.add(box(1.0, 0.012, 0.012), { glow: true, density: 9 }).at(G([0, base + pair[0][1], 0.09]), tilt).then(G([0, base + pair[0][2], 0.09]));
}
