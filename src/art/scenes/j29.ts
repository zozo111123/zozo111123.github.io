// Functional impact of bilateral vestibular loss and the unexplained complaint of oscillopsia (2024)
// Two identical small worlds (a house, a few trees) stand on two identical coil springs.
// Nothing tells them apart, and yet only one of them bounces: for some patients the seen world jumps
// with every movement, for others with the same deficit it stays still.
import { type Scene, type V, TAU, cylinder, cone, box, mesh, torus, tube, path, disc, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אנשים עם אובדן וסטיבולרי דו-צדדי, ומצא שרק חלק מהם מתלוננים שהעולם נראה קופץ בזמן תנועה, אף שהפגיעה ברפלקס שמייצב את המבט דומה. באיור: שני עולמות קטנים וזהים על שני קפיצים זהים, ורק אחד מהם קופץ.',
    en: 'The study examined people with bilateral vestibular loss and found that only some of them complain that the world seems to jump during movement, although the damage to the reflex that steadies the gaze is similar. The picture: two identical small worlds on two identical springs, and only one of them bounces.',
  };
  const E = (yaw: number, tilt: number): V => { const ct = Math.cos(tilt), st = Math.sin(tilt), ca = Math.cos(yaw), sa = Math.sin(yaw); return [Math.atan2(ct * sa, ca), -Math.asin(st * sa), Math.atan2(st * ca, ct)]; }; // turned, then leaned sideways
  const TURNS = 7, PITCH = 0.085, coil = tube(path((t) => [0.19 * Math.cos(t * TAU / 4), (PITCH * t) / 4, 0.19 * Math.sin(t * TAU / 4)], 8), 0.013); // a quarter of one turn
  const roof = mesh([[[-0.12, 0, 0.1], [0.12, 0, 0.1], [0.12, 0.1, 0]], [[-0.12, 0, 0.1], [0.12, 0.1, 0], [-0.12, 0.1, 0]], [[-0.12, 0, -0.1], [0.12, 0, -0.1], [0.12, 0.1, 0]], [[-0.12, 0, -0.1], [0.12, 0.1, 0], [-0.12, 0.1, 0]], [[-0.12, 0, 0.1], [-0.12, 0, -0.1], [-0.12, 0.1, 0]], [[0.12, 0, 0.1], [0.12, 0, -0.1], [0.12, 0.1, 0]]]);

  const world = (base: V, k: number, A: [number, number], B: [number, number], mark: boolean) => {
    // a point at height y on the spring's bent axis, plus an offset p that leans with it
    const pose = ([stretch, tilt]: [number, number], frac: number, p: V = [0, 0, 0]): [V, number] => {
      const ang = tilt * frac, y = frac * TURNS * PITCH * stretch, q = rotate(p, [0, 0, ang]);
      return [[base[0] + (-Math.sin(ang) * y * 0.55 + q[0]) * k, base[1] + (Math.cos(ang) * y + q[1]) * k, base[2] + q[2] * k], ang];
    };
    const put = (shape: Parameters<Scene['add']>[0], mat: Parameters<Scene['add']>[1], frac: number, p: V = [0, 0, 0], yaw = 0) => {
      const [pa, ta] = pose(A, frac, p), [pb, tb] = pose(B, frac, p);
      s.add(shape, mat).at(pa, E(yaw, ta), k).then(pb, E(yaw, tb));
    };
    s.add(cylinder(0.3, 0.04), { tone: 0.2, shade: 1, density: 0.8 }).at([base[0], base[1] - 0.02 * k, base[2]], [0, 0, 0], k);
    for (let i = 0; i < TURNS * 4; i++) put(coil, { tone: 0.1, density: 1.5 }, i / (TURNS * 4), [0, 0, 0], (-i * TAU) / 4);
    // the world on top: a round plot of land, a house, three trees
    put(cylinder(0.52, 0.05), { tone: 0.3, shade: 1, density: 0.7 }, 1, [0, 0.025, 0]);
    put(disc(0.52), { tone: 0.72, shade: 0.4, density: 0.35 }, 1, [0, 0.052, 0]);
    put(torus(0.52, 0.01), { tone: 0.1, density: 2 }, 1, [0, 0.05, 0]);
    const house = mark ? { glow: true, density: 4.5 } : { tone: 0.35, shade: 1.1, density: 1.6 };
    put(box(0.2, 0.13, 0.17), house, 1, [-0.14, 0.115, 0.08], 0.5);
    put(roof, mark ? house : { tone: 0.12, shade: 1.1, density: 2 }, 1, [-0.14, 0.18, 0.08], 0.5);
    for (const [x, z, h] of [[0.22, -0.12, 0.3], [0.33, 0.14, 0.22], [-0.3, -0.2, 0.25], [0.05, -0.3, 0.19]]) {
      put(cylinder(0.012, 0.08), { tone: 0.1, density: 3 }, 1, [x, 0.09, z]);
      put(cone(0.3 * h, 0.003, h), { tone: 0.24, shade: 1.2, density: 1.5 }, 1, [x, 0.13 + h / 2, z]);
    }
  };
  world([-0.62, -0.82, 0.3], 1.22, [0.72, 0.2], [1.3, -0.17], true);
  world([0.95, -0.56, -0.6], 0.95, [1, 0], [1, 0], false);
}
