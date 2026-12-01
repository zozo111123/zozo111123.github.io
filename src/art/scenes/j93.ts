// Humans perceive wrong narratives from AI reasoning texts (2025)
// The stars are really there; the figure is ours. A handful of bright points is joined by lines into a
// tidy shape, and then the whole drawing lifts off the sky: the points stay put, the story was added.
import { type Scene, type V, sphere, tube, dust } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'המאמר עוסק באופן שבו אנשים קוראים טקסטים של חשיבה שמודלי בינה מלאכותית כותבים, ובאפשרות שהסיפור שהם מבינים מהם שגוי. באיור: כוכבים שחוברו בקווים לצורה מסודרת, והציור כולו מתרומם מהשמיים בזמן שהכוכבים נשארים במקומם.',
    en: 'The paper is about how people read the reasoning texts that AI models write, and the possibility that the story they take from them is wrong. The picture: stars joined by lines into a tidy figure, and the whole drawing lifting off the sky while the stars stay where they are.',
  };
  // the sky: many faint points, on a slight slant into depth
  for (let i = 0; i < 70; i++) s.add(sphere(0.008 + 0.012 * s.rand()), { tone: 0.3 + 0.6 * s.rand(), density: 30 }).at([(s.rand() - 0.5) * 3.3, (s.rand() - 0.5) * 2, -0.9 + s.rand() * 0.8]);
  s.add(dust(1.3, 0.25, 0.3), { tone: 0.8, density: 0.05 }).at([0.2, 0.1, -0.9], [0, 0, 0.5]);
  // the eight points we chose to connect: a big kite with a tail
  const st: V[] = [[-1.05, 0.05, 0], [-0.45, 0.6, 0], [0.2, 0.15, 0], [-0.4, -0.35, 0], [0.62, -0.1, 0], [0.95, -0.42, 0], [1.2, -0.2, 0], [1.38, -0.55, 0]];
  st.forEach((p) => s.add(sphere(0.04), { tone: 0.05, density: 14 }).at(p));
  // the story: straight lines between them, and a second cross-brace that makes it look intended
  const links: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3], [2, 4], [4, 5], [5, 6], [6, 7]];
  const OFF: V = [0.16, 0.2, 0.55], TW: V = [0.1, -0.06, 0.07];
  for (const [i, j] of links) s.add(tube([st[i], st[j]], 0.006), { tone: 0.25, density: 9 }).at([0, 0, 0]).then(OFF, TW);
  st.forEach((p) => s.add(tube(Array.from({ length: 13 }, (_, k): V => [p[0] + 0.07 * Math.cos(k * 0.5236), p[1] + 0.07 * Math.sin(k * 0.5236), 0]), 0.004), { tone: 0.3, density: 9 }).at([0, 0, 0]).then(OFF, TW));
  // what actually mattered: one star that no line passes through
  s.add(sphere(0.055), { glow: true, density: 16 }).at([0.42, 0.62, -0.1], [0, 0, 0], 0.75).then([0.42, 0.62, -0.1], [0, 0, 0], 1.15);
}
