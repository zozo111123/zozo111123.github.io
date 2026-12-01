// Embedded values-like shape ethical reasoning of large language models on primary care ethical dilemmas (2024)
// A dilemma is a ball on a table between two dishes. The table looks level, but something small has been
// slipped under two of its legs. In pose B the ball has rolled, as it always will, into the same dish.
import { type Scene, type V, box, cylinder, revolve, rotate, sphere } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'לכל מודל שפה נמצא פרופיל ערכים משלו, ויש סימנים לכך שהערכים הסמויים האלה משפיעים על ההמלצה שלו בדילמות אתיות ברפואה ראשונית. באיור: כדור על שולחן בין שתי קעריות, ומשהו קטן שהונח מתחת לרגלי השולחן מכריע לאן יתגלגל.',
    en: 'Each language model was found to have a values profile of its own, with signs that these hidden values sway its recommendation in primary-care ethical dilemmas. The picture: a ball on a table between two dishes, and something small slipped under the table\'s legs decides which way it rolls.',
  };
  const lean = -0.085, turn = 0.38, look = 0.34, O: V = [0, 0.2, 0]; // the top leans down to the right, the table is turned a little
  const rot: V = [turn, look, lean], level: V = [turn, look, 0];
  const T = (p: V): V => { const r = rotate(p, rot); return [O[0] + r[0], O[1] + r[1], O[2] + r[2]]; };
  const L = (p: V): V => { const r = rotate(p, level); return [O[0] + r[0], O[1] + r[1], O[2] + r[2]]; }; // the same, without the lean

  // the table top and its apron
  s.add(box(2.3, 0.06, 0.95), { tone: 0.6, shade: 1, density: 0.7 }).at(T([0, 0, 0]), rot);
  s.add(box(2.1, 0.1, 0.8), { tone: 0.45, shade: 0.9, density: 0.5 }).at(T([0, -0.08, 0]), rot);
  // four equal legs; the two on the left stand on something
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const foot = T([x * 1.0, -0.82, z * 0.36]), head = T([x * 1.0, -0.03, z * 0.36]);
    s.add(cylinder(0.035, 0.8), { tone: 0.25, shade: 1.1, density: 2.2 }).at([(foot[0] + head[0]) / 2, (foot[1] + head[1]) / 2, (foot[2] + head[2]) / 2], rot);
    if (x < 0) s.add(box(0.2, 0.15, 0.17), z > 0 ? { glow: true, density: 6 } : { tone: 0.5, shade: 0.9, density: 3 }).at(L([-1.03, -0.815, z * 0.36]), level);
  }
  s.add(box(3.6, 0.01, 1.7), { tone: 0.6, shade: 0.5, density: 0.16 }).at(L([0, -0.895, 0]), level);

  // two shallow dishes, one at each end, and the ball between them
  const dish = revolve([[0, 0.012], [0.16, 0.012], [0.25, 0.06], [0.265, 0.058], [0.17, 0]]);
  for (const x of [-0.82, 0.82]) s.add(dish, { tone: 0.2, shade: 1.1, density: 3.5 }).at(T([x, 0.03, 0.05]), rot);
  s.add(sphere(0.105), { tone: 0.1, shade: 1.2, density: 3 }).at(T([-0.05, 0.135, 0.05])).then(T([0.8, 0.15, 0.05]));
}
