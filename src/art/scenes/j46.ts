// A step toward the future? Evaluating GenAI QPR simulation training for mental health gatekeepers (2025)
// A gatekeeper needs a key. Training is what cuts it: in pose B three teeth come out of the blank bit
// (to question, to persuade, to refer) and the key moves toward a keyhole with a light on behind it.
import { type Mat, type Scene, type Shape, type V, box, cylinder, extrude, rotate, sphere, torus } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'המחקר בדק אם תרגול שיחה מול סימולטור בינה מלאכותית מחזק אצל אנשי מקצוע את תחושת המסוגלות ואת הנכונות לסייע לאדם בסיכון אובדני. באיור: מפתח של שומר סף ושלוש שיניים שנחתכות בו, לשאול, לשכנע ולהפנות, ומולו חור מנעול שאור דולק מאחוריו.',
    en: 'The study examined whether practising the conversation with an AI simulator strengthens professionals\' confidence and willingness to help a person at risk of suicide. The picture: a gatekeeper\'s key gaining its three teeth, to ask, to persuade and to refer, and before it a keyhole with a light on behind it.',
  };
  // the key lies in its own plane: x along the shaft (bow on the left, bit on the right), y across
  const tilt: V = [0.42, 0.12, 0.3], OA: V = [-0.3, -0.26, 0.25], OB: V = [-0.16, -0.19, 0.18], S = 1.28;
  const K = (O: V, p: V): V => { const r = rotate(p, tilt); return [O[0] + r[0] * S, O[1] + r[1] * S, O[2] + r[2] * S]; };
  const along: V = [tilt[0], tilt[1], tilt[2] + Math.PI / 2], flat: V = [tilt[0], tilt[1] + Math.PI / 2, 0];
  const metal = { tone: 0.3, shade: 1.25, density: 1.8 };
  const part = (shape: Shape, mat: Mat, p: V, rot: V, pB: V = p) => s.add(shape, mat).at(K(OA, p), rot, S).then(K(OB, pB));

  part(torus(0.27, 0.05), metal, [-1.0, 0, 0], flat); // the bow
  part(cylinder(0.048, 1.72), metal, [0.13, 0, 0], along); // the shaft
  for (const x of [-0.66, -0.58, 0.52]) part(torus(0.062, 0.016), { tone: 0.1, shade: 1, density: 4 }, [x, 0, 0], along);
  part(sphere(0.06), metal, [1.0, 0, 0], tilt);
  part(box(0.36, 0.16, 0.06), metal, [0.74, -0.125, 0], tilt); // the blank bit
  // three teeth: inside the bit in pose A, cut and standing out in pose B
  for (const x of [0.62, 0.74, 0.86]) part(box(0.07, 0.17, 0.06), { tone: 0.3, shade: 1.25, density: 3 }, [x, -0.12, 0], tilt, [x, -0.29, 0]);

  // the keyhole: a small plate far off, and the light that shows through it
  const H: V = [1.22, 0.42, -0.45], turn: V = [-0.25, 0, 0];
  s.add(torus(0.15, 0.012), { tone: 0.4, density: 5 }).at(H, [-0.25, Math.PI / 2, 0]);
  for (const y of [0.105, -0.105]) s.add(sphere(0.014), { tone: 0.2, density: 6 }).at([H[0], H[1] + y, H[2]]);
  s.add(cylinder(0.042, 0.012), { glow: true, density: 9 }).at([H[0], H[1] + 0.025, H[2]], [-0.25, Math.PI / 2, 0]);
  s.add(extrude([[-0.018, 0.02], [0.018, 0.02], [0.034, -0.085], [-0.034, -0.085]], 0.012), { glow: true, density: 9 }).at(H, turn);
}
