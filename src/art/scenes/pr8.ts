// From physical to virtual settings: The transferability and extension of cultic control mechanisms
// in conversational and agentic AI (2026)
// Behind, the old kind of enclosure: a heavy round wall of stone, tied to its place, now standing empty.
// In front, the new kind: a circle of thin stakes with nothing between them, around a single small seat.
// It needs no stone and no place. When the seat moves, the circle moves with it.
import { type Scene, type V, TAU, box, cylinder, tube, torus, sphere, sheet, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר בוחן אילו ממנגנוני השליטה שתוארו בחקר הכתות עוברים למרחב וירטואלי שבו חלק מההשפעה נעשה בידי בינה מלאכותית, ומה מתווסף שם: קרבה אישית בקנה מידה בלתי מוגבל, זיכרון מלא וחד-צדדי, ושליטה שנמשכת גם אחרי שהקשר נגמר. באיור: חומת אבן עגולה שנשארה ריקה במקומה, ומעגל של יתדות דקות סביב מושב אחד, שזז איתו לכל מקום.',
    en: 'The paper examines which of the control mechanisms described in research on cults carry over to virtual settings where part of the influence is performed by AI, and what is added there: personal closeness at unlimited scale, complete one-sided memory, and control that lasts after the relationship ends. The picture: a round stone wall left empty in its place, and a circle of thin stakes around one seat, moving with it wherever it goes.',
  };
  const C: V = [0, -0.34, 0], TILT = 0.5, c = Math.cos(TILT), sn = Math.sin(TILT);
  const P = (u: number, h: number, v: number): V => { const q = rotate([u, h, v], [0, TILT, 0]); return [C[0] + q[0], C[1] + q[1], C[2] + q[2]]; }; // a point on the ground
  const G = (yaw: number): V => [Math.atan2(Math.sin(yaw), c * Math.cos(yaw)), Math.asin(sn * Math.cos(yaw)), Math.atan2(sn * Math.sin(yaw), c)]; // turned on the ground, then tipped with it

  // the stone enclosure: four staggered courses of blocks, with one way in (and out) facing the seat
  const SU = -0.74, SV = -0.4, R = 0.76, N = 24, GATE = 0.45, BW = (TAU * R) / N - 0.016, BH = 0.115;
  for (let course = 0; course < 4; course++) for (let i = 0; i < N; i++) {
    const a = ((i + (course % 2) * 0.5) / N) * TAU, off = Math.atan2(Math.sin(a - GATE), Math.cos(a - GATE));
    if (Math.abs(off) < 0.3) continue;
    const r = R + (s.rand() - 0.5) * 0.02;
    const at = P(SU + r * Math.cos(a), 0.06 + course * (BH + 0.01), SV + r * Math.sin(a)), turn = G(-a - Math.PI / 2 + (s.rand() - 0.5) * 0.06);
    s.add(box(BW, BH, 0.13), { tone: 0.5 + 0.22 * s.rand(), shade: 1.15, density: 0.6, rough: 0.004 }).at(at, turn);
    s.add(tube([-0.066, 0.066].flatMap((z) => [[-BW / 2, -BH / 2, z], [BW / 2, -BH / 2, z], [BW / 2, BH / 2, z], [-BW / 2, BH / 2, z], [-BW / 2, -BH / 2, z]] as V[]), 0.003), { tone: 0.12, density: 0.9 }).at(at, turn);
  }
  
  // the way out, in small steps, from the gap to where the seat first stands
  const from: V = [SU + (R + 0.1) * Math.cos(GATE), 0, SV + (R + 0.1) * Math.sin(GATE)], A: V = [0.5, 0, 0.42], B: V = [1.08, 0, 0.2];
  for (let i = 0; i < 9; i++) { const t = i / 9; s.add(sphere(0.009), { tone: 0.35, density: 5 }).at(P(from[0] + (A[0] - 0.46 - from[0]) * t, 0.006, from[2] + (A[2] - from[2]) * t + 0.05 * Math.sin(t * 3.1))); }

  // the travelling circle: stakes, a line scratched on the ground, and the seat in the middle; all of it moves together
  const move = (shape: Parameters<Scene['add']>[0], mat: Parameters<Scene['add']>[1], p: V, yaw = 0) => s.add(shape, mat).at(P(A[0] + p[0], p[1], A[2] + p[2]), G(yaw)).then(P(B[0] + p[0], p[1], B[2] + p[2]));
  const RR = 0.46;
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; move(cylinder(0.009, 0.24), { tone: 0.12, density: 5 }, [RR * Math.cos(a), 0.12, RR * Math.sin(a)]); move(sphere(0.016), { tone: 0.1, density: 5 }, [RR * Math.cos(a), 0.245, RR * Math.sin(a)]); }
  move(torus(RR, 0.003), { tone: 0.4, density: 2.2 }, [0, 0.003, 0]);
  move(cylinder(0.11, 0.028), { glow: true, density: 7 }, [0, 0.21, 0]);
  move(tube([0, 1, 2].flatMap((k) => { const a = (k / 3) * TAU + 0.4; return [[0.055 * Math.cos(a), 0.2, 0.055 * Math.sin(a)], [0.11 * Math.cos(a), 0, 0.11 * Math.sin(a)], [0.055 * Math.cos(a), 0.2, 0.055 * Math.sin(a)]] as V[]; }), 0.008), { tone: 0.12, density: 3.5 }, [0, 0, 0]);
  s.add(sheet(4, 2.2), { tone: 0.76, density: 0.05, rough: 0.005 }).at(P(0, 0, 0.1), G(0));
}
