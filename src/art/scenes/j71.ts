// Generative AI as a de facto mental health provider: a policy brief and urgent call for regulation (2026)
// A lawn seen from above. The paved walk takes the long way round; across the grass runs the worn track
// that people actually take. The picture's point is the first paving stones being laid on that track:
// the brief does not ask people to go back to the pavement, it asks someone to pave where they walk.
import { type Scene, type V, box, ellipsoid, dust, sheet, bezier, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'מיליוני אנשים כבר פונים לבינה מלאכותית כללית לתמיכה נפשית, בלי שמישהו תכנן או הסדיר את זה; נייר המדיניות ממפה את הסיכויים והסיכונים וקורא לרגולציה. באיור: מדשאה עם שביל מרוצף שעושה עיקוף ארוך, שביל עפר שנכבש ברגליים בקיצור הדרך, ואבני הריצוף הראשונות שמונחות עליו.',
    en: 'Millions already turn to general-purpose AI for mental health support, though nobody planned or regulated it; the policy brief maps the promise and the risks and calls for regulation. The picture: a lawn with a paved walk that takes the long way round, a dirt track worn by feet along the shortcut, and the first paving stones being laid on it.',
  };
  const TILT = 0.92, c = Math.cos(TILT), sn = Math.sin(TILT);
  const P = (u: number, h: number, v: number): V => { const p = rotate([u, h, v], [0, TILT, 0]); return [p[0], p[1] - 0.06, p[2]]; }; // a point on the lawn
  const G = (yaw: number): V => [Math.atan2(Math.sin(yaw), c * Math.cos(yaw)), Math.asin(sn * Math.cos(yaw)), Math.atan2(sn * Math.sin(yaw), c)]; // turned on the lawn, then tilted with it

  // the lawn: a few pale flecks of grass, no more
  s.add(sheet(3.9, 2.5), { tone: 0.95, density: 0.035, rough: 0.008 }).at(P(0, 0, 0), G(0));

  // the official walk: up the left side, round the corner, along the far side
  for (let v = 1.12; v > -0.62; v -= 0.215) s.add(box(0.27, 0.02, 0.195), { tone: 0.06, shade: 0.45 }).at(P(-1.2, 0.01, v), G(0));
  for (let u = -1.2; u < 2.5; u += 0.215) s.add(box(0.195, 0.02, 0.27), { tone: 0.06, shade: 0.45 }).at(P(u, 0.01, -0.8), G(0));

  // the shortcut: a soft ribbon of bare earth, and the footprints that made it
  const track = bezier([-1.02, 0, 0.9], [-0.5, 0, 0.42], [0.3, 0, -0.02], [1.34, 0, -0.62], 120);
  const dir = (i: number): [number, number] => { const a = track[Math.max(0, i - 1)], b = track[Math.min(track.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[2] - a[2]); return [(b[0] - a[0]) / l, (b[2] - a[2]) / l]; };
  track.forEach((p, i) => { if (i % 2 === 0) s.add(dust(0.052, 0.002, 0.052), { tone: 0.8, density: 2.6 }).at(P(p[0], 0.004, p[2]), G(0)); });
  for (let k = 0; k < 96; k++) {
    const i = 14 + Math.floor(s.rand() * 104), [tu, tv] = dir(i), side = (k % 2 ? 1 : -1) * (0.012 + 0.03 * s.rand());
    s.add(ellipsoid(0.009, 0.002, 0.022), { tone: 0.0, shade: 0.2, density: 6 }).at(P(track[i][0] - tv * side, 0.008, track[i][2] + tu * side), G(Math.atan2(tu, tv) + (s.rand() - 0.5) * 0.3));
  }

  // the first paving stones: a small stack at the mouth of the track (A), laid along it (B); the leading one in clay
  const along = (dist: number) => { let i = 0, l = 0; while (l < dist) { i++; l += Math.hypot(track[i][0] - track[i - 1][0], track[i][2] - track[i - 1][2]); } return i; };
  for (let k = 0; k < 5; k++) {
    const i = along(0.12 + k * 0.262), [tu, tv] = dir(i), lead = k === 4;
    s.add(box(0.22, 0.024, 0.15), lead ? { glow: true, density: 5 } : { tone: 0.02, shade: 0.5, density: 2.4 })
      .at(P(-0.62 + 0.012 * k, 0.014 + 0.03 * k, 0.86 - 0.008 * k), G(0.25 + 0.07 * (k % 3)))
      .then(P(track[i][0], 0.014, track[i][2]), G(Math.atan2(-tv, tu)));
  }
}
