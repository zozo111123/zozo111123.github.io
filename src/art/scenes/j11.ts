// ChatGPT outperforms humans in emotional awareness evaluations (2023)
// A dome birdcage with no bird in it. Inside hangs a full, carefully graded catalogue of feathers,
// from the smallest down to the longest plume: every nuance of feeling, and nobody on the perch.
import { type Scene, type Shape, type V, TAU, cylinder, sphere, torus, tube, path, sheet } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק את ChatGPT במבחן של מודעות רגשית, והתיאורים שלו דורגו גבוה מאלה של בני אדם. באיור: כלוב ציפורים ריק שבתוכו אוסף מדורג של נוצות, מהקטנה עד הארוכה, ונדנדה שאיש לא יושב עליה.',
    en: 'The study tested ChatGPT on a measure of emotional awareness, and its descriptions were rated above those of people. The picture: an empty birdcage holding a graded collection of feathers, from the smallest to the longest, and a perch with no one on it.',
  };
  const C: V = [0.34, -0.82, 0], R = 0.64, H = 0.9; // cage: centre of the floor, radius, height of the straight wall

  // bars: straight up the wall, then over the dome to the crown
  const bar = tube(path((t) => (t < 0.5 ? [R, t * 2 * H, 0] : [R * Math.cos((t - 0.5) * Math.PI), H + R * Math.sin((t - 0.5) * Math.PI), 0]), 60), 0.006);
  const N = 20;
  for (let i = 0; i < N; i++) s.add(bar, { tone: 0.1, density: 1.5 }).at(C, [(i / N) * TAU + 0.07, 0, 0]);
  for (const [y, r] of [[0, 0.012], [H * 0.5, 0.007], [H, 0.012]]) s.add(torus(R, r), { tone: 0.08, density: 3 }).at([C[0], C[1] + y, C[2]]);
  s.add(cylinder(R * 1.05, 0.07), { tone: 0.45, shade: 1, density: 0.3 }).at([C[0], C[1] - 0.045, C[2]]);
  // crown and carrying ring
  s.add(sphere(0.05), { tone: 0.15, density: 3 }).at([C[0], C[1] + H + R + 0.03, C[2]]);
  s.add(torus(0.085, 0.012), { tone: 0.1, density: 4 }).at([C[0], C[1] + H + R + 0.15, C[2]], [0.5, Math.PI / 2, 0]);

  // a feather drawn barb by barb: one continuous line that leaves the shaft and returns to it
  const feather = (len: number, notch: number): Shape => {
    const n = Math.round(22 + 34 * len), W = 0.115 * Math.pow(len, 0.75), pts: V[] = [[0, -0.2 * len, 0]];
    for (let i = 0; i <= n; i++) {
      const t = i / n, y = t * len, sx = 0.1 * len * t * t;
      const w = W * 2.2 * Math.sqrt(t) * Math.pow(1 - t, 0.8) * (Math.abs(i - notch) < 2 ? 0.45 : 1) + 0.004;
      for (const side of [-1, 1]) {
        const k = side < 0 ? 0.8 : 1, mid: V = [sx + side * 0.6 * w * k, y + 0.3 * w, 0.12 * w], tip: V = [sx + side * w * k, y + 0.85 * w, 0.3 * w];
        pts.push([sx, y, 0], mid, tip, mid);
      }
      pts.push([sx, y, 0]);
    }
    return tube(pts, 0.0022);
  };
  // the catalogue: seven feathers in order of size, standing in the air side by side
  const sizes = [0.2, 0.29, 0.39, 0.5, 0.62, 0.76, 0.92];
  let x = C[0] - 0.56;
  sizes.forEach((len, i) => {
    const u = i / (sizes.length - 1), half = 0.106 * Math.pow(len, 0.75);
    x += half + 0.016;
    const z = 0.26 * Math.sin(u * Math.PI) - 0.1, y = C[1] + 0.13 + 0.035 * i, lean = (u - 0.4) * 0.2;
    s.add(feather(len, Math.round(7 + 10 * s.rand())), { tone: 0.4 - 0.3 * u, density: 1.1 })
      .at([x, y, z], [0.2, 0, -lean])
      .then([x + 0.012, y + 0.015 + 0.05 * u, z], [0.2 + 0.12 * u, 0, -lean - 0.03 - 0.07 * u]);
    x += half + 0.016;
  });

  // the perch: a small swing hanging in the dome, empty, still moving
  const pivot: V = [C[0], C[1] + H + 0.6, C[2] + 0.06], drop = 0.4;
  const hangers = tube([[-0.11, 0, 0], [-0.11, -drop, 0], [-0.11, 0, 0], [0.11, 0, 0], [0.11, -drop, 0]], 0.004);
  s.add(hangers, { tone: 0.1, density: 6 }).at(pivot, [0.45, 0, -0.2]).then(pivot, [0.45, 0, 0.24]);
  s.add(tube([[-0.16, -drop, 0], [0.16, -drop, 0]], 0.014), { glow: true, density: 9 }).at(pivot, [0.45, 0, -0.2]).then(pivot, [0.45, 0, 0.24]);

  // a pale torn strip of ground far behind
  s.add(sheet(3.8, 0.5, (x) => 0.04 * Math.sin(x * 2.7) + 0.02 * Math.sin(x * 6.9)), { tone: 0.74, rough: 0.012, density: 0.16 }).at([0, -0.9, -0.75], [0, 0.5, 0]);
}
