// The SMART Framework: A Hierarchical Model for Moving Generative AI in Psychotherapy from Capability to Clinical Utility (2026)
// A small stone amphitheatre with five tiers. On the stage: the two people of the therapy session.
// Every tier is one step closer to them; a small seat-stone marks each level, and one clay stone is on
// its way down from the highest row to the edge of the stage.
import { type Scene, type V, mesh, disc, cone, sphere, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'המאמר מציע מסגרת של חמש רמות לשילוב בינה מלאכותית יוצרת בפסיכותרפיה, מאימון מטפלים בלי מגע עם מטופלים ועד השתתפות בתוך הפגישה עצמה, וככל שמתקרבים למטופל עולות דרישות הפיקוח והאתיקה. באיור: אמפיתיאטרון של חמש מדרגות סביב במה עם שתי דמויות, ואבן אחת שיורדת מדרגה אחר מדרגה אל הבמה.',
    en: 'The paper proposes a five-level framework for integrating generative AI into psychotherapy, from training clinicians with no patient contact to taking part in the session itself; the closer to the patient, the higher the demands of oversight and ethics. The picture: an amphitheatre of five tiers around a stage with two figures, and one stone coming down, tier by tier, towards the stage.',
  };
  const G: V = [0.12, 0.62, 0], O: V = [0, -0.42, 0.1];
  const W = (x: number, y: number, z: number): V => { const q = rotate([x, y, z], G); return [O[0] + q[0], O[1] + q[1], O[2] + q[2]]; };
  const r0 = 0.5, step = 0.25, rise = 0.15, seg = 40, a0 = -0.25, a1 = Math.PI + 0.25;
  const P = (r: number, y: number, a: number): V => [r * Math.cos(a), y, -r * Math.sin(a)];
  // five tiers (tread and riser), the far half of the bowl, open towards us
  for (let i = 0; i < 5; i++) {
    const tread: V[][] = [], riser: V[][] = [], ri = r0 + i * step, y = (i + 1) * rise;
    for (let k = 0; k < seg; k++) {
      const a = a0 + ((a1 - a0) * k) / seg, b = a0 + ((a1 - a0) * (k + 1)) / seg;
      tread.push([P(ri, y, a), P(ri + step, y, a), P(ri + step, y, b)], [P(ri, y, a), P(ri + step, y, b), P(ri, y, b)]);
      riser.push([P(ri, y - rise, a), P(ri, y, a), P(ri, y, b)], [P(ri, y - rise, a), P(ri, y, b), P(ri, y - rise, b)]);
    }
    s.add(mesh(tread), { tone: 0.62, shade: 0.8, density: 0.75, rough: 0.004 }).at(O, G);
    s.add(mesh(riser), { tone: 0.2, shade: 1, density: 2.2 }).at(O, G);
  }
  // the stage and the two people on it: simple faceless figures turned towards each other
  s.add(disc(r0), { tone: 0.78, density: 0.7, rough: 0.004 }).at(W(0, 0, 0), G);
  for (const sx of [-1, 1]) {
    s.add(cone(0.075, 0.03, 0.24), { tone: 0.1, shade: 1, density: 5 }).at(W(sx * 0.13, 0.12, 0.05), [G[0], G[1], -sx * 0.12]);
    s.add(sphere(0.045), { tone: 0.1, shade: 1, density: 6 }).at(W(sx * 0.115, 0.29, 0.05));
  }
  // one seat-stone on each tier, coming round and down like a stair
  const seat = (i: number): V => { const a = 2.55 - (4 - i) * 0.42; return W(...P(r0 + (i + 0.5) * step, (i + 1) * rise + 0.04, a)); };
  for (let i = 0; i < 5; i++) s.add(sphere(0.04), { tone: 0.3, shade: 1, density: 6 }).at(seat(i));
  // the clay stone: from the top row (far from the session) to the edge of the stage (inside it)
  s.add(sphere(0.055), { glow: true, density: 10 }).at(W(...P(r0 + 4.5 * step, 5 * rise + 0.055, 2.3))).then(W(...P(r0 - 0.1, 0.055, 0.6)));
}
