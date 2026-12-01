// "To Reach Out but Barely Touch": Educational Counselors' Perceptions of Eating Disorders Among Adolescents (2022)
// An empty glove reaches toward a dandelion clock and stops a breath away from it: touch it and it comes apart,
// do not touch it and nothing is reached. In pose B the finger comes closer and a few seeds let go.
import { type Scene, type V, bezier, cone, ellipsoid, sphere, torus, tube } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בודק כיצד יועצות ויועצים חינוכיים תופסים הפרעות אכילה אצל מתבגרים ואת מקומם מולן, כפי שאומרת הכותרת: להושיט יד ובקושי לגעת. באיור: כפפה ריקה מושטת אל סביון שהבשיל, ונעצרת כחוט השערה לפני המגע.',
    en: 'The study explores how educational counselors perceive eating disorders among adolescents and their own place in facing them, in the words of the title: to reach out but barely touch. The picture: an empty glove reaches toward a dandelion clock and stops a hair\'s breadth before touching it.',
  };
  // the dandelion: stem, a small core, and seeds standing out all round, each ending in a tuft
  const H: V = [-0.5, 0.12, 0], R = 0.36;
  s.add(tube(bezier([-0.62, -1.1, 0.05], [-0.7, -0.6, 0.05], [-0.42, -0.3, 0], [H[0], H[1] - 0.05, 0]), 0.012), { tone: 0.2, density: 5 }).at([0, 0, 0]);
  s.add(sphere(0.05), { glow: true, density: 8 }).at(H);
  for (let i = 0; i < 90; i++) {
    const y = 1 - (2 * (i + 0.5)) / 90, r = Math.sqrt(1 - y * y), a = i * 2.39996, d: V = [r * Math.cos(a), y, r * Math.sin(a)];
    const tip: V = [H[0] + d[0] * R, H[1] + d[1] * R, H[2] + d[2] * R], loose = d[0] > 0.72 && Math.abs(d[2]) < 0.6; // the seeds facing the glove
    const fly: V = [0.1 + 0.5 * s.rand(), 0.3 + 0.35 * s.rand(), 0.3 * (s.rand() - 0.5)];
    const stalk = s.add(tube([[d[0] * 0.05, d[1] * 0.05, d[2] * 0.05], [d[0] * R, d[1] * R, d[2] * R]], 0.002), { tone: 0.3, density: 5 }).at(H);
    const tuft = s.add(sphere(0.035), { tone: 0.7, shade: 0.4, density: 2.5, rough: 0.012 }).at(tip);
    if (loose) { stalk.then([H[0] + fly[0], H[1] + fly[1], H[2] + fly[2]]); tuft.then([tip[0] + fly[0], tip[1] + fly[1], tip[2] + fly[2]]); }
  }

  // the glove: nobody in it. Palm, four fingers and a thumb, and a wide cuff that runs off the frame
  const reach = -0.11, G = (p: V, b = false): V => [p[0] - 0.14 + (b ? reach : 0), p[1] + 0.06, p[2] + 0.1];
  const soft = { tone: 0.5, shade: 1.15, density: 2 };
  const piece = (shape: Parameters<Scene['add']>[0], mat: Parameters<Scene['add']>[1], p: V, rot: V = [0, 0, 0]) => s.add(shape, mat).at(G(p), rot).then(G(p, true));
  piece(ellipsoid(0.23, 0.19, 0.075), soft, [0.78, 0, 0], [0, 0, 0.1]);
  const fingers: V[][] = [[[0.62, 0.12, 0], [0.4, 0.13, 0.01], [0.18, 0.11, 0.02]], [[0.6, 0.04, 0], [0.42, 0.0, 0.03], [0.3, -0.08, 0.05]], [[0.61, -0.05, 0], [0.47, -0.11, 0.03], [0.39, -0.2, 0.05]], [[0.66, -0.12, 0], [0.56, -0.19, 0.02], [0.52, -0.27, 0.04]], [[0.8, 0.13, 0.02], [0.66, 0.27, 0.05], [0.54, 0.3, 0.07]]];
  fingers.forEach((f, i) => { piece(tube(f, i === 4 ? 0.046 : 0.04), soft, [0, 0, 0]); piece(sphere(i === 4 ? 0.046 : 0.04), soft, f[2]); });
  piece(cone(0.17, 0.23, 1.0), { tone: 0.5, shade: 1.15, density: 1.6 }, [1.49, -0.04, 0], [0, 0, 1.5]);
  piece(torus(0.17, 0.008), { tone: 0.12, density: 6 }, [0.99, -0.005, 0], [0, 0, 1.5]);
  piece(tube([[0.9, 0.12, 0.07], [0.8, 0.0, 0.085], [0.82, -0.12, 0.07]], 0.004), { tone: 0.12, density: 9 }, [0, 0, 0]); // a seam
}
