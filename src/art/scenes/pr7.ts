// Inference-Time Self-Guidance for Conversational Safety in Delusion-Related Interactions (2026)
// A gyroscope in its gimbal rings. The frame around it is tilted further and further; the wheel
// inside, kept steady by nothing but its own turning, holds its axis upright.
import { type Scene, type V, torus, cylinder, tube, sphere, cone, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'המחקר בדק שיטה לשמירה על בטיחות בשיחות רגישות שקשורות למחשבות שווא: מודל השפה מנסח לעצמו קווים מנחים לפני כל תשובה. נמצא שהשיטה הפחיתה תשובות שמחזקות מחשבות שווא והגבירה תגובות בטיחות. באיור: גירוסקופ שהמסגרת שלו נוטה, והגלגל שבתוכו שומר על ציר ישר בכוח הסיבוב של עצמו.',
    en: 'The study tested a way to keep sensitive, delusion-related conversations safe: the language model drafts guidance for itself before each reply. This reduced replies that confirm delusional beliefs and increased safety responses. The picture: a gyroscope whose frame tilts while the wheel inside keeps its axis upright by its own spin.',
  };
  const C: V = [0.05, 0.08, 0], A: V = [0, 0, 0.06], B: V = [0.5, 0, 0.62]; // the tilt of the frame in the two poses
  const framed = (p: V, r: V): [V, V] => { const q = rotate(p, r); return [[C[0] + q[0], C[1] + q[1], C[2] + q[2]], r]; };
  // outer gimbal: two crossed rings and the foot it stands on; all of it leans over in pose B
  const ring = (extra: V, tone: number) => s.add(torus(0.82, 0.022), { tone, shade: 1, density: 2 }).at(C, [A[0] + extra[0], extra[1], A[2] + extra[2]]).then(C, [B[0] + extra[0], extra[1], B[2] + extra[2]]);
  ring([0, Math.PI / 2, 0], 0.2);
  ring([Math.PI / 2, Math.PI / 2, 0], 0.45);
  const foot = (r: V) => framed([0, -1.0, 0], r), stem = (r: V) => framed([0, -0.9, 0], r);
  s.add(cone(0.34, 0.06, 0.2), { tone: 0.3, shade: 1, density: 1.6 }).at(...foot(A)).then(...foot(B));
  s.add(cylinder(0.03, 0.14), { tone: 0.2, density: 4 }).at(...stem(A)).then(...stem(B));
  // inner gimbal ring: follows the frame only halfway
  s.add(torus(0.68, 0.016), { tone: 0.3, density: 2.6 }).at(C, [0.2, 0, 0.03]).then(C, [0.9, 0, 0.2]);
  // the wheel and its axle: they do not lean, the wheel only spins
  s.add(cylinder(0.5, 0.05), { tone: 0.15, shade: 1.1, density: 1.5 }).at(C);
  s.add(torus(0.5, 0.045), { tone: 0.05, shade: 1, density: 2.6 }).at(C);
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI * k) / 6;
    s.add(tube([[-0.5 * Math.cos(a), 0.03, -0.5 * Math.sin(a)], [0.5 * Math.cos(a), 0.03, 0.5 * Math.sin(a)]], 0.008), { tone: 0.5, density: 5 }).at(C).then(C, [1.1, 0, 0]);
  }
  s.add(tube([[0, -0.66, 0], [0, 0.66, 0]], 0.016), { tone: 0.1, density: 7 }).at(C);
  s.add(sphere(0.05), { glow: true, density: 12 }).at([C[0], C[1] + 0.68, C[2]]);
  s.add(sphere(0.03), { tone: 0.1, density: 8 }).at([C[0], C[1] - 0.68, C[2]]);
  // faint gusts pushing on the frame
  for (const y of [0.55, 0.2, -0.3]) s.add(tube([[-1.7, y, -0.4], [-1.25, y + 0.03, -0.4]], 0.004), { tone: 0.7, density: 8 }).then([0.22, 0.02, 0]);
}
