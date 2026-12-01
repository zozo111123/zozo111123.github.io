// Selective Procedural Memory Impairment but Preserved Declarative Memory
// in Spinocerebellar Ataxia Type 3 (2020)
// Riding a bicycle is the textbook case of knowing how. Here the bicycle comes apart into the tidy
// exploded drawing of a manual: wheel, fork, saddle, crank, each part separate and perfectly nameable.
// Everything that can be known about it is still there. What is gone is the whole that rides.
import { type Scene, type Shape, type V, TAU, torus, tube, cylinder, ellipsoid, box, sphere, sheet, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר עוסק באטקסיה ספינו-צרבלרית מסוג 3, ומצביע על פגיעה סלקטיבית בזיכרון הפרוצדורלי, הזיכרון של "לדעת איך", בעוד הזיכרון ההצהרתי, של עובדות ואירועים, נשמר. באיור: אופניים שמתפרקים לשרטוט מסודר של חלקים: כל חלק מוכר וידוע, אבל השלם שיודע לנסוע איננו.',
    en: 'The study concerns spinocerebellar ataxia type 3 and points to a selective impairment of procedural memory, the memory of knowing how, while declarative memory, for facts and events, is preserved. The picture: a bicycle coming apart into a tidy diagram of its parts: every part is known and nameable, but the whole that rides is gone.',
  };
  const O: V = [0.05, -0.38, 0], YAW = 0.38, K = 0.92, UP: V = [YAW, Math.PI / 2, 0];
  // how far each group of parts moves when the bicycle is "exploded" (in the bicycle's own left-right, up-down)
  const apart: V[] = [[0, 0.08, 0], [-0.44, -0.02, 0], [0.5, -0.02, 0], [0.22, 0.1, 0], [0.2, 0.5, 0], [-0.14, 0.48, 0], [0.04, -0.33, 0], [-0.42, -0.3, 0]];
  const W = (p: V): V => { const q = rotate(p, [YAW, 0, 0]); return [O[0] + q[0] * K, O[1] + q[1] * K, O[2] + q[2] * K]; };
  const part = (group: number, shape: Shape, mat: Parameters<Scene['add']>[1], at: V = [0, 0, 0], rot: V = [YAW, 0, 0]) =>
    s.add(shape, mat).at(W(at), rot, K).then(W([at[0] + apart[group][0], at[1] + apart[group][1], at[2] + apart[group][2]]));
  const steel = { tone: 0.12, shade: 1, density: 1.6 }, thin = { tone: 0.2, density: 1.3 };
  const RH: V = [-0.56, 0, 0], FH: V = [0.6, 0, 0], BB: V = [-0.08, -0.03, 0], ST: V = [-0.26, 0.5, 0], HT: V = [0.37, 0.56, 0], HB: V = [0.41, 0.42, 0];

  // the two wheels: tyre, rim, hub and eighteen spokes
  [RH, FH].forEach((hub, i) => {
    part(i + 1, torus(0.42, 0.024), { tone: 0.1, shade: 1, density: 1.1 }, hub, UP);
    part(i + 1, torus(0.385, 0.008), { tone: 0.4, density: 1.4 }, hub, UP);
    part(i + 1, cylinder(0.028, 0.09), steel, hub, UP);
    part(i + 1, tube(Array.from({ length: 18 }, (_, k) => { const a = (k / 18) * TAU; return [[0.03 * Math.cos(a + 0.5), 0.03 * Math.sin(a + 0.5), 0.02 * (k % 2 ? 1 : -1)], [0.383 * Math.cos(a), 0.383 * Math.sin(a), 0], [0.03 * Math.cos(a + 0.5), 0.03 * Math.sin(a + 0.5), 0.02 * (k % 2 ? 1 : -1)]] as V[]; }).flat(), 0.002), { tone: 0.3, density: 0.55 }, hub);
  });
  // frame; fork; handlebar with stem, grips and bell; saddle on its post
  part(0, tube([BB, ST, HT, HB, BB, RH, ST], 0.017), steel);
  part(3, tube([[0.385, 0.5, 0], HB, [0.47, 0.24, 0], [0.54, 0.08, 0], FH], 0.014), steel);
  part(4, tube([[0.385, 0.5, 0], [0.35, 0.66, 0], [0.36, 0.74, 0], [0.36, 0.74, 0.26], [0.36, 0.74, -0.26]], 0.013), steel);
  for (const z of [0.22, -0.22]) part(4, tube([[0.36, 0.74, z - 0.06], [0.36, 0.74, z + 0.06]], 0.022), { tone: 0.4, shade: 1, density: 2 });
  part(4, sphere(0.04), { glow: true, density: 8 }, [0.36, 0.785, 0.1]);
  part(5, tube([[-0.22, 0.38, 0], ST, [-0.3, 0.64, 0]], 0.013), steel);
  part(5, ellipsoid(0.16, 0.03, 0.075), { tone: 0.22, shade: 1.1, density: 2 }, [-0.33, 0.67, 0], [YAW, 0, 0.06]);
  // chainring, cranks and pedals; the chain
  part(6, torus(0.095, 0.009), steel, BB, UP);
  part(6, tube([[0.07, -0.17, 0.06], [-0.08, -0.03, 0.06], [-0.08, -0.03, -0.06], [-0.23, 0.11, -0.06]], 0.011), steel);
  for (const [x, y, z] of [[0.07, -0.17, 0.11], [-0.23, 0.11, -0.11]]) part(6, box(0.1, 0.022, 0.08), { tone: 0.3, shade: 1, density: 2.5 }, [x, y, z]);
  part(7, tube([[-0.08, 0.065, 0.04], [-0.56, 0.035, 0.04], [-0.595, 0, 0.04], [-0.56, -0.035, 0.04], [-0.08, -0.125, 0.04], [0.015, -0.03, 0.04], [-0.08, 0.065, 0.04]], 0.005), thin);
  part(7, torus(0.036, 0.007), steel, [-0.56, 0, 0.04], UP);

  s.add(sheet(4, 0.7, (x) => 0.02 * Math.sin(x * 3.3)), { tone: 0.75, rough: 0.01, density: 0.14 }).at([0, -0.82, -0.3], [0, 0.3, 0]);
}
