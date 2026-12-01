// Feasibility and acceptability of the MentiParent AI chatbot for training parental reflective functioning (2026)
// A toy paper theatre: a place to rehearse. On its small stage a grown rod puppet practises turning
// towards a smaller one; what the small one carries inside is the only warm point on the stage.
import { type Scene, type V, box, extrude, sheet, cone, sphere, tube, rect } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'צ׳אטבוט שמאפשר להורים ולאנשי מקצוע לתרגל שיחה עם מתבגר וירטואלי, כדי לחזק את היכולת לראות את עולמו הפנימי של הילד. באיור: תיאטרון בובות קטן מנייר, ובו בובה גדולה מתרגלת התקרבות אל בובה קטנה שמשהו חם מאיר בתוכה.',
    en: 'A chatbot that lets parents and practitioners rehearse a conversation with a virtual adolescent, to strengthen the ability to see the inner world of the child. The picture: a small paper theatre where a grown puppet practises drawing near a smaller one with something warm lit inside it.',
  };
  const yaw = -0.28, Y: V = [yaw, 0, 0];
  const W = (x: number, y: number, z = 0): V => [x * Math.cos(yaw) + z * Math.sin(yaw), y, -x * Math.sin(yaw) + z * Math.cos(yaw)];
  // the theatre front: floor box, two columns, a pediment, a pale backdrop
  s.add(box(2.3, 0.2, 0.7), { tone: 0.2, shade: 1 }).at(W(0, -0.72), Y);
  for (const x of [-1.05, 1.05]) s.add(box(0.17, 1.25, 0.17), { tone: 0.3, shade: 1, density: 1.3 }).at(W(x, 0, 0.26), Y);
  s.add(extrude([[-1.25, 0], [1.25, 0], [1.25, 0.1], [0, 0.42], [-1.25, 0.1]], 0.17), { tone: 0.24, shade: 0.9, density: 1.2 }).at(W(0, 0.62, 0.26), Y);
  s.add(rect(2.1, 1.25), { tone: 0.85, density: 0.3, rough: 0.01 }).at(W(0, 0, -0.33), Y);
  // curtains in soft folds; they draw apart in pose B
  const fold = (x: number) => 0.035 * Math.sin(x * 38);
  for (const side of [-1, 1]) s.add(sheet(0.5, 1.22, fold), { tone: 0.42, shade: 1.1, density: 1.5 })
    .at(W(side * 0.72, 0, 0.2), [yaw, Math.PI / 2, 0]).then(W(side * 0.86, 0, 0.2), [yaw, Math.PI / 2, 0], 0.9);
  // two rod puppets, faceless: a cone for the robe, a ball for the head, a stick from below
  const puppet = (x: number, x2: number, h: number, lean: number, lean2: number, tone: number): [V, V] => {
    const y0 = -0.62, P = (xx: number, l: number, d: number): V => W(xx - d * Math.sin(l), y0 + d * Math.cos(l), -0.02);
    s.add(cone(0.17 * h, 0.045 * h, 0.5 * h), { tone, shade: 1, density: 2 }).at(P(x, lean, 0.25 * h), [yaw, 0, lean]).then(P(x2, lean2, 0.25 * h), [yaw, 0, lean2]);
    s.add(sphere(0.085 * h), { tone: tone + 0.08, shade: 1, density: 2.5 }).at(P(x, lean, 0.57 * h)).then(P(x2, lean2, 0.57 * h));
    s.add(tube([[0, 0, 0], [0, -0.5, 0]], 0.006), { tone: 0.05, density: 12 }).at(P(x, lean, 0)).then(P(x2, lean2, 0));
    return [P(x, lean, 0.33 * h), P(x2, lean2, 0.33 * h)];
  };
  puppet(-0.42, -0.2, 1.25, 0, -0.22, 0.18);
  const [ga, gb] = puppet(0.38, 0.38, 0.8, -0.3, -0.12, 0.5);
  s.add(sphere(0.045), { glow: true, density: 6 }).at(ga).then(gb);
}
