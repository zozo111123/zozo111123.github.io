// "I Don't Know What to Say": Teachers' Perspectives on Supporting Bereaved Students
// After the Death of a Parent (2021)
// The whole picture is a classroom board, and it is empty. There are wiped patches where something was
// begun and rubbed out, and one chalk dot. The chalk is lifted from the ledge to the board, stops at that
// dot, and goes back down: the person who always has the words does not have them now.
import { type Scene, type V, box, cylinder, dust, rect, sphere } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'מורות ומורים שליוו תלמידים אחרי מות הורה סיפרו בראיונות על חוסר אונים, בלבול ועומס רגשי, על קשר מורכב עם ההורה שנותר, ועל הצורך שלהם עצמם בתמיכה מבית הספר. באיור: לוח כיתה ריק, כתמים של מילים שנמחקו, וגיר שמתרומם אל הלוח ונעצר.',
    en: 'Teachers who had supported pupils after the death of a parent spoke in interviews of helplessness, confusion and emotional overload, of a complicated relationship with the remaining parent, and of their own need for support from the school. The picture: an empty classroom board, smudges of words that were wiped away, and a chalk that rises to the board and stops.',
  };
  // the slate itself: a few specks, so the dark has a surface
  s.add(rect(3.7, 2.3), { tone: 0.9, density: 0.03 }).at([0, 0, -0.02]);

  // the wooden frame: only the ledge along the bottom and the right-hand post are in view
  s.add(box(3.5, 0.05, 0.26), { tone: 0.82, shade: 0.9, density: 0.8 }).at([0, -0.74, 0.13]);
  s.add(box(3.5, 0.1, 0.03), { tone: 0.6, shade: 0.8, density: 1.3 }).at([0, -0.765, 0.27]);
  s.add(box(0.16, 1.82, 0.1), { tone: 0.75, shade: 1, density: 0.7 }).at([1.56, 0.17, 0.05]);
  s.add(box(0.03, 1.82, 0.12), { tone: 0.3, shade: 0.6, density: 1.3 }).at([1.47, 0.17, 0.06]);

  // what was wiped: two rows of soft patches where lines were begun and rubbed out with the flat of the eraser
  for (const [y, x0, x1] of [[0.5, -1.25, 0.75], [0.24, -1.25, 0.05]]) {
    for (let x = x0; x < x1; ) {
      const w = 0.07 + 0.1 * s.rand();
      s.add(dust(w, 0.04, 0.003), { tone: 0.6, density: 1.5 }).at([x + w, y + (s.rand() - 0.5) * 0.02, 0], [0, 0, 0.03]);
      for (let i = 0; i < 3; i++) s.add(dust(w * 1.1, 0.003, 0.003), { tone: 0.3, density: 1.1 }).at([x + w, y - 0.035 + i * 0.035 + (s.rand() - 0.5) * 0.01, 0.002], [0, 0, 0.03]);
      x += 2 * w + 0.02 + 0.05 * s.rand();
    }
  }
  // the one mark that stayed: a dot, and the dust that fell from it
  const dot: V = [-0.62, -0.12, 0.005];
  s.add(sphere(0.02), { tone: 0, shade: 0.2, density: 9 }).at(dot);
  s.add(dust(0.012, 0.11, 0.004), { tone: 0.5, density: 1.6 }).at([dot[0], dot[1] - 0.16, 0.004]);

  // on the ledge: a felt eraser with a wooden back, and two used stubs of chalk
  s.add(box(0.32, 0.07, 0.13), { tone: 0.2, shade: 0.7, density: 1.3, rough: 0.006 }).at([0.86, -0.68, 0.14], [0.25, 0, 0]);
  s.add(box(0.32, 0.03, 0.13), { tone: 0.85, shade: 0.9, density: 1.4 }).at([0.86, -0.63, 0.14], [0.25, 0, 0]);
  s.add(cylinder(0.026, 0.13), { tone: 0.05, shade: 0.7, density: 2.5 }).at([0.3, -0.69, 0.17], [0.5, 0, Math.PI / 2]);
  s.add(cylinder(0.026, 0.09), { tone: 0.1, shade: 0.7, density: 2.5 }).at([-1.25, -0.69, 0.13], [-0.4, 0, Math.PI / 2]);
  s.add(dust(0.5, 0.004, 0.05), { tone: 0.6, density: 0.5 }).at([-0.2, -0.71, 0.14]);

  // the chalk: lying on the ledge (A), raised to the dot and held there (B)
  s.add(cylinder(0.032, 0.3), { glow: true, density: 6 }).at([-0.38, -0.683, 0.15], [0.3, 0, Math.PI / 2]).then([dot[0] + 0.1, dot[1] - 0.085, 0.13], [0.2, -0.9, 0.75]);
}
