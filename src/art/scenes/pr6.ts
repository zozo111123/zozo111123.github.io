// Personalized Practice of Challenging Professional Interactions Through Learner-Constructed Generative AI Simulations (2026)
// You set up the hard position yourself, and then you play it. On a corner of a chessboard the learner has
// placed a tall dark piece; a small pawn of their own steps forward to meet it.
import { type Scene, type V, revolve, sheet, box, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר עוסק בתרגול של מפגשים מקצועיים מאתגרים בעזרת סימולציות בינה מלאכותית יוצרת שהלומדים בונים בעצמם, ובודק אותם לפני התרגול, אחריו ובמעקב. באיור: פינה של לוח שחמט שעליה הוצב כלי גבוה וכהה, ורגלי קטן שצועד משבצת אחת לקראתו.',
    en: 'The paper is about practising challenging professional interactions with generative AI simulations that learners construct themselves, measured before, after and at follow-up. The picture: a corner of a chessboard on which a tall dark piece has been set, and a small pawn stepping one square towards it.',
  };
  const T: V = [0.5, 0.3, 0], O: V = [0.1, -0.62, 0], Q = 0.5;
  const sq = (i: number, j: number, h = 0): V => { const p = rotate([(i - 2) * Q, h, (j - 1.5) * Q], T); return [O[0] + p[0], O[1] + p[1], O[2] + p[2]]; };
  // the board: five by four squares, the dark ones hatched with ink, a thick edge towards the viewer
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) s.add(sheet(Q, Q), (i + j) % 2 ? { tone: 0.2, density: 1.4, shade: 0.4 } : { tone: 0.85, density: 0.25, shade: 0.3, rough: 0.004 }).at(sq(i, j), T);
  s.add(box(5 * Q + 0.08, 0.07, 4 * Q + 0.08), { tone: 0.3, shade: 0.9, density: 0.5 }).at(sq(2, 1.5, -0.04), T);
  // the opponent the learner chose: tall, dark, turned on a lathe, with a collar and a plain round top
  const tall: [number, number][] = [[0, 0], [0.2, 0], [0.21, 0.05], [0.15, 0.1], [0.085, 0.3], [0.07, 0.62], [0.13, 0.68], [0.08, 0.72], [0.12, 0.9], [0.09, 1.0], [0.03, 1.06], [0.06, 1.1], [0.05, 1.15], [0, 1.17]];
  s.add(revolve(tall), { tone: 0.12, shade: 1.15, density: 3 }).at(sq(3, 1), T, 1.15).then(sq(3, 1), [T[0], T[1], 0.05]);
  // two more of its side, pale and far, so it is clearly a set-up position
  s.add(revolve(tall), { tone: 0.5, shade: 1, density: 1.3 }).at(sq(4, 0), T, 0.8);
  // the learner's pawn: one square forward in pose B
  const pawn: [number, number][] = [[0, 0], [0.15, 0], [0.16, 0.04], [0.1, 0.09], [0.055, 0.26], [0.1, 0.3], [0.06, 0.33], [0.085, 0.4], [0.075, 0.47], [0.04, 0.51], [0, 0.52]];
  s.add(revolve(pawn), { glow: true, density: 3.5 }).at(sq(0, 2), T).then(sq(1, 2), T);
  s.add(revolve(pawn), { tone: 0.72, shade: 1, density: 1.6 }).at(sq(0, 3), T);
  s.add(revolve(pawn), { tone: 0.72, shade: 1, density: 1.6 }).at(sq(0, 0), T);
}
