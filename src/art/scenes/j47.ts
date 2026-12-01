// Balancing promise and concern in AI therapy: a critical perspective on early evidence from the
// MIT–OpenAI RCT (2025)
// An alarm that goes off early. A twin-bell alarm clock is already ringing: its hammer swings between
// the two bells, promise and concern, and nobody has yet looked at the dial to see what hour it really is.
import { type Scene, type Shape, type V, TAU, cylinder, disc, torus, tube, sphere, revolve, cone, sheet, arc, bezier, rotate } from '../kit.ts';

/** A shape moved and turned inside the clock's own frame, so the whole clock can be placed with one .at(). */
const local = (sh: Shape, off: V, rot: V = [0, 0, 0]): Shape => ({ area: sh.area, twoSided: sh.twoSided, sample(g) { const q = sh.sample(g), p = rotate(q.p, rot); return { p: [p[0] + off[0], p[1] + off[1], p[2] + off[2]], n: rotate(q.n, rot) }; } });

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר בוחן בזהירות ניסוי מבוקר מוקדם על צ\'טבוטים טיפוליים, וטוען שבגלל מגבלות בניתוח הממצאים עדיין לא מבססים טענה לנזק. באיור: שעון מעורר שכבר מצלצל, והפטיש שלו נע בין שני פעמונים, ההבטחה והחשש, לפני שמישהו בדק מה השעה.',
    en: 'The commentary takes a careful look at an early randomized trial of AI chatbots and argues that, given limits in the analysis, the findings do not yet establish harm. The picture: an alarm clock already ringing, its hammer swinging between two bells, promise and concern, before anyone has checked the hour.',
  };

  const CA: V = [0.1, -0.13, 0], RA: V = [0.2, 0, 0.1], CB: V = [0.1, -0.09, 0], RB: V = [0.2, 0, -0.07];
  const clock = (sh: Shape, mat: Parameters<Scene['add']>[1]) => s.add(sh, mat).at(CA, RA).then(CB, RB);
  const FACE: V = [0, Math.PI / 2, 0], RAD = 0.5, DEEP = 0.3; // FACE turns a lying disc or ring to look at us

  // the drum of the clock, its back, its pale dial and the dark bezel around it
  clock(local(cylinder(RAD, DEEP, false), [0, 0, 0], FACE), { tone: 0.3, shade: 1.1, density: 1 });
  clock(local(disc(RAD), [0, 0, -DEEP / 2], FACE), { tone: 0.22, shade: 0.5, density: 0.5 });
  clock(local(disc(RAD * 0.93), [0, 0, DEEP / 2], FACE), { tone: 0.84, shade: 0.3, rough: 0.004, density: 0.75 });
  clock(local(torus(RAD, 0.024), [0, 0, DEEP / 2], FACE), { tone: 0.08, density: 2.4 });
  clock(local(torus(RAD, 0.016), [0, 0, -DEEP / 2], FACE), { tone: 0.15, density: 1.6 });
  // twelve plain strokes instead of numbers, and two hands that nobody is reading
  const Z = DEEP / 2 + 0.006, ray = (a: number, r0: number, r1: number): V[] => [[r0 * Math.sin(a), r0 * Math.cos(a), Z], [r1 * Math.sin(a), r1 * Math.cos(a), Z]];
  for (let k = 0; k < 12; k++) clock(tube(ray((k * TAU) / 12, k % 3 ? 0.38 : 0.34, 0.42), k % 3 ? 0.004 : 0.007), { tone: 0.12, density: k % 3 ? 3 : 4 });
  clock(tube(ray(2.2, -0.04, 0.2), 0.012), { tone: 0.06, density: 5 });
  clock(tube(ray(0.75, -0.05, 0.34), 0.008), { tone: 0.06, density: 5 });
  clock(local(sphere(0.028), [0, 0, Z]), { tone: 0.05, density: 4 });

  // the two bells, each on a short post, tipped outwards; a handle arches over them; two splayed feet
  const bell = revolve([[0.012, 0.17], [0.07, 0.162], [0.13, 0.125], [0.172, 0.07], [0.19, 0], [0.196, -0.012]]);
  for (const side of [-1, 1]) {
    const a = side * 0.5, u = (r: number): V => [r * Math.sin(a), r * Math.cos(a), 0];
    clock(local(bell, u(RAD + 0.1), [0, 0, -a]), { tone: 0.42, shade: 1.2, density: 1.7 });
    clock(local(torus(0.193, 0.007), u(RAD + 0.092), [0, 0, -a]), { tone: 0.08, density: 3 });
    clock(tube([u(RAD - 0.01), u(RAD + 0.28)], 0.011), { tone: 0.1, density: 3 });
    clock(local(sphere(0.022), u(RAD + 0.285)), { tone: 0.1, density: 3 });
    const b = side * 0.52, foot = (r: number): V => [r * Math.sin(b), -r * Math.cos(b), 0];
    clock(local(cone(0.016, 0.034, 0.2), foot(RAD + 0.08), [0, 0, b]), { tone: 0.12, density: 3 });
    clock(local(sphere(0.03), foot(RAD + 0.19)), { tone: 0.1, density: 3 });
    // the ringing in the air beside each bell
    for (const r of [0.33, 0.41, 0.49]) clock(local(tube(arc(r, Math.PI / 2 - 0.26, Math.PI / 2 + 0.26, 12), 0.003), u(RAD + 0.06), [0, 0, -a * 1.5]), { tone: 0.5, density: 2.2 });
  }
  clock(tube(bezier([-0.37, 0.69, 0], [-0.28, 0.98, 0], [0.28, 0.98, 0], [0.37, 0.69, 0]), 0.012), { tone: 0.1, density: 3 });

  // the hammer: at the left bell in pose A, at the right bell in pose B. Its head is the point of the picture.
  const pivot = (c: V, r: V): V => { const p = rotate([0, RAD - 0.01, 0], r); return [c[0] + p[0], c[1] + p[1], c[2] + p[2]]; };
  const swing = (sh: Shape, mat: Parameters<Scene['add']>[1]) => s.add(sh, mat).at(pivot(CA, RA), [RA[0], 0, RA[2] + 0.47]).then(pivot(CB, RB), [RB[0], 0, RB[2] - 0.47]);
  swing(tube([[0, 0, 0], [0, 0.2, 0]], 0.008), { tone: 0.08, density: 4 });
  swing(local(sphere(0.05), [0, 0.22, 0]), { glow: true, density: 8 });

  // the bedside surface it stands on
  s.add(sheet(3.6, 1.4, (x, z) => 0.006 * Math.sin(x * 6 + z * 3)), { tone: 0.82, rough: 0.008, density: 0.2 }).at([0, -0.84, 0]);
}
