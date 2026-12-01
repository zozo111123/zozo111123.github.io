// The promise and pitfalls of generative AI (2025)
// A ripe stone fruit, split in two. The promise is the sweet flesh; the pitfall is the hard stone that
// was inside it all along. Whoever bites without looking meets the stone first.
import { type Scene, type V, revolve, disc, ring, ellipsoid, tube, extrude, sheet, bezier } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר עוסק בהבטחה של בינה מלאכותית יוצרת ובמהמורות שבאות איתה. באיור: פרי בשל שנפתח לשניים, ובמרכזו הגלעין הקשה שהיה שם כל הזמן.',
    en: 'The paper considers the promise of generative AI together with the pitfalls that come with it. The picture: a ripe fruit opened in two, and at its centre the hard stone that was there all along.',
  };
  const R = 0.66, bowl: [number, number][] = Array.from({ length: 19 }, (_, i) => [R * Math.sin((i / 18) * Math.PI / 2) * (1 + 0.06 * Math.sin((i / 18) * 3)), -R * Math.cos((i / 18) * Math.PI / 2)]);
  const C: V = [-0.05, -0.12, 0], H = Math.PI / 2;
  // each half: skin outside, pale flesh on the cut face, darker ring near the skin
  const half = (side: 1 | -1, posB: V, yawB: number, tiltB: number) => {
    const a: V = [C[0] - side * 0.012, C[1], C[2]], ra: V = [side * 0.12, 0, side * H], rb: V = [yawB, 0, side * H + tiltB];
    s.add(revolve(bowl), { tone: 0.3, shade: 1.1, density: 1.3, rough: 0.004 }).at(a, ra).then(posB, rb);
    s.add(disc(R * 0.97), { tone: 0.8, shade: 0.4, density: 0.9, rough: 0.008 }).at(a, ra).then(posB, rb);
    s.add(ring(R * 0.86, R), { tone: 0.45, shade: 0.3, density: 1.6 }).at(a, ra).then(posB, rb);
    s.add(ring(0.17, 0.3), { tone: side > 0 ? 0.25 : 0.6, shade: 0.3, density: side > 0 ? 2.4 : 1.2, rough: 0.01 }).at(a, ra).then(posB, rb);
    return { a, ra, posB, rb };
  };
  const left = half(-1, [-0.78, -0.14, 0.1], 0.95, -0.12);
  half(1, [0.78, -0.2, -0.05], -0.8, 0.3);
  // the stone stays in the left half and stands proud of the cut face
  s.add(ellipsoid(0.24, 0.1, 0.17), { glow: true, density: 3, rough: 0.012 }).at(left.a, left.ra).then(left.posB, left.rb);
  // stem and one leaf, on the left half
  const stemA: V = [C[0] - 0.05, C[1] + R * 0.98, C[2]], stemB: V = [left.posB[0] - 0.12, left.posB[1] + R * 0.97, left.posB[2] - 0.1];
  s.add(tube(bezier([0, 0, 0], [0.02, 0.12, 0], [0.08, 0.2, 0], [0.13, 0.3, 0]), 0.018), { tone: 0.1, density: 7 }).at(stemA).then(stemB, [0, 0, 0.25]);
  s.add(extrude([[0, 0], [0.16, 0.13], [0.36, 0.14], [0.5, 0.02], [0.33, -0.09], [0.14, -0.08]], 0.01), { tone: 0.25, shade: 1, density: 2.5 }).at([stemA[0] + 0.07, stemA[1] + 0.16, stemA[2]], [0.4, 0.5, 0.25]).then([stemB[0] + 0.03, stemB[1] + 0.17, stemB[2]], [0.4, 0.5, 0.5]);
  s.add(sheet(3.6, 1.4, (x) => 0.02 * Math.sin(x * 3)), { tone: 0.8, rough: 0.012, density: 0.12 }).at([0, -0.84, -0.1]);
}
