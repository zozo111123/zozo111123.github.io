// Transforming Perceptions: Exploring the Multifaceted Potential of Generative AI for People With Cognitive Disabilities (2025)
// Nothing is wrong with the plug, and nothing is wrong with the wall: they were made to different
// standards. A small travel adapter between them is all it takes for the current to flow.
import { type Scene, type V, box, cylinder, disc, tube, bezier, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'מאמר עיוני על האופן שבו בינה מלאכותית יוצרת יכולה לשנות את התפיסה של מוגבלות קוגניטיבית: גם מראה שמשקפת הטיות חברתיות, וגם שותפה שמסייעת בחיי היומיום. באיור: תקע ושקע שנבנו לפי תקנים שונים, ומתאם קטן שמחבר ביניהם.',
    en: 'A theoretical paper on how generative AI could change the way cognitive disability is perceived: both a mirror that reflects social biases and a partner that assists in daily life. The picture: a plug and a socket built to different standards, and a small adapter that joins them.',
  };
  const G: V = [0.5, 0, 0];
  const W = (x: number, y: number, z = 0): V => { const q = rotate([x, y, z], G); return [q[0], q[1], q[2]]; };
  const Zx: V = [G[0], 0, Math.PI / 2]; // cylinders lying along the travel axis (x)
  // the wall with its socket: a big plate cropped by the left edge, two round holes
  s.add(box(0.06, 2.6, 2.4), { tone: 0.72, shade: 0.7, density: 0.5, rough: 0.008 }).at(W(-1.2, 0, 0), G);
  s.add(box(0.05, 0.95, 0.95), { tone: 0.35, shade: 0.9, density: 1.6 }).at(W(-1.15, 0, 0), G);
  for (const z of [-0.17, 0.17]) s.add(disc(0.075), { tone: 0.02, density: 8 }).at(W(-1.12, 0, z), Zx);
  // the adapter: a small block with two round pins towards the wall and three flat slots towards the plug
  const ad = (x: number) => ({ body: W(x, 0, 0), pins: [-0.17, 0.17].map((z) => W(x - 0.27, 0, z)) });
  const a = ad(-0.45), b = ad(-0.8);
  s.add(box(0.3, 0.5, 0.56), { glow: true, density: 2.6 }).at(a.body, G).then(b.body, G);
  a.pins.forEach((p, i) => s.add(cylinder(0.05, 0.26), { tone: 0.1, shade: 1, density: 5 }).at(p, Zx).then(b.pins[i], Zx));
  // the plug: a rounded body, three flat prongs, and a cable that curls away to the right
  const plug = (x: number) => ({ body: W(x, 0, 0), prongs: [[0.13, -0.16], [0.13, 0.16], [-0.15, 0]].map(([y, z]) => W(x - 0.38, y, z)) });
  const pa = plug(0.72), pb = plug(-0.25);
  s.add(cylinder(0.3, 0.5), { tone: 0.22, shade: 1.1, density: 1.6 }).at(pa.body, Zx).then(pb.body, Zx);
  pa.prongs.forEach((p, i) => s.add(box(0.28, i === 2 ? 0.16 : 0.035, i === 2 ? 0.035 : 0.16), { tone: 0.08, shade: 0.9, density: 6 }).at(p, G).then(pb.prongs[i], G));
  const cable = bezier([0.25, 0, 0], [0.9, 0, 0], [0.7, -0.9, 0.5], [1.6, -1.15, 0.9]).map((p) => W(p[0], p[1], p[2]));
  s.add(tube(cable, 0.05), { tone: 0.2, shade: 1, density: 2.2 }).at(pa.body).then(pb.body);
}
