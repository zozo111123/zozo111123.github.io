// Generative AI emotion recognition from bodily gestures and vocal tone reveals modality-specific performance and positivity bias (2026)
// A chain of paper dolls with raised arms has been cut out and opens wide to be read.
// The dolls with lowered arms were only pencilled on the green sheet beside it, which stays folded.
import { type Scene, type V, extrude, rect, tube } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'מודלים של בינה מלאכותית זיהו רגשות חיוביים בתנועות גוף ובטון הדיבור טוב יותר מרגשות שליליים, ובתנועות גוף פיגרו אחרי בני אדם. באיור: הבובות שידיהן מורמות נגזרו ונפרשות, ואלה שידיהן שמוטות נשארו מסומנות בלבד על נייר מקופל.',
    en: 'AI models recognised positive emotions in bodily gestures and vocal tone better than negative ones, and fell short of humans on gestures. The picture: the dolls with raised arms have been cut out and unfold, while those with lowered arms stay merely outlined on a folded sheet.',
  };
  type P2 = [number, number];
  const head: P2[] = [[0, 0.31], [0.045, 0.295], [0.068, 0.25], [0.06, 0.2], [0.03, 0.17]];
  const legs: P2[] = [[0.055, -0.02], [0.075, -0.1], [0.095, -0.31], [0.035, -0.31], [0, -0.13]];
  const whole = (half: P2[]): P2[] => [...half, ...half.slice(1, -1).reverse().map(([x, y]) => [-x, y] as P2)];
  const up = whole([...head, [0.06, 0.165], [0.18, 0.3], [0.18, 0.235], [0.075, 0.105], ...legs]); // hands reach the folds
  const down = whole([...head, [0.07, 0.16], [0.11, 0.1], [0.15, -0.07], [0.115, -0.085], [0.075, 0.06], ...legs]);
  const K = 2, w = 0.36 * K, floor = -0.66, mid = floor + 0.31 * K;

  // a zigzag strip: the centre and yaw of every panel for a given fold angle
  const strip = (x0: number, z0: number, n: number, th: number) => Array.from({ length: n }, (_, i) => ({ c: [x0 + (i + 0.5) * w * Math.cos(th), mid, z0] as V, rot: [i % 2 ? -th : th, 0, 0] as V }));

  // the cut chain: tight in pose A, opened in pose B
  const A = strip(-0.45, 0, 4, 1.12), B = strip(-0.45, 0, 4, 0.3);
  A.forEach((a, i) => s.add(extrude(up, 0.006), { tone: 0.62, shade: 1.1, density: 2.2, rough: 0.003 }).at(a.c, a.rot, K).then(B[i].c, B[i].rot));

  // the uncut sheet: green, still folded, two dolls with lowered arms only drawn on it
  const U = strip(-1.5, -0.05, 2, 1.0);
  const outline = (z: number): V[] => [...down, down[0]].map(([x, y]) => [x, y, z] as V);
  U.forEach((u) => {
    s.add(rect(0.36, 0.68), { tone: 0.3, shade: 0.9, density: 1.5, rough: 0.004 }).at(u.c, u.rot, K);
    for (const z of [-0.006, 0.006]) s.add(tube(outline(z), 0.0025), { tone: 0.95, shade: 0, density: 9 }).at(u.c, u.rot, K);
  });
  for (let i = 0; i < 4; i++) s.add(rect(0.36, 0.68), { tone: 0.26, shade: 0.9, density: 0.7 }).at([U[1].c[0] + 0.02 + i * 0.012, mid, U[1].c[2] - 0.02 - i * 0.02], [-1.0 - 0.03 * i, 0, 0], K);

  // the offcut: the scrap that fell out from between two raised arms
  s.add(extrude([[0, 0], [0.09, 0.07], [0.02, 0.2], [-0.07, 0.1]], 0.006), { glow: true, density: 5 }).at([-0.62, floor + 0.01, 0.75], [0.4, -1.45, 0.3]).then([-0.6, floor + 0.01, 0.78], [0.9, -1.45, 0.3]);
}
