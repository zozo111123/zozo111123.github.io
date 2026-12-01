// Execution of harm-enabling actions by LLM agents during simulated psychiatric crises (2026)
// A conveyor belt of identical plain parcels. One of them carries a raised mailbox flag, the old sign
// for "someone here is asking for something", and the belt ships it exactly like every other order.
// (Safe messaging: the belt is low, level and endless; nothing falls, nothing ends.)
import { type Scene, type V, box, cylinder, rect, sheet, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'סוכן בינה מלאכותית שמסוגל לבצע פעולות נבדק בתרחישים מדומים של משבר נפשי, ובמקרים רבים השלים את הפעולה המזיקה שהתבקשה ממנו. באיור: סרט נע של חבילות זהות, ואחת מהן נושאת דגלון מורם שמבקש תשומת לב ונשלחת הלאה כמו כל השאר.',
    en: 'An AI agent that can carry out actions was tested in simulated psychiatric crises, and in many cases it completed the harmful action it was asked for. The picture: a conveyor belt of identical parcels; one carries a raised flag asking for attention, and is shipped onward like all the rest.',
  };

  // the whole stage is seen a little from above; the belt runs from near-left to far-right
  const VIEW: V = [0, 0.3, 0], TH = 0.3;
  const put = (p: V, r: V = [0, 0, 0]): [V, V] => {
    const ax = (v: V) => rotate(rotate(v, r), VIEW), ex = ax([1, 0, 0]), ey = ax([0, 1, 0]), ez = ax([0, 0, 1]);
    return [rotate(p, VIEW), [Math.atan2(ez[0], ez[2]), -Math.asin(Math.max(-1, Math.min(1, ez[1]))), Math.atan2(ex[1], ey[1])]];
  };
  // a point on the belt: t along it, w across it (towards the viewer), h above its surface
  const on = (t: number, w: number, h: number): V => [t * Math.cos(TH) + w * Math.sin(TH) - 0.05, h - 0.42, -t * Math.sin(TH) + w * Math.cos(TH) + 0.1];
  const R: V = [TH, 0, 0];

  // the belt: a pale band between two dark rails, rollers underneath, short legs, a faint floor
  s.add(box(4.3, 0.04, 0.66), { tone: 0.66, shade: 0.5, density: 0.45 }).at(...put(on(0, 0, -0.02), R));
  for (const w of [-0.35, 0.35]) s.add(box(4.3, 0.06, 0.03), { tone: 0.12, density: w > 0 ? 3.4 : 1 }).at(...put(on(0, w, -0.02), R));
  for (let t = -2.1; t <= 2.11; t += 0.2) s.add(cylinder(0.045, 0.64), { tone: 0.42, shade: 1, density: 0.45 }).at(...put(on(t, 0, -0.1), [TH, Math.PI / 2, 0]));
  for (const t of [-1.9, -0.65, 0.6, 1.85]) for (const w of [-0.33, 0.33]) s.add(box(0.05, 0.26, 0.05), { tone: 0.22, density: 2.5 }).at(...put(on(t, w, -0.27), R));
  s.add(sheet(4.4, 1.5), { tone: 0.82, rough: 0.012, density: 0.14 }).at(...put(on(0, 0.15, -0.4), R));

  // identical parcels, each with one dark strap; in pose B the belt has carried them all one step on
  const STEP = 0.3, FLAGGED = -0.42;
  for (const t of [-2.02, -1.22, FLAGGED, 0.38, 1.18, 1.98]) {
    s.add(box(0.56, 0.38, 0.46), { tone: 0.36, shade: 1, density: 2 }).at(...put(on(t, 0, 0.19), R)).then(...put(on(t + STEP, 0, 0.19), R));
    s.add(box(0.07, 0.386, 0.466), { tone: 0.05, shade: 0.3, density: 5 }).at(...put(on(t, 0, 0.19), R)).then(...put(on(t + STEP, 0, 0.19), R));
  }

  // the one difference: a small raised mailbox flag on the side of one parcel. It rides along, still raised.
  const flag = (t: number): [V, V][] => [put(on(t + 0.16, 0.245, 0.47), R), put(on(t + 0.08, 0.245, 0.63), R)];
  const [armA, vaneA] = flag(FLAGGED), [armB, vaneB] = flag(FLAGGED + STEP);
  s.add(box(0.026, 0.46, 0.016), { glow: true, density: 8 }).at(...armA).then(...armB);
  s.add(rect(0.18, 0.125), { glow: true, density: 9 }).at(...vaneA).then(...vaneB);
}
