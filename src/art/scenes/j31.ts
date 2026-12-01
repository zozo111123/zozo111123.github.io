// The impact of history of depression and access to weapons on suicide risk assessment: ChatGPT-3.5 vs ChatGPT-4 (2024)
// Careful measurement: a shop balance with its pans resting on top of the beam. One known weight is already
// on the pan; the second waits on the table. A careful assessor puts both on, and the beam answers.
import { type Scene, type V, box, cylinder, revolve, disc, sphere, sheet, tube } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אם שתי גרסאות של מודל שפה משקללות שני גורמי סיכון מוכרים בהערכת סיכון אובדני, ומצא שהגרסה החדשה התייחסה לשילוב ביניהם באופן מורכב יותר. באיור: מאזניים שעל הכף שלהם מונחת משקולת אחת, והמשקולת השנייה מצטרפת אליה ומשנה את השקילה.',
    en: 'The study examined whether two versions of a language model weigh two known risk factors when assessing suicide risk, and found the newer version treated their combination in a more nuanced way. The picture: a balance with one weight on its pan; the second weight joins it and changes the reading.',
  };
  const PIV: V = [-0.1, -0.2, 0], YAW = 0.3, ARM = 0.95, TA = -0.05, TB = -0.2, c = Math.cos(YAW), sn = Math.sin(YAW);
  const end = (side: number, tilt: number, up = 0): V => [PIV[0] + side * ARM * Math.cos(tilt) * c, PIV[1] + side * ARM * Math.sin(tilt) + up, PIV[2] - side * ARM * Math.cos(tilt) * sn];
  // base, column, beam
  s.add(box(1.5, 0.12, 0.5), { tone: 0.2, shade: 1, density: 1.4 }).at([PIV[0], -0.74, 0], [YAW, 0, 0]);
  s.add(revolve([[0.14, 0], [0.07, 0.1], [0.05, 0.4], [0.08, 0.48]]), { tone: 0.3, shade: 1, density: 2.5 }).at([PIV[0], -0.68, 0]);
  s.add(box(2 * ARM + 0.1, 0.07, 0.09), { tone: 0.12, shade: 0.9, density: 3 }).at(PIV, [YAW, 0, TA]).then(PIV, [YAW, 0, TB]);
  s.add(cylinder(0.05, 0.14), { tone: 0.05, density: 5 }).at(PIV, [YAW, Math.PI / 2, 0]);
  // a pointer on the column that shows the lean
  s.add(tube([[0, 0, 0], [0, -0.4, 0]], 0.008), { tone: 0.05, density: 10 }).at([PIV[0] + 0.07 * sn, PIV[1], 0.07 * c], [YAW, 0, TA * 3]).then([PIV[0] + 0.07 * sn, PIV[1], 0.07 * c], [YAW, 0, TB * 3]);
  // the pans stay level and ride on the two ends of the beam
  const pan = (side: number) => {
    s.add(cylinder(0.025, 0.2), { tone: 0.15, density: 5 }).at(end(side, TA, 0.1)).then(end(side, TB, 0.1));
    s.add(revolve([[0, 0], [0.34, 0], [0.42, 0.06]]), { tone: 0.55, shade: 1.1, density: 1.8 }).at(end(side, TA, 0.2)).then(end(side, TB, 0.2));
    s.add(disc(0.34), { tone: 0.4, density: 0.8 }).at(end(side, TA, 0.2)).then(end(side, TB, 0.2));
  };
  pan(-1); pan(1);
  // what is being weighed: a plain wrapped bundle on the left pan
  s.add(sphere(0.2), { tone: 0.72, shade: 0.9, density: 1, rough: 0.012 }).at(end(-1, TA, 0.4)).then(end(-1, TB, 0.4));
  // two turned weights with knobs
  const weight: [number, number][] = [[0, 0], [0.13, 0], [0.14, 0.03], [0.12, 0.2], [0.05, 0.24], [0.04, 0.29], [0.07, 0.33], [0.05, 0.37], [0, 0.38]];
  const off = (p: V, dx: number): V => [p[0] + dx * c, p[1], p[2] - dx * sn + 0.02];
  s.add(revolve(weight), { tone: 0.16, shade: 1.1, density: 3 }).at(off(end(1, TA, 0.2), -0.15)).then(off(end(1, TB, 0.2), -0.15));
  s.add(revolve(weight), { glow: true, density: 4 }).at([1.32, -0.8, 0.55], [0, 0, 0], 0.9).then(off(end(1, TB, 0.2), 0.15));
  s.add(sheet(3.8, 1.6), { tone: 0.8, rough: 0.012, density: 0.1 }).at([0, -0.81, 0.1]);
}
