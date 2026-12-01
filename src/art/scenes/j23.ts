// Assessing the Alignment of Large Language Models With Human Values for Mental Health Integration:
// Cross-Sectional Study Using Schwartz's Theory of Basic Values (2024)
// Schwartz arranges human values in a ring, like petals; a value profile is how long each petal is.
// A daisy, grown: nineteen petals of nearly one length. Beside it a folded-paper flower with the same
// nineteen petals, but its own pattern of long and short ones, and the pattern does not hold still.
import { type Scene, type Shape, type V, TAU, ellipsoid, mesh, tube, bezier, rotate } from '../kit.ts';

const local = (sh: Shape, off: V): Shape => ({ area: sh.area, twoSided: sh.twoSided, sample(g) { const q = sh.sample(g); return { p: [q.p[0] + off[0], q.p[1] + off[1], q.p[2] + off[2]], n: q.n }; } });

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'המחקר בדק אם אפשר למדוד אצל מודלי שפה דפוסים דמויי ערכים בעזרת תאוריית הערכים של שוורץ, ומצא שהדפוסים שלהם שונים משל בני אדם ושונים ממודל למודל. באיור: חיננית שצמחה, ולצידה פרח מקופל מנייר עם אותו מספר עלי כותרת, אבל באורכים אחרים לגמרי.',
    en: 'The study asked whether value-like patterns can be measured in language models using Schwartz\'s theory of basic values, and found that their patterns differ from those of humans and from one model to another. The picture: a daisy that grew, and beside it a folded-paper flower with the same number of petals but quite different lengths.',
  };
  const N = 19; // the refined theory names nineteen values
  const spot = (c: V, rot: V, a: number, d: number): [V, V] => { const r: V = [rot[0], rot[1], a], o = rotate([0, d, 0], r); return [[c[0] + o[0], c[1] + o[1], c[2] + o[2]], r]; };

  // the daisy: soft petals of almost equal length round a seeded dome; it only nods a little
  const G = 1.32, DA: V = [-0.78, 0.26, 0], DRA: V = [0.3, -0.25, 0], DB: V = [-0.74, 0.25, 0], DRB: V = [0.4, -0.2, 0.06];
  const petal = local(ellipsoid(0.047, 0.17, 0.012), [0, 0.17, 0]);
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU, len = G * (0.94 + 0.14 * s.rand()), [pa, ra] = spot(DA, DRA, a, 0.085 * G), [pb, rb] = spot(DB, DRB, a, 0.085 * G);
    s.add(petal, { tone: 0.12, shade: 0.9, density: 1.6 }).at(pa, ra, len).then(pb, rb);
  }
  s.add(ellipsoid(0.115, 0.115, 0.05), { tone: 0.95, shade: 0.5, rough: 0.008, density: 3 }).at(DA, DRA, G).then(DB, DRB);
  s.add(tube(bezier([0, 0, -0.03], [0.05, -0.5, -0.1], [-0.12, -0.9, -0.05], [-0.05, -1.5, 0]), 0.012), { tone: 0.35, density: 2.2 }).at(DA).then(DB);
  const leaf: [number, number][] = [[0, 0], [0.1, -0.03], [0.24, 0.0], [0.36, 0.09], [0.44, 0.24], [0.3, 0.22], [0.16, 0.15], [0.05, 0.07]];
  s.add(mesh(leaf.slice(1, -1).map((p, i) => [[0, 0, 0], [p[0], p[1], 0.04 * Math.sin(i)], [leaf[i + 2][0], leaf[i + 2][1], 0.04 * Math.sin(i + 1)]] as V[])), { tone: 0.6, shade: 1, density: 1.5 }).at([DA[0] - 0.03, DA[1] - 0.95, -0.07], [0.3, 0, 0.25], 1.2);

  // the paper flower: the same ring of nineteen, each petal a folded dart; its profile is its own, and in pose B it is another
  const PA: V = [0.74, 0.14, 0.05], PR: V = [-0.32, -0.18, 0];
  const dart = mesh([[[0, 0, 0], [-0.048, 0.2, 0], [0, 0.2, 0.03]], [[0, 0, 0], [0, 0.2, 0.03], [0.048, 0.2, 0]], [[-0.048, 0.2, 0], [0, 0.44, 0], [0, 0.2, 0.03]], [[0, 0.2, 0.03], [0, 0.44, 0], [0.048, 0.2, 0]]]);
  const profile = (k: number) => Array.from({ length: N }, (_, i) => G * (0.36 + 0.3 * (1 + Math.sin(i * 1.9 + k)) + 0.55 * Math.max(0, Math.sin(i * 0.66 + k * 2.3)) ** 3));
  const one = profile(0.4), other = profile(2.9);
  for (let i = 0; i < N; i++) {
    const [p, r] = spot(PA, PR, (i / N) * TAU + 0.1, 0.07 * G);
    s.add(dart, { tone: i % 2 ? 0.3 : 0.7, shade: 1.3, density: 2 * (Math.max(one[i], other[i]) / one[i]) ** 2 }).at(p, r, one[i]).then(p, r, other[i]);
  }
  // its centre: a small folded button, the one warm thing in the picture
  const hex = Array.from({ length: 6 }, (_, k) => [[0.075 * Math.cos((k * TAU) / 6), 0.075 * Math.sin((k * TAU) / 6), 0], [0.075 * Math.cos(((k + 1) * TAU) / 6), 0.075 * Math.sin(((k + 1) * TAU) / 6), 0], [0, 0, 0.06]] as V[]);
  s.add(mesh(hex), { glow: true, density: 12 }).at(PA, PR, G);
  // a stem made of straight creased lengths, and a leaf that is one fold
  s.add(tube([[0, 0, -0.03], [0.03, -0.42, -0.06], [-0.05, -0.8, -0.03], [0, -1.4, 0]], 0.009), { tone: 0.2, density: 3 }).at(PA);
  s.add(mesh([[[0, 0, 0], [-0.2, 0.2, 0], [-0.22, 0.08, 0.05]], [[-0.2, 0.2, 0], [-0.5, 0.16, 0], [-0.22, 0.08, 0.05]], [[0, 0, 0], [-0.22, 0.08, 0.05], [-0.24, -0.04, 0]], [[-0.24, -0.04, 0], [-0.22, 0.08, 0.05], [-0.5, 0.16, 0]]]), { tone: 0.55, shade: 1.3, density: 1.6 }).at([PA[0] - 0.02, PA[1] - 0.8, 0]);
}
