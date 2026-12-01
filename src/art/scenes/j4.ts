// Angular vestibulo ocular reflex loss with preserved saccular function in Machado-Joseph disease (2021)
// The inner ear has two kinds of instrument: three rings set at right angles, which feel turning, and a
// small bed of stones, which feels gravity. Here the three rings are broken: they are spun round and
// report nothing. The small stone in its dish has not moved; it still knows which way is down.
import { type Scene, type Shape, type V, TAU, tube, arc, revolve, sphere, cylinder, torus, sheet, rotate } from '../kit.ts';

const local = (sh: Shape, off: V, rot: V = [0, 0, 0]): Shape => ({ area: sh.area, twoSided: sh.twoSided, sample(g) { const q = sh.sample(g), p = rotate(q.p, rot); return { p: [p[0] + off[0], p[1] + off[1], p[2] + off[2]], n: rotate(q.n, rot) }; } });

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר מתאר אצל חולי מצ\'אדו-ג\'וזף אובדן של הרפלקס שמייצב את המבט בזמן סיבוב הראש, בעוד תפקוד השקיק, החלק באוזן הפנימית שחש את כוח הכובד, נשמר. באיור: שלוש הטבעות שחשות סיבוב שבורות ומסתובבות בלי לדווח, והאבן הקטנה שחשה את הכובד נחה במקומה.',
    en: 'The paper describes, in Machado-Joseph disease, loss of the reflex that steadies the gaze when the head turns, while the saccule, the part of the inner ear that senses gravity, keeps working. The picture: the three rings that sense turning are broken and spin without reporting it, while the small stone that senses gravity rests in its place.',
  };

  const C: V = [0.02, 0.13, 0], RAD = 0.76, A: V = [0.42, 0.24, 0], B: V = [1.02, 0.24, 0];
  // three rings in three planes at right angles; each is broken in two or three places
  const planes: V[] = [[0, 0, 0], [Math.PI / 2, 0, 0], [0, Math.PI / 2, 0]];
  planes.forEach((plane, k) => {
    const r = RAD - k * 0.05, breaks = k === 1 ? 2 : 3, turn = 0.5 + 1.3 * k;
    for (let j = 0; j < breaks; j++) {
      const a = turn + (j * TAU) / breaks + 0.1, b = turn + ((j + 1) * TAU) / breaks - 0.1 - 0.16 * s.rand();
      s.add(local(tube(arc(r, a, b, 40), 0.022), [0, 0, 0], plane), { tone: 0.24 + 0.1 * k, shade: 1.1, density: 2 }).at(C, A).then(C, B);
      // a dark cap on each broken end, so a gap reads as a break and not as a fade
      for (const e of [a, b]) {
        const cap = rotate([r * Math.cos(e), r * Math.sin(e), 0], plane);
        s.add(local(sphere(0.028), cap), { tone: 0.08, density: 3 }).at(C, A).then(C, B);
      }
    }
  });

  // the part that still works: a shallow dish on a fixed stem, and one small stone resting at its lowest point
  s.add(revolve([[0, 0], [0.09, 0.008], [0.17, 0.04], [0.23, 0.1], [0.245, 0.105]]), { tone: 0.55, shade: 1.1, density: 2.6 }).at([C[0], C[1] - 0.1, C[2]]);
  s.add(torus(0.245, 0.006), { tone: 0.1, density: 4 }).at([C[0], C[1] + 0.005, C[2]]);
  s.add(sphere(0.05), { glow: true, density: 9 }).at([C[0], C[1] - 0.05, C[2]]);
  s.add(tube([[0, -0.1, 0], [0, -0.92, 0]], 0.012), { tone: 0.12, density: 2.5 }).at(C);
  s.add(local(cylinder(0.03, 0.05), [0, -0.13, 0]), { tone: 0.12, density: 3 }).at(C);
  // the turned foot of the instrument, and the table
  s.add(revolve([[0, 0], [0.32, 0], [0.31, 0.03], [0.14, 0.06], [0.06, 0.1], [0.035, 0.17], [0.05, 0.19], [0.02, 0.21]]), { tone: 0.2, shade: 1.1, density: 1.8 }).at([C[0], C[1] - 1.08, C[2]]);
  s.add(sheet(3.3, 1.2, (x, z) => 0.005 * Math.sin(x * 5 + z * 3)), { tone: 0.84, rough: 0.008, density: 0.14 }).at([0, C[1] - 1.085, 0]);
}
