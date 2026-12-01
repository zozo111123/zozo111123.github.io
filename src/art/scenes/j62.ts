// Validating GenAI feedback in suicide prevention training: a mixed-methods study of QPR skill assessment (2025)
// Three brass pocket compasses (the three expert raters) lie on a table, each turned a different way, and
// their needles agree. In front lies a fourth, of another make: its needle swings in and settles on the
// same bearing. Careful measurement, and an instrument whose whole job is to point the way to help.
import { type Scene, type V, TAU, cylinder, ring, disc, sphere, torus, tube, mesh, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אם אפשר לסמוך על המשוב שנותן סימולטור בינה מלאכותית למי שמתרגלים שיחה של שאלה, שכנוע והפניה לעזרה, והשווה את הציונים שלו לדירוג של שלושה מעריכים מומחים. באיור: שלושה מצפני כיס שהמחטים שלהם מסכימות, ומצפן רביעי, מסוג אחר, שהמחט שלו נבחנת מול שלהן.',
    en: 'The study asked whether the feedback an AI simulator gives to people practising how to question, persuade and refer someone to help can be trusted, and compared its scores with the ratings of three experts. The picture: three pocket compasses whose needles agree, and a fourth, of another make, whose needle is checked against theirs.',
  };
  const TILT = 0.98, c = Math.cos(TILT), sn = Math.sin(TILT);
  const P = (u: number, h: number, v: number): V => { const p = rotate([u, h, v], [0, TILT, 0]); return [p[0], p[1] - 0.02, p[2]]; }; // a point on the table
  const G = (yaw: number): V => [Math.atan2(Math.sin(yaw), c * Math.cos(yaw)), Math.asin(sn * Math.cos(yaw)), Math.atan2(sn * Math.sin(yaw), c)]; // turned on the table, then tilted with it

  // dial marks: the rim circle with a tick at every step, every fourth one long (no letters, no numbers)
  const marks = tube(Array.from({ length: 49 }, (_, i) => { const a = (i / 48) * TAU, q = (r: number): V => [r * Math.sin(a), 0.012, -r * Math.cos(a)]; return [q(0.86), q(i % 12 === 0 ? 0.58 : i % 4 === 0 ? 0.7 : 0.78), q(0.86)]; }).flat(), 0.006);
  const half = (dir: number) => mesh([[[0, 0.07, -0.74 * dir], [0.085, 0.07, 0], [-0.085, 0.07, 0]], [[0, 0.07, -0.74 * dir], [0.085, 0.07, 0], [0, 0.1, 0]], [[0, 0.07, -0.74 * dir], [-0.085, 0.07, 0], [0, 0.1, 0]]]);
  const oct = (r: number, y: number): V[] => Array.from({ length: 8 }, (_, i) => [r * Math.cos((i + 0.5) * TAU / 8), y, r * Math.sin((i + 0.5) * TAU / 8)] as V);
  const octCase = (() => { const a = oct(1.1, -0.2), b = oct(1.1, 0), t = oct(0.99, 0.02); return mesh(a.flatMap((p, i) => { const j = (i + 1) % 8; return [[p, a[j], b[i]], [a[j], b[j], b[i]], [b[i], b[j], t[i]], [b[j], t[j], t[i]]]; })); })();

  const compass = (u: number, v: number, R: number, turn: number, north: number, settle: number | null) => {
    const put = (shape: Parameters<Scene['add']>[0], mat: Parameters<Scene['add']>[1], yaw = turn, h = 0) => s.add(shape, mat).at(P(u, h * R, v), G(yaw), R);
    if (settle === null) {
      put(cylinder(1, 0.2, false), { tone: 0.16, shade: 1, density: 1.1 }, turn, -0.1);
      put(ring(0.9, 1), { tone: 0.5, shade: 0.6, density: 1.2 }, turn, 0.005);
      put(torus(1, 0.03), { tone: 0.1, density: 1.6 });
      const bow = rotate([0, 0, -1.2], [turn, 0, 0]); // the carrying ring on its stem
      s.add(torus(0.13, 0.035), { tone: 0.14, density: 2.2 }).at(P(u + bow[0] * R, -0.04 * R, v + bow[2] * R), G(turn), R);
    } else {
      put(octCase, { tone: 0.3, shade: 1.2, density: 1 });
      put(tube([...oct(1.1, 0), oct(1.1, 0)[0]], 0.012), { tone: 0.08, density: 1.5 });
    }
    put(disc(0.9), { tone: 0.84, shade: 0.3, density: 0.35 }, turn, 0.004);
    put(marks, { tone: 0.12, density: 1.3 });
    put(sphere(0.05), { tone: 0.1, density: 3 }, turn, 0.09);
    const from = settle === null ? north + 0.03 : north + settle, to = settle === null ? north - 0.03 : north;
    s.add(half(1), settle === null ? { tone: 0.04, density: 3 } : { glow: true, density: 7 }).at(P(u, 0, v), G(from), R).then(P(u, 0, v), G(to));
    s.add(half(-1), { tone: 0.55, shade: 0.8, density: 2 }).at(P(u, 0, v), G(from), R).then(P(u, 0, v), G(to));
  };
  const north = -1.0;
  compass(-1.0, -0.46, 0.36, 2.2, north, null);
  compass(-0.08, -0.72, 0.36, 0.5, north, null);
  compass(0.9, -0.6, 0.36, -0.7, north, null);
  compass(0.3, 0.46, 0.7, 0.3, north, 0.85);
}
