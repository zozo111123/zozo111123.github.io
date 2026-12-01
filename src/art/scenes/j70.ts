// Use of a Conversational Agent for Training Mental Health Professionals in Suicide Safety Planning:
// Pilot Feasibility and Acceptability Study (2026)
// A simulator is a paper model: you practise building the shelter in paper, again and again, before you
// have to build it for someone real. The cut-out walls of a paper house fold up around a small light
// that is kept on; earlier practice houses stand behind it.
import { type Scene, type Shape, type V, mesh, extrude, sheet, sphere, cylinder, tube, rotate } from '../kit.ts';

/** A flat panel hinged on the z axis at the origin, reaching w along +x and l along z. */
const panel = (w: number, l: number): Shape => mesh([[[0, 0, -l / 2], [w, 0, -l / 2], [w, 0, l / 2]], [[0, 0, -l / 2], [w, 0, l / 2], [0, 0, l / 2]]]);

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אם אנשי מקצוע בבריאות הנפש יכולים לתרגל בניית תוכנית ביטחון מול מטופל מדומה שמפעילה בינה מלאכותית, ומצא שהתרגול ישים ומתקבל היטב. באיור: בית מנייר שהקירות שלו מתקפלים סביב אור קטן שנשאר דולק, ומאחוריו בתי התרגול הקודמים.',
    en: 'The study tested whether mental health professionals can practise safety planning with an AI-simulated patient, and found the training feasible and well accepted. The picture: a paper house whose walls fold up around a small light that stays on, with earlier practice houses behind it.',
  };

  const W = 0.84, L = 1.05, H = 0.46, SLOPE = 0.7, RF = W / 2 / Math.cos(SLOPE) + 0.03, PEAK = H + (W / 2) * Math.tan(SLOPE), FLAT = 0.42;
  const gable = (door: boolean): Shape => extrude(door
    ? [[-W / 2, 0], [-0.09, 0], [-0.09, 0.27], [0.09, 0.27], [0.09, 0], [W / 2, 0], [W / 2, H], [0, PEAK], [-W / 2, H]]
    : [[-W / 2, 0], [W / 2, 0], [W / 2, H], [0, PEAK], [-W / 2, H]], 0.004);

  // a paper house: c = centre of its floor, Y = how it is turned, k = size, fa / fb = how far it is folded in pose A / B (0 flat net, 1 closed)
  const house = (c: V, Y: number, k: number, fa: number, fb: number, tone: number, d: number) => {
    const P = (f: number) => { // one pose: every panel's place and turn
      const th = FLAT + f * (Math.PI / 2 - FLAT), bend = f * (Math.PI / 2 - SLOPE), pit = (1 - f) * (Math.PI / 2 - FLAT);
      const w = (x: number, y: number, z: number): V => { const p = rotate([x * k, y * k, z * k], [Y, 0, 0]); return [c[0] + p[0], c[1] + p[1], c[2] + p[2]]; };
      return {
        wallR: [w(W / 2, 0, 0), [Y, 0, th]], wallL: [w(-W / 2, 0, 0), [Y, 0, Math.PI - th]],
        roofR: [w(W / 2 + H * Math.cos(th), H * Math.sin(th), 0), [Y, 0, th + bend]], roofL: [w(-W / 2 - H * Math.cos(th), H * Math.sin(th), 0), [Y, 0, Math.PI - th - bend]],
        front: [w(0, 0, L / 2), [Y, pit, 0]], back: [w(0, 0, -L / 2), [Y, -pit, 0]],
      } as Record<string, [V, V]>;
    };
    const A = P(fa), B = P(fb);
    const put = (sh: Shape, key: string, t: number, dens = 1) => s.add(sh, { tone: t, shade: 1, rough: 0.003, density: d * dens }).at(A[key][0], A[key][1], k).then(B[key][0], B[key][1]);
    s.add(sheet(W, L), { tone: tone + 0.22, shade: 0.4, rough: 0.003, density: d * 0.6 }).at(c, [Y, 0, 0], k);
    put(panel(H, L), 'wallR', tone); put(panel(H, L), 'wallL', tone);
    put(panel(RF, L + 0.06), 'roofR', tone - 0.2, 1.2); put(panel(RF, L + 0.06), 'roofL', tone - 0.2, 1.2);
    put(gable(true), 'front', tone + 0.04, 1.3); put(gable(false), 'back', tone + 0.1);
    // the creases: dark lines along the two hinges on the floor and the two at the eaves
    const crease = tube([[0, 0, -L / 2], [0, 0, L / 2]], 0.004);
    for (const key of ['wallR', 'wallL', 'roofR', 'roofL']) s.add(crease, { tone: 0.08, density: d * 6 }).at(A[key][0], A[key][1], k).then(B[key][0], B[key][1]);
  };

  const C: V = [-0.2, -0.74, 0.1];
  house(C, -0.62, 1.22, 0.3, 0.94, 0.48, 1);
  // the light that is kept on: a small lamp standing on the paper floor, in the open at first, sheltered at the end
  s.add(sphere(0.05), { glow: true, density: 7 }).at([C[0], C[1] + 0.2, C[2]]);
  s.add(cylinder(0.018, 0.15), { tone: 0.1, density: 4 }).at([C[0], C[1] + 0.075, C[2]]);
  s.add(cylinder(0.05, 0.012), { tone: 0.1, density: 4 }).at([C[0], C[1] + 0.006, C[2]]);

  // earlier rounds of practice, already folded: none of them perfect, each a little different
  house([1.2, -0.74, -0.8], 0.5, 0.44, 0.96, 0.96, 0.62, 2.2);
  house([1.28, -0.74, 0.6], -0.25, 0.27, 0.86, 0.86, 0.6, 2.8);
  house([-1.36, -0.74, -0.8], 1.0, 0.36, 0.8, 0.8, 0.64, 2.2);

  // the work table: a pale mat with a few ruled lines, so the folding has a floor to happen on
  s.add(sheet(3.9, 2.2), { tone: 0.84, rough: 0.008, density: 0.16 }).at([0, -0.745, -0.1]);
  for (const z of [-0.9, -0.45, 0, 0.45, 0.9]) s.add(tube([[-1.9, 0, z], [1.9, 0, z]], 0.003), { tone: 0.6, density: 1.6 }).at([0, -0.744, -0.1]);
}
