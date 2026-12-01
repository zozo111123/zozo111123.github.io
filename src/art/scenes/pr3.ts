// It's Not a Bug, It's a Feature: Agentic and Relational Needs as Two Alliance Pathways
// for AI Mental Health Tools (2026)
// A tennis practice wall. As a partner it is hopeless: it does not see you, tire, or care who wins.
// As a wall it is perfect: it sends back every ball you hit, and the stroke that improves is your own.
// The racket swings without a visible player, because the picture is about whose game this is.
import { type Scene, type V, TAU, box, tube, path, sphere, cylinder, dust, sheet, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר מציע שבצרכים של קשר ושייכות כלי בינה מלאכותית לבריאות הנפש מוגבלים מעצם טיבם, אבל בצרכים של אוטונומיה, מסוגלות וצמיחה עצמית דווקא היותם לא-אנושיים יכול להיות יתרון: מרחב פרטי לעבודה עצמית ולא חיקוי כושל של קשר אנושי. באיור: קיר אימון בטניס, שאינו שותף למשחק אבל מחזיר כל כדור, כך שהחבטה שמשתפרת היא שלך.',
    en: 'The paper argues that for needs of connection and belonging AI mental health tools are limited by their nature, while for needs of autonomy, competence and self-directed growth their being non-human may be an advantage: a private space to work on oneself rather than a failed imitation of human care. The picture: a tennis practice wall, which is no partner but returns every ball, so the stroke that improves is your own.',
  };
  const FLOOR = -0.84;
  // the wall: a tall slab turned a little toward us, running out of the frame; a painted line at net height
  const WC: V = [0.92, FLOOR + 0.92, -0.3], WR: V = [-0.62, 0, 0], on = (x: number, y: number, z = 0.05): V => { const q = rotate([x, y, z], WR); return [WC[0] + q[0], WC[1] + q[1], WC[2] + q[2]]; };
  s.add(box(1.6, 1.84, 0.09), { tone: 0.62, shade: 1.1, density: 0.5, rough: 0.004 }).at(WC, WR);
  s.add(box(1.64, 0.05, 0.13), { tone: 0.2, shade: 1, density: 1.6 }).at(on(0, 0.945, 0), WR);
  s.add(tube([[-0.8, -0.47, 0.048], [0.8, -0.47, 0.048]], 0.012), { tone: 0.1, density: 2.5 }).at(WC, WR);
  for (let i = 0; i < 9; i++) s.add(dust(0.022, 0.022, 0.002), { tone: 0.3, density: 1.4 }).at(on(-0.5 + 0.75 * s.rand(), -0.3 + 0.55 * s.rand()), WR); // where earlier balls landed

  // the flight of the ball: out to the wall, back by way of the floor
  const hand: V = [-0.62, -0.02, 0.5], hit = on(-0.42, -0.08, 0.07), bounce: V = [-0.02, FLOOR + 0.04, 0.2];
  const leg = (a: V, b: V, lift: number, t: number): V => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + lift * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t];
  for (let i = 1; i < 12; i++) s.add(sphere(0.008), { tone: 0.3, density: 5 }).at(leg(hand, hit, 0.2, i / 12));
  for (let i = 1; i < 8; i++) s.add(sphere(0.008), { tone: 0.5, density: 5 }).at(leg(hit, bounce, 0.1, i / 8));
  for (let i = 1; i < 8; i++) s.add(sphere(0.008), { tone: 0.5, density: 5 }).at(leg(bounce, hand, 0.34, i / 8));
  s.add(sphere(0.05), { glow: true, density: 7 }).at(leg(hand, hit, 0.2, 0.16)).then(leg(hit, bounce, 0.1, 0.22));

  // the racket: frame, strings, throat and grip; it meets the ball (A) and follows through (B)
  const head = path((t) => [0.185 * Math.cos(t * TAU), 0.56 + 0.235 * Math.sin(t * TAU), 0], 48);
  const strings: V[] = [];
  for (let k = -5; k <= 5; k++) { const x = k * 0.031, h = 0.235 * Math.sqrt(1 - (x / 0.185) ** 2); strings.push([x, 0.56 - h, 0], [x, 0.56 + h, 0], [x, 0.56 - h, 0]); }
  for (let k = -6; k <= 6; k++) { const y = k * 0.034, w = 0.185 * Math.sqrt(1 - (y / 0.235) ** 2); strings.push([-w, 0.56 + y, 0], [w, 0.56 + y, 0], [-w, 0.56 + y, 0]); }
  const grip: V = [-0.98, -0.5, 0.62], A: V = [0.9, 0.25, -0.55], B: V = [0.35, 0.2, 0.12], after: V = [-0.86, -0.36, 0.6];
  s.add(tube(head, 0.013), { tone: 0.1, density: 2 }).at(grip, A).then(after, B);
  s.add(tube(strings, 0.002), { tone: 0.35, density: 0.5 }).at(grip, A).then(after, B);
  s.add(tube([[-0.07, 0.345, 0], [0, 0.2, 0], [0.07, 0.345, 0]], 0.011), { tone: 0.1, density: 2 }).at(grip, A).then(after, B);
  s.add(tube([[0, 0, 0], [0, 0.2, 0]], 0.022), { tone: 0.3, shade: 1, density: 2 }).at(grip, A).then(after, B);

  // the court: a faint floor, the line you stand behind, two spare balls
  s.add(sheet(3.5, 1.9), { tone: 0.74, density: 0.07, rough: 0.005 }).at([0, FLOOR, 0.1]);
  s.add(cylinder(0.006, 3.3), { tone: 0.3, density: 6 }).at([-0.2, FLOOR + 0.005, 0.75], [0.12, 0, Math.PI / 2]);
  for (const [x, z] of [[-1.3, 0.2], [-1.12, 0.36]]) s.add(sphere(0.05), { tone: 0.6, shade: 1, density: 2.5 }).at([x, FLOOR + 0.05, z]);
}
