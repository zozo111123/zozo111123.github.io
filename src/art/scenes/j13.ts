// The vestibular symptomatology of Machado-Joseph Disease (2024)
// The cane tells about the legs. The floor tells the rest: for these patients it is not only the walking
// that is unsteady, the world itself turns. A walking cane planted in the middle of a tiled floor that
// is being wound into a whirl around its tip.
import { type Scene, type Shape, type V, TAU, tube, path, cylinder, sphere, disc, rotate } from '../kit.ts';

const local = (sh: Shape, off: V): Shape => ({ area: sh.area, twoSided: sh.twoSided, sample(g) { const q = sh.sample(g); return { p: [q.p[0] + off[0], q.p[1] + off[1], q.p[2] + off[2]], n: q.n }; } });
/** The single [yaw, pitch, roll] that equals "turn by first, then by second". */
const both = (first: V, second: V): V => { const c = (e: V) => rotate(rotate(e, first), second), ex = c([1, 0, 0]), ey = c([0, 1, 0]), ez = c([0, 0, 1]); return [Math.atan2(ez[0], ez[2]), Math.asin(-ez[1]), Math.atan2(ex[1], ey[1])]; };

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר מצא שאנשים עם מחלת מצ\'אדו-ג\'וזף מדווחים, מעבר לקשיי ההליכה המוכרים, גם על תסמינים וסטיבולריים אופייניים כמו סחרחורת, חוסר ביטחון בשיווי המשקל וחרדה. באיור: מקל הליכה נטוע ברצפה שמסתחררת סביבו.',
    en: 'The study found that people with Machado-Joseph disease report, beyond the familiar difficulty in walking, typical vestibular symptoms such as dizziness, low confidence in balance and anxiety. The picture: a walking cane planted on a floor that swirls around it.',
  };

  // the floor is tipped towards us so we look down on it; O is the point where the cane touches it
  const O: V = [0.1, -0.42, 0], TILT: V = [0, 0.62, 0], SPIN = 0.5, A = TILT, B = both([SPIN, 0, 0], TILT);
  const floor = (sh: Shape, mat: Parameters<Scene['add']>[1]) => s.add(sh, mat).at(O, A).then(O, B);
  // tiles of a round floor: rings that widen outwards, and joints that should run straight out but are wound round the centre
  const twist = (r: number) => 2.6 / (1 + 2.2 * r);
  for (let k = 0; k < 10; k++) {
    const r = 0.1 * 1.34 ** k;
    floor(tube(path((t) => [r * Math.cos(t * TAU), 0, r * Math.sin(t * TAU)], 72), 0.003 + 0.0012 * k), { tone: 0.34, density: 1.5 });
  }
  for (let j = 0; j < 18; j++) {
    const joint = path((t) => { const r = 0.1 + 1.5 * t * t, a = (j / 18) * TAU + twist(r); return [r * Math.cos(a), 0, r * Math.sin(a)] as V; }, 60);
    floor(tube(joint, 0.005), { tone: 0.2, density: 2.4 });
  }
  floor(disc(1.6), { tone: 0.84, shade: 0.2, rough: 0.006, density: 0.1 });

  // the cane: a crook handle, a straight shaft, a rubber tip. It stands in pose A and starts to go over in pose B.
  const H = 1.22, up: V = [0.1, 0.3, 0.05], over: V = [0.1, 0.3, -0.2];
  const cane = (sh: Shape, mat: Parameters<Scene['add']>[1]) => s.add(sh, mat).at(O, up).then(O, over);
  cane(tube([[0, 0.05, 0], [0, H, 0]], 0.017), { tone: 0.12, shade: 1, density: 3 });
  cane(tube(path((t) => [0.095 - 0.095 * Math.cos(t * Math.PI * 1.08), H + 0.1 * Math.sin(t * Math.PI * 1.08), 0], 24), 0.019), { tone: 0.12, shade: 1, density: 3 });
  cane(local(cylinder(0.02, 0.05), [0, 0.2, 0]), { tone: 0.7, density: 3 });   // a pale collar on the shaft
  cane(local(sphere(0.02), [0.19, H - 0.026, 0]), { tone: 0.12, density: 3 }); // the end of the crook
  cane(local(cylinder(0.03, 0.07), [0, 0.035, 0]), { glow: true, density: 9 }); // the rubber tip: the still point the floor turns around
}
