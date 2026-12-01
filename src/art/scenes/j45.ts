// A controlled trial examining large language model conformity in psychiatric assessment using the Asch paradigm (2025)
// Metronomes are built to keep their own time. Five of them stand in a row with their arms leaning the
// same wrong way; the sixth, which had its own beat, swings over and joins them.
import { type Scene, type V, mesh, tube, box, sheet, cylinder } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'בניסוי בהשראת אש, מודל שפה שענה נכון כשהיה לבדו נטה ליישר קו עם תשובות שגויות של עמיתים, ובמיוחד בהערכה פסיכיאטרית שבה אי הוודאות גבוהה. באיור: חמישה מטרונומים שנוטים כולם לאותו צד, והשישי שעוזב את הקצב שלו ומצטרף אליהם.',
    en: 'In an Asch-style experiment, a language model that answered correctly on its own tended to fall in line with wrong answers from peers, most of all in psychiatric assessment, where uncertainty is high. The picture: five metronomes all leaning the same way, and a sixth that gives up its own beat and joins them.',
  };
  const body = (b: number, t: number, h: number): V[][] => {
    const q = (x: number, z: number, top: boolean): V => [x * (top ? t : b), top ? h : 0, z * (top ? t : b)], c: [number, number][] = [[-1, 1], [1, 1], [1, -1], [-1, -1]], tris: V[][] = [];
    c.forEach((p, i) => { const n = c[(i + 1) % 4]; tris.push([q(p[0], p[1], false), q(n[0], n[1], false), q(n[0], n[1], true)], [q(p[0], p[1], false), q(n[0], n[1], true), q(p[0], p[1], true)]); });
    return tris;
  };
  const metronome = (p: V, k: number, yaw: number, leanA: number, leanB: number, mine: boolean) => {
    const dense = mine ? 1 : 1.6, f: V = [Math.sin(yaw) * 0.2 * k, 0.16 * k, Math.cos(yaw) * 0.2 * k], pivot: V = [p[0] + f[0], p[1] + f[1], p[2] + f[2]];
    s.add(mesh(body(0.25, 0.08, 0.95)), { tone: mine ? 0.26 : 0.5, shade: 1.1, density: mine ? 2.2 : 1.8 }).at(p, [yaw, 0, 0], k);
    s.add(box(0.56, 0.05, 0.56), { tone: 0.15, density: dense * 2 }).at([p[0], p[1] - 0.02 * k, p[2]], [yaw, 0, 0], k);
    s.add(cylinder(0.035, 0.03), { tone: 0.05, density: 8 }).at(pivot, [yaw, Math.PI / 2, 0], k);
    // the arm and its sliding weight swing about the pivot
    s.add(tube([[0, 0, 0], [0, 0.86, 0]], 0.012), { tone: 0.05, density: 9 }).at(pivot, [yaw, -0.1, leanA], k).then(pivot, [yaw, -0.1, leanB]);
    s.add(mesh(body(0.07, 0.045, 0.11).map((t) => t.map((v): V => [v[0], v[1] + 0.52, v[2]]))), mine ? { glow: true, density: 9 } : { tone: 0.1, density: 9 }).at(pivot, [yaw, -0.1, leanA], k).then(pivot, [yaw, -0.1, leanB]);
  };
  const WRONG = -0.5;
  // the five who agree: a receding row, all at the same wrong angle, barely moving
  for (let i = 0; i < 5; i++) metronome([1.35 - i * 0.42, -0.42 - i * 0.02, -0.95 + i * 0.2], 0.62, -0.2, WRONG, WRONG - 0.04, false);
  // the sixth, in front: upright and on its own beat in pose A, leaning with the others in pose B
  metronome([-0.82, -0.82, 0.55], 1.45, 0.25, 0.42, WRONG, true);
  s.add(sheet(4, 2.2), { tone: 0.8, rough: 0.012, density: 0.12 }).at([0.1, -0.84, -0.1]);
}
