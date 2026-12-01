// Comparing AI and Human judges: a pilot study of large language models in criminal sentencing prediction (2026)
// A sentence is a measured length of time. A hand-turned wooden sandglass (the judge) stands beside a
// faceted crystal one (the model), with two repeat runs behind it. Every glass holds the same sand at the
// same level and lets it fall at the same pace; only the clay heap in the model's glass is singled out.
import { type Scene, type V, TAU, cylinder, cone, disc, sphere, tube, revolve, mesh } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'מחקר חלוץ שהשווה עונשים שהציעו מודלי שפה לעונשים שגזרו שופטים בתיקים פליליים אמיתיים, ומצא מתאם חזק ועקביות גבוהה בין הרצות ובין מודלים. באיור: שעון חול מעץ מחורט ולצידו שעוני חול מזוויתיים וזהים, ובכולם אותה כמות חול יורדת באותו קצב.',
    en: 'A pilot study compared sentences proposed by language models with those handed down by judges in real criminal cases, and found a strong correlation and high consistency across runs and models. The picture: a hand-turned wooden sandglass beside identical faceted ones, all holding the same sand, falling at the same pace.',
  };
  const R = 0.29, HB = 0.56; // bulb radius and height
  const bulb: [number, number][] = [[0.022, 0], [0.06, 0.035], [0.17, 0.13], [0.26, 0.26], [R, 0.4], [0.28, 0.5], [0.24, HB]];
  const hex = (r: number, y: number): V[] => Array.from({ length: 6 }, (_, i) => [r * Math.cos((i / 6) * TAU), y, r * Math.sin((i / 6) * TAU)] as V);
  const prism = (r: number, h: number) => { const a = hex(r, -h / 2), b = hex(r, h / 2); return mesh(a.flatMap((p, i) => [[p, a[(i + 1) % 6], b[i]], [a[(i + 1) % 6], b[(i + 1) % 6], b[i]], [[0, -h / 2, 0], p, a[(i + 1) % 6]], [[0, h / 2, 0], b[i], b[(i + 1) % 6]]])); };
  const crystal = (dir: number) => { const a = hex(0.03, 0), b = hex(R * 1.02, dir * HB); return { faces: mesh(a.flatMap((p, i) => [[p, a[(i + 1) % 6], b[i]], [a[(i + 1) % 6], b[(i + 1) % 6], b[i]]])), edges: tube(a.flatMap((p, i) => [p, b[i], b[(i + 1) % 6], b[i], p]), 0.004) }; };

  const glass = (base: V, k: number, faceted: boolean, mark: boolean, yaw: number) => {
    const P = (y: number): V => [base[0], base[1] + y * k, base[2]], plate = 0.06, neck = plate + HB, top = plate + 2 * HB;
    const put = (shape: Parameters<Scene['add']>[0], mat: Parameters<Scene['add']>[1], y: number, rot: V = [yaw, 0, 0]) => s.add(shape, mat).at(P(y), rot, k);
    if (faceted) {
      for (const y of [plate / 2, top + plate / 2]) put(prism(R * 1.3, plate), { tone: 0.16, shade: 1.1 }, y);
      for (const dir of [1, -1]) { const c = crystal(dir); put(c.faces, { tone: 0.55, shade: 1.1, density: 0.5 }, neck); put(c.edges, { tone: 0.08, density: 1.6 }, neck); }
    } else {
      for (const y of [plate / 2, top + plate / 2]) put(cylinder(R * 1.42, plate), { tone: 0.14, shade: 1 }, y);
      put(revolve(bulb), { tone: 0.6, shade: 0.9, density: 0.75 }, neck);
      put(revolve(bulb.map(([r, y]) => [r, -y] as [number, number])), { tone: 0.6, shade: 0.9, density: 0.75 }, neck);
      for (let i = 0; i < 3; i++) { // three turned posts
        const a = (i / 3) * TAU + yaw + 0.5, q = (y: number): V => [base[0] + Math.cos(a) * R * 1.2 * k, base[1] + y * k, base[2] + Math.sin(a) * R * 1.2 * k];
        s.add(cylinder(0.018, 2 * HB), { tone: 0.1, density: 2.5 }).at(q(neck), [0, 0, 0], k);
        for (const y of [plate + 0.1, neck, top - 0.1]) s.add(sphere(0.035), { tone: 0.16, density: 2 }).at(q(y), [0, 0, 0], k);
      }
    }
    // the sand: what is left above shrinks toward the neck, the heap below grows; the same in every glass
    const sandMat = { tone: 0.3, shade: 0.9, density: 1.6 }, ht = 0.3, rt = faceted ? 0.15 : 0.2, hb = 0.19, rb = 0.19, a = 1, b = 0.62, g = 1.26;
    s.add(cone(0.01, rt, ht), sandMat).at(P(neck + ht / 2), [yaw, 0, 0], k * a).then(P(neck + (ht * b) / 2), undefined, k * b);
    s.add(disc(rt), sandMat).at(P(neck + ht), [yaw, 0, 0], k * a).then(P(neck + ht * b), undefined, k * b);
    s.add(cone(rb, 0.005, hb), mark ? { glow: true, density: 5 } : sandMat).at(P(plate + hb / 2), [yaw, 0, 0], k).then(P(plate + (hb * g) / 2), undefined, k * g);
    put(tube([[0, 0, 0], [0, -HB + hb * 0.8, 0]], 0.004), { tone: 0.3, density: 5 }, neck);
  };
  const floor = -0.7;
  glass([-0.9, floor, 0.35], 1.16, false, false, 0.3);
  glass([0.14, floor, 0.3], 1.16, true, true, 0.2);
  glass([0.98, floor, -0.55], 0.98, true, false, 0.2);
  glass([1.54, floor, -1.25], 0.78, true, false, 0.2);
  // a soft patch of shade under each
  for (const [x, z, k] of [[-0.9, 0.35, 1.16], [0.14, 0.3, 1.16], [0.98, -0.55, 0.98], [1.54, -1.25, 0.78]]) s.add(disc(0.62), { tone: 0.5, density: 0.22, rough: 0.004 }).at([x + 0.1 * k, floor - 0.005, z], [0, 0, 0], k);
}
