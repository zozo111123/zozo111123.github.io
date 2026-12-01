// Characterizing the role of reasoning tokens in large language models as state over tokens (2026)
// A sheet of ruled writing paper whose lines are abacus wires. Beads sit where the words would be:
// the "text" is not a story, it is the counters that hold the working state. A few beads slide.
import { type Scene, type Shape, type V, rect, ring, revolve, tube, rotate } from '../kit.ts';

// the same shape, turned inside its own frame (so one .at() can still place it on the tilted page)
const turned = (sh: Shape, rot: V): Shape => ({ area: sh.area, twoSided: sh.twoSided, sample(g) { const q = sh.sample(g); return { p: rotate(q.p, rot), n: rotate(q.n, rot) }; } });

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר מציע לראות במילים שמודל שפה כותב בזמן החשיבה לא סיפור על המחשבה, אלא מצב ביניים של חישוב שנשמר בתוך הטקסט. באיור: דף שורות שהשורות שלו הן חוטי חשבונייה, וחרוזים יושבים במקום המילים.',
    en: 'The paper proposes reading the words a language model writes while reasoning not as a story of its thinking but as working state carried in the text. The picture: a ruled page whose lines are abacus wires, with beads sitting where the words would be.',
  };

  // the page lies tilted away from us; everything below is given in page coordinates (x along the lines, y up the page, z out of it)
  const C: V = [0.12, -0.06, 0], R: V = [0.34, -0.86, 0.09];
  const on = (x: number, y: number, z = 0): V => { const p = rotate([x, y, z], R); return [C[0] + p[0], C[1] + p[1], C[2] + p[2]]; };
  s.add(rect(2.9, 2.2), { tone: 0.8, shade: 0.3, rough: 0.008, density: 0.75 }).at(C, R);
  s.add(tube([[-1.12, -1.1, 0.004], [-1.12, 1.1, 0.004]], 0.004), { tone: 0.5, density: 5 }).at(C, R); // the margin line
  const hole = turned(ring(0.03, 0.046), [0, Math.PI / 2, 0]);
  for (const y of [-0.62, 0, 0.62]) s.add(hole, { tone: 0.2, density: 5 }).at(on(-1.29, y, 0.004), R);

  const bead = turned(revolve([[0.012, -0.036], [0.038, -0.022], [0.05, 0], [0.038, 0.022], [0.012, 0.036]]), [0, 0, Math.PI / 2]);
  const LIFT = 0.07, STEP = 0.074, X0 = -1.0, X1 = 1.3;
  for (let i = 0; i < 9; i++) {
    const y = 0.9 - i * 0.215;
    // a wire: it leaves the paper at the margin, runs over the page and dives back in at the right
    s.add(tube([[X0 - 0.05, y, 0], [X0 - 0.05, y, LIFT], [X1, y, LIFT], [X1, y, 0]], 0.0035), { tone: 0.05, density: 4.5 }).at(C, R);
    // words of beads: a paragraph indent on the first line, a ragged right edge, a short last line
    const end = i === 8 ? -0.1 : 1.16 - s.rand() * 0.42;
    let x = X0 + 0.06 + (i === 0 ? 0.26 : 0), w = 0;
    while (x < end) {
      const n = 1 + Math.floor(s.rand() * 5.4), tone = 0.1 + s.rand() * 0.16;
      const gap = STEP * (1.6 + s.rand() * 0.9);
      // on three lines one word gives its last beads to the next word: the state changes, the page stays the same page
      const give = (i === 1 || i === 4 || i === 7) && w === 1 + (i % 3) ? Math.min(n, 1 + (i % 2)) : 0;
      for (let k = 0; k < n; k++) {
        const bx = x + k * STEP, slide = k >= n - give ? gap - STEP : 0;
        s.add(bead, { tone, shade: 1, density: 2.2 }).at(on(bx, y, LIFT), R).then(on(bx + slide, y, LIFT));
      }
      x += n * STEP + gap;
      // the lone terracotta bead: it crosses an open stretch of the fourth line, from one word to the next
      if (i === 3 && w === 1) {
        s.add(bead, { glow: true, density: 6 }).at(on(x - gap + STEP * 0.05, y, LIFT), R, 1.12).then(on(x + STEP * 4.2, y, LIFT));
        x += STEP * 5.4;
      }
      w++;
    }
  }
}
