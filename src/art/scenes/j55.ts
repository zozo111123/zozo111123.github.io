// Factor analyses across lifespan: based on composite scores derived from the Rey Auditory Verbal Learning Test (2025)
// Seen as a total score, memory looks like one rope. Looked at closely it is a braid of three strands
// (learning, storage, retrieval), and it is the same three strands along its whole length.
import { type Scene, type V, tube, torus, path, bezier } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'ניתוח גורמים של מבחן זיכרון מילולי מצא שמאחורי הציון הכולל מסתתרים שלושה תהליכים נפרדים, למידה, אחסון ושליפה, ושהמבנה הזה נשמר לאורך החיים. באיור: צמה שנראית כחבל אחד, ונפרמת לשלוש הקווצות שמהן היא עשויה.',
    en: 'A factor analysis of a verbal memory test found three distinct processes behind the total score, learning, storage and retrieval, and that this structure holds across the lifespan. The picture: a braid that looks like one rope and comes apart into the three strands it is made of.',
  };
  const O: V = [-0.05, -0.02, 0.1], ROLL = 0.2, YAW = 0.25, TURNS = 5.5 * Math.PI, A = 0.13, B = 0.09, L = 2.1;
  const tones = [0.12, 0.42, 0.68], fan = [0.62, -0.52, 0.06], open = [0.2, -0.22, 0];
  for (let i = 0; i < 3; i++) {
    const ph = (i * 2 * Math.PI) / 3, at = (t: number): V => [-L + L * t, A * Math.sin(TURNS * t + ph), B * Math.sin(2 * (TURNS * t + ph))];
    const mat = { tone: tones[i], shade: 1, density: 1.5 };
    // the braided part: tight, long, running off the left edge
    s.add(tube(path(at, 220), 0.058), mat).at(O, [YAW, 0, ROLL]);
    // the loose part: each strand leaves the knot on its own way; in pose B the outer two swing wider
    const e = at(1), free = bezier(e, [0.45, e[1] * 1.2, e[2]], [0.8, fan[i] * 0.5, 0], [1.9, fan[i], (i - 1) * 0.25], 40);
    s.add(tube(free, 0.058), mat).at(O, [YAW, 0, ROLL]).then(O, [YAW, 0, ROLL + open[i]]);
    // fine fibres on every strand, so it reads as twisted yarn
    s.add(tube(path(at, 220), 0.066), { tone: 0.05, density: 0.5, rough: 0.004 }).at(O, [YAW, 0, ROLL]);
    s.add(tube(free, 0.066), { tone: 0.05, density: 0.5, rough: 0.004 }).at(O, [YAW, 0, ROLL]).then(O, [YAW, 0, ROLL + open[i]]);
  }
  // the band where the braid opens
  s.add(torus(0.19, 0.035), { glow: true, density: 4 }).at(O, [YAW, 0, ROLL + Math.PI / 2], 1).then(O, [YAW, 0, ROLL + Math.PI / 2], 0.92);
}
