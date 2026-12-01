// Horizontal Vestibulo-Ocular Reflex Deficit as a Biomarker for Clinical Disease Onset, Severity, and Progression of Machado-Joseph Disease (2023)
// The reflex in one picture: when the head turns, the eye must turn back by exactly as much, so the gaze
// stays on its target. A pointer on a turntable should hold its aim; here the table turns and the aim slips.
import { type Scene, type V, cylinder, ring, tube, sphere, sheet, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר בוחן אם פגיעה ברפלקס שמייצב את המבט בזמן סיבוב הראש יכולה לשמש סמן להופעה, לחומרה ולהתקדמות של מחלת מצ׳אדו ג׳וזף. באיור: מחוג על דיסקה מסתובבת שאמור להישאר מכוון אל המטרה, וכשהדיסקה מסתובבת הכיוון שלו נשמט ממנה.',
    en: 'The paper examines whether a deficit in the reflex that steadies the gaze while the head turns can serve as a marker of the onset, severity and progression of Machado-Joseph disease. The picture: a pointer on a turntable that should stay aimed at its target; when the table turns, its aim slips away.',
  };
  const T: V = [0, 0.42, 0], C: V = [-0.55, -0.28, 0.1], TURN = 0.7, SLIP = 0.4; // the table turns by TURN, the pointer makes up for only part of it
  // rotation of something that first turns by a about the table's own axis and is then tilted with the table
  const spin = (a: number, roll = 0): V => { const ax = (v: V) => rotate(rotate(v, [a, 0, roll]), T), ex = ax([1, 0, 0]), ey = ax([0, 1, 0]), ez = ax([0, 0, 1]); return [Math.atan2(ez[0], ez[2]), -Math.asin(Math.max(-1, Math.min(1, ez[1]))), Math.atan2(ex[1], ey[1])]; };
  const up = (h: number): V => { const o = rotate([0, h, 0], T); return [C[0] + o[0], C[1] + o[1], C[2] + o[2]]; };
  // the turntable: a thick disc with tick marks on its rim and one bold index mark (the head)
  s.add(cylinder(0.95, 0.09), { tone: 0.5, shade: 1, density: 0.9 }).at(C, T);
  s.add(ring(0.6, 0.63), { tone: 0.15, density: 5 }).at(up(0.05), T);
  for (let k = 0; k < 36; k++) {
    const a = (k / 36) * Math.PI * 2, r0 = k % 3 ? 0.84 : 0.76, bold = k === 0;
    s.add(tube([[r0 * Math.cos(a), 0, r0 * Math.sin(a)], [0.92 * Math.cos(a), 0, 0.92 * Math.sin(a)]], bold ? 0.02 : 0.007), { tone: 0.05, density: bold ? 7 : 8 }).at(up(0.05), T).then(up(0.05), spin(TURN));
  }
  s.add(cylinder(0.3, 0.1), { tone: 0.2, shade: 1, density: 1.5 }).at(up(-0.1), T);
  // the pointer (the eye): a hub and a long needle that reaches out to the target
  s.add(sphere(0.13), { tone: 0.25, shade: 1, density: 3 }).at(up(0.17));
  s.add(cylinder(0.035, 0.14), { tone: 0.1, density: 5 }).at(up(0.1), T);
  s.add(tube([[0, 0, 0], [1.75, 0, 0]], 0.012), { tone: 0.05, density: 9 }).at(up(0.17), T).then(up(0.17), spin(SLIP));
  // where the gaze should rest: the target and the faint true line to it
  const tgt = (d: number): V => { const o = rotate([d, 0.17, 0], T); return [C[0] + o[0], C[1] + o[1], C[2] + o[2]]; };
  for (let k = 0; k < 16; k++) s.add(sphere(0.008), { tone: 0.4, density: 30 }).at(tgt(0.3 + k * 0.1));
  s.add(sphere(0.085), { glow: true, density: 9 }).at(tgt(1.95));
  s.add(ring(0.13, 0.145), { tone: 0.2, density: 6 }).at(tgt(1.95), [0, 0, Math.PI / 2]);
  s.add(sheet(4, 2.4), { tone: 0.82, rough: 0.012, density: 0.07 }).at(up(-0.16), T);
}
