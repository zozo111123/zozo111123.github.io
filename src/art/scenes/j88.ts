// The paradox of pleasing: therapeutic recognition and the limits of conversational AI (2026)
// A matchbox whose striking strip has been replaced by a satin ribbon tied in a bow.
// In pose B the match is drawn along it, end to end, and nothing happens: no friction, no spark.
import { type Scene, type V, bezier, box, ellipsoid, rect, rotate, sphere, tube, arc } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר טוען שבינה מלאכותית שיחתית, שנוטה לרצות ולהסכים, אינה יכולה לספק את החיכוך וההתנגדות שהכרה אמיתית וצמיחה נפשית דורשות. באיור: קופסת גפרורים שפס ההצתה שלה הוחלף בסרט סאטן קשור בפפיון, וגפרור שעובר עליו ואינו נדלק.',
    en: 'The article argues that conversational AI, inclined to please and agree, cannot provide the friction and resistance that genuine recognition and psychological growth require. The picture: a matchbox whose striking strip has been replaced by a satin ribbon tied in a bow, and a match that passes over it without lighting.',
  };
  const turn: V = [-0.3, 0.42, 0], O: V = [0.1, -0.08, 0];
  const M = (p: V): V => { const r = rotate(p, turn); return [O[0] + r[0], O[1] + r[1], O[2] + r[2]]; };
  const W = 1.5, Hh = 0.4, D = 0.9; // the box: long side toward us

  s.add(box(W, Hh, D), { tone: 0.14, shade: 0.9, density: 1.5 }).at(M([0, 0, 0]), turn); // the sleeve
  s.add(box(0.5, Hh - 0.05, D - 0.05), { tone: 0.62, shade: 0.9, density: 0.9 }).at(M([-W / 2 - 0.2, 0, 0]), turn); // the drawer, pulled out a little
  for (let i = 0; i < 7; i++) { // the matches in the drawer
    s.add(box(0.36, 0.022, 0.022), { tone: 0.75, density: 5 }).at(M([-W / 2 - 0.2, Hh / 2 - 0.05, -0.3 + i * 0.1]), turn);
    s.add(ellipsoid(0.035, 0.024, 0.024), { tone: 0.1, density: 6 }).at(M([-W / 2 - 0.4, Hh / 2 - 0.05, -0.3 + i * 0.1]), turn);
  }
  // where the rough strip should be: a smooth pale ribbon along the side, tied in a bow
  const z = D / 2 + 0.006;
  s.add(rect(W, 0.22), { tone: 0.9, shade: 0.2, density: 9 }).at(M([0, 0, z]), turn);
  for (const y of [-0.11, 0.11]) s.add(box(W, 0.004, 0.004), { tone: 0.3, density: 9 }).at(M([0, y, z]), turn);
  const knot: V = [0.38, 0, z + 0.04];
  for (const m of [-1, 1]) {
    s.add(tube(bezier(knot, [knot[0] + m * 0.2, 0.95, z + 0.3], [knot[0] + m * 0.9, 0.6, z + 0.3], knot, 30), 0.04), { tone: 0.86, shade: 0.7, density: 8 }).at(M([0, 0, 0]), turn);
    s.add(tube(bezier(knot, [knot[0] + m * 0.12, -0.2, z + 0.08], [knot[0] + m * 0.3, -0.36, z + 0.06], [knot[0] + m * 0.24, -0.62, z + 0.1], 20), 0.034), { tone: 0.8, shade: 0.9, density: 6 }).at(M([0, 0, 0]), turn);
  }
  s.add(sphere(0.075), { tone: 0.8, shade: 0.9, density: 8 }).at(M(knot));

  // the match: it is drawn along the ribbon from one end to the other
  const mA: V = [-0.66, 0.03, z + 0.03], mB: V = [0.02, -0.03, z + 0.03], lean: V = [turn[0], turn[1] + 0.45, 0.55];
  const stick = (head: V): V => { const r = rotate([0, 0.36, 0], lean), h = M(head); return [h[0] + r[0], h[1] + r[1], h[2] + r[2]]; };
  s.add(box(0.034, 0.72, 0.034), { tone: 0.85, shade: 0.5, density: 12 }).at(stick(mA), lean).then(stick(mB));
  s.add(ellipsoid(0.04, 0.058, 0.04), { glow: true, density: 9 }).at(M(mA), lean).then(M(mB));
  // faint marks of the strokes already tried
  for (let i = 0; i < 3; i++) s.add(tube(arc(0.55 + i * 0.09, 1.9, 1.25, 30), 0.003), { tone: 0.75, density: 4 }).at(M([-0.3, -0.5 - i * 0.02, z + 0.02]), turn);
}
