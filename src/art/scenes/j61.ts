// Evaluating Large Language Models as Judicial Decision-Makers (2026)
// One case, one beam, one gavel used as a hammer. The judges' nails stand at every possible height;
// three nails at the end of the beam are driven to exactly the same depth.
import { type Scene, type V, box, cylinder, sheet } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר השווה גזרי דין של מודלי שפה לאלה של שופטים בדימוס באותם תיקים בדויים, ומצא שהמודלים עקביים יותר וקרובים יותר לממוצע השופטים. באיור: פטיש שופטים דופק מסמרים בקורה אחת, רובם בגבהים שונים מאוד ושלושה בעומק זהה בדיוק.',
    en: 'The study compared sentences given by language models with those of retired judges on the same fictional cases, and found the models more consistent and closer to the average of the judges. The picture: a gavel driving nails into one beam, most left at very different heights and three at exactly the same depth.',
  };
  const yaw = 0.22, Y: V = [yaw, 0, 0];
  const W = (x: number, y: number, z = 0): V => [x * Math.cos(yaw) + z * Math.sin(yaw), y, -x * Math.sin(yaw) + z * Math.cos(yaw)];
  s.add(box(4.4, 0.34, 0.55), { tone: 0.3, shade: 1 }).at(W(0, -0.62), Y);
  s.add(box(4.4, 0.02, 0.56), { tone: 0.7, density: 0.8 }).at(W(0, -0.445), Y);
  const top = -0.44;
  const nail = (x: number, h: number, z: number, glow = false) => {
    s.add(cylinder(0.016, h, false), { tone: 0.08, density: 7 }).at(W(x, top + h / 2, z), Y);
    s.add(cylinder(0.052, 0.022), glow ? { glow: true, density: 9 } : { tone: 0.12, shade: 0.9, density: 5 }).at(W(x, top + h, z), Y);
  };
  // the judges: nine nails, nine depths
  [0.5, 0.14, 0.72, 0.3, 0.05, 0.6, 0.22, 0.86, 0.4].forEach((h, i) => nail(-1.5 + i * 0.2, h, ((i % 3) - 1) * 0.12));
  // the models: three nails, one depth (the middle of the judges)
  [0.72, 0.97, 1.22].forEach((x, i) => nail(x, 0.42, 0, i === 1));
  // the gavel, coming down: head lying across, handle running off to the right
  const gavel = (h: V, roll: number) => {
    const d = 0.52, dir = [Math.sin(roll), -Math.cos(roll)];
    return { head: W(h[0], h[1], h[2]), hr: [yaw, 0, roll + Math.PI / 2] as V, handle: W(h[0] + d * dir[0], h[1] + d * dir[1], h[2]), ar: [yaw, 0, roll] as V };
  };
  const a = gavel([-0.55, 0.66, 0.05], 1.0), b = gavel([-0.7, 0.5, 0.05], 1.42);
  s.add(cylinder(0.15, 0.42), { tone: 0.2, shade: 1.1, density: 1.6 }).at(a.head, a.hr).then(b.head, b.hr);
  s.add(cylinder(0.156, 0.05, false), { tone: 0.65, density: 3 }).at(a.head, a.hr).then(b.head, b.hr);
  s.add(cylinder(0.032, 1.0), { tone: 0.34, shade: 1, density: 2.4 }).at(a.handle, a.ar).then(b.handle, b.ar);
  s.add(sheet(4, 0.5, (x) => 0.04 * Math.sin(x * 2.9)), { tone: 0.75, rough: 0.012, density: 0.3 }).at([0, -0.95, -0.7], [0, 0.5, 0]);
}
