// Comparing the Perspectives of Generative AI, Mental Health Experts, and the General Public on Schizophrenia Recovery:
// Case Vignette Study (2024)
// A prognosis is a stake pushed into the pot beside a seedling: this is how tall I expect it to grow.
// Three stakes of three heights stand around the same young plant. In pose B the plant grows on regardless.
import { type Scene, type V, bezier, cylinder, ellipsoid, extrude, revolve, ring, sphere, torus, tube } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר השווה כיצד מודלי בינה מלאכותית, אנשי מקצוע בבריאות הנפש והציבור הרחב מעריכים את סיכויי ההחלמה מסכיזופרניה. באיור: שתיל אחד בעציץ ושלושה מקלות תמיכה בגבהים שונים, כל אחד מסמן עד לאן מצפים שיצמח.',
    en: 'The study compared how AI models, mental health professionals and the general public judge the chances of recovery from schizophrenia. The picture: one seedling in a pot and three support stakes of different heights, each marking how far it is expected to grow.',
  };
  const P: V = [-0.1, -0.42, 0.1]; // the middle of the soil surface
  // the pot: clay wall, rolled rim, soil
  s.add(revolve([[0.3, -0.5], [0.33, -0.47], [0.46, -0.02], [0.5, -0.02], [0.5, 0.06], [0.45, 0.06], [0.43, 0]]), { tone: 0.38, shade: 1.2, density: 1.3 }).at(P);
  s.add(ring(0, 0.43), { tone: 0.1, shade: 0.3, density: 1.6, rough: 0.012 }).at([P[0], P[1] + 0.005, P[2]]);
  for (const y of [-0.02, 0.06]) s.add(torus(0.5, 0.006), { tone: 0.08, density: 5 }).at([P[0], P[1] + y, P[2]]);

  // three stakes, each with a twist of wire where the plant is expected to reach
  const stakes: [number, number, number][] = [[-0.27, 0.12, 0.62], [0.05, -0.28, 1.5], [0.29, 0.1, 1.05]];
  for (const [x, z, h] of stakes) {
    s.add(cylinder(0.014, h + 0.25), { tone: 0.2, shade: 1, density: 4 }).at([P[0] + x, P[1] + (h - 0.25) / 2, P[2] + z], [0, 0, x * 0.1]);
    for (const k of [0.25, 0.5, 0.75]) s.add(torus(0.017, 0.004), { tone: 0.05, density: 8 }).at([P[0] + x + x * 0.1 * h * (k - 0.4), P[1] + h * k, P[2] + z]);
    s.add(torus(0.03, 0.006), { tone: 0.05, density: 8 }).at([P[0] + x + x * 0.06 * h, P[1] + h - 0.04, P[2] + z], [0, 0.3, 0.2]);
  }

  // the seedling: it grows from the soil, so in pose B the whole plant is simply larger
  const grow = 1.95, leaf: [number, number][] = [[0, 0], [0.05, 0.03], [0.13, 0.035], [0.2, 0], [0.13, -0.035], [0.05, -0.03]];
  const stem = bezier([0, 0, 0], [0.03, 0.14, 0], [-0.04, 0.26, 0.01], [0.01, 0.4, 0]);
  s.add(tube(stem, 0.008), { tone: 0.12, density: 9 }).at(P).then(P, undefined, grow);
  const leaves: [V, V][] = [[[0.01, 0.16, 0], [0.2, 0.5, 0.35]], [[-0.01, 0.2, 0], [Math.PI - 0.3, 0.5, 0.3]], [[0, 0.31, 0], [1.4, 0.4, 0.5]], [[-0.01, 0.34, 0], [-1.9, 0.4, 0.45]]];
  for (const [at, rot] of leaves) s.add(extrude(leaf, 0.004), { tone: 0.3, shade: 1, density: 4 }).at([P[0] + at[0], P[1] + at[1], P[2] + at[2]], rot).then([P[0] + at[0] * grow, P[1] + at[1] * grow, P[2] + at[2] * grow], rot, grow);
  s.add(ellipsoid(0.022, 0.035, 0.022), { glow: true, density: 12 }).at([P[0] + 0.01, P[1] + 0.42, P[2]]).then([P[0] + 0.01 * grow, P[1] + 0.42 * grow, P[2]], undefined, 1.2);
  s.add(sphere(0.01), { tone: 0.6, density: 1 }).at([P[0], P[1] + 0.01, P[2]]);
}
