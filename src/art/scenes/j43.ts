// Attributional patterns toward students with and without learning disabilities:
// Artificial intelligence models vs. trainee teachers (2025)
// Two ladders whose rails are school pencils. On one the rungs are evenly spaced; on the other they are
// uneven, one hangs askew and one is missing. Two climbers stand level and gain the same height, but the
// clay one has to cross the gap to do it. Whoever judges the climb decides where the difficulty lies:
// in the climber, or in the ladder.
import { type Scene, type V, cylinder, cone, sphere, torus, tube, sheet, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר השווה איך מודלי שפה ואיך פרחי הוראה מגיבים לכישלון של תלמידים עם ובלי לקות למידה: בתסכול, באהדה, במשוב ובציפייה לכישלון נוסף. באיור: שני סולמות מעפרונות, אחד עם שלבים סדירים ואחד עם שלבים עקומים וחסרים, ושני מטפסים שמגיעים לאותו גובה.',
    en: 'The study compared how language models and trainee teachers respond to the failure of pupils with and without learning disabilities: in frustration, sympathy, feedback and expected future failure. The picture: two ladders made of pencils, one with even rungs and one with crooked and missing rungs, and two climbers reaching the same height.',
  };
  const W = 0.5, L = 1.42, r = 0.042;
  const ladder = (base: V, rot: V, rungs: [number, number][], stub: number | null, from: number, to: number, mark: boolean) => {
    const at = (p: V): V => { const q = rotate(p, rot); return [base[0] + q[0], base[1] + q[1], base[2] + q[2]]; };
    for (const x of [-W / 2, W / 2]) { // a rail is a pencil: eraser and ferrule at the foot, sharpened point at the top
      s.add(cylinder(r, L), { tone: 0.34, shade: 1.1, density: 1 }).at(at([x, 0.12 + L / 2, 0]), rot);
      s.add(cylinder(r * 1.02, 0.09), { tone: 0.62, shade: 0.9, density: 1.3 }).at(at([x, 0.045, 0]), rot);
      for (const y of [0.095, 0.115]) s.add(torus(r * 1.06, 0.006), { tone: 0.06, density: 3 }).at(at([x, y, 0]), rot);
      s.add(cone(r, r * 0.3, 0.13), { tone: 0.8, shade: 0.8, density: 1.6 }).at(at([x, 0.12 + L + 0.065, 0]), rot);
      s.add(cone(r * 0.3, 0.002, 0.055), { tone: 0.05, density: 5 }).at(at([x, 0.12 + L + 0.157, 0]), rot);
    }
    for (const [y, slant] of rungs) s.add(tube([[-W / 2, y - slant, 0], [W / 2, y + slant, 0]], 0.013), { tone: 0.1, density: 1.8 }).at(base, rot);
    // what is left of the missing rung
    if (stub !== null) s.add(tube([[-W / 2, stub, 0], [-W / 2 + 0.1, stub - 0.035, 0.01]], 0.013), { tone: 0.1, density: 1.8 }).at(base, rot);
    // the climber: a ball resting on one rung (A), then on a higher one (B)
    s.add(sphere(0.08), mark ? { glow: true, density: 6 } : { tone: 0.22, shade: 1.1, density: 2.2 })
      .at(at([0.02, from + 0.093, 0.03]))
      .then(at([0.02, to + 0.093, 0.03]));
  };
  // each rung: its height on the rails, and how far it hangs askew
  const even: [number, number][] = [0.24, 0.43, 0.62, 0.81, 1.0, 1.19, 1.38].map((y) => [y, 0]);
  const uneven: [number, number][] = [[0.22, 0], [0.37, 0.05], [0.62, 0], [1.0, 0], [1.1, -0.045], [1.4, 0.02]];
  ladder([-0.8, -0.88, 0.5], [0.52, -0.16, 0.04], even, null, 0.62, 1.0, false);
  ladder([0.5, -0.8, -0.1], [-0.3, -0.16, -0.03], uneven, 0.83, 0.62, 1.0, true);

  // a pale torn strip of floor behind
  s.add(sheet(3.8, 0.5, (x) => 0.03 * Math.sin(x * 2.9) + 0.02 * Math.sin(x * 7.1)), { tone: 0.74, rough: 0.012, density: 0.2 }).at([0, -0.9, -0.5], [0, 0.5, 0]);
}
