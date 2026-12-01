// The Artificial Third: A Broad View of the Effects of Introducing Generative Artificial Intelligence on Psychotherapy (2024)
// The "fourth narcissistic blow". A narcissus leans towards its looking-glass. The glass already carries
// three old cracks (Copernicus, Darwin, Freud); a fourth, fresh one is spreading from a small bright point.
import { type Scene, type V, ellipsoid, tube, path, bezier, cone, rotate, TAU } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'המאמר מציע לראות בבינה מלאכותית שמדברת כמו אדם את "המכה הנרקיסיסטית הרביעית" של המדע באנושות, ושואל מה היא משנה בטיפול הנפשי ומה נשאר אנושי בו. באיור: פרח נרקיס מול מראה שיש בה שלושה סדקים ישנים, וסדק רביעי וטרי שמתפשט.',
    en: 'The paper proposes that AI which speaks like a person is the "fourth narcissistic blow" science has dealt humanity, and asks what it changes in psychotherapy and what stays human. The picture: a narcissus before a mirror that carries three old cracks, and a fourth, fresh one spreading.',
  };
  // the mirror: an oval glass in a thin frame on two feet, turned towards the flower
  const M: V = [0.45, 0.06, 0], C: V = [-0.55, 0.08, -0.1], rx = 0.62, ry = 0.86;
  const onGlass = (x: number, y: number, z = 0.012): V => { const q = rotate([x, y, z], M); return [C[0] + q[0], C[1] + q[1], C[2] + q[2]]; };
  s.add(ellipsoid(rx, ry, 0.004), { tone: 0.75, shade: 0.5, density: 0.55 }).at(C, M);
  s.add(tube(path((t) => onGlass(rx * Math.cos(TAU * t), ry * Math.sin(TAU * t), 0), 80), 0.028), { tone: 0.1, shade: 1, density: 3 });
  for (const sx of [-1, 1]) s.add(tube([onGlass(sx * 0.3, -0.8, 0), onGlass(sx * 0.42, -1.2, sx * 0.25)], 0.02), { tone: 0.2, density: 4 });
  // a crack: a few jagged lines running out from the point of the blow (unit size; scaled where it is placed)
  const crack = (seed: number, arms: number) => Array.from({ length: arms }, (_, i) => {
    const a = (TAU * i) / arms + seed + 0.5 * Math.sin(i * 4.3 + seed), pts: V[] = [[0, 0, 0]];
    for (let k = 1; k <= 5; k++) pts.push([(k / 5) * Math.cos(a + 0.3 * Math.sin(seed * 7 + k * 2.1 + i * 2.9)), (k / 5) * Math.sin(a + 0.3 * Math.sin(seed * 7 + k * 2.1 + i * 2.9)), 0]);
    return pts;
  });
  const blow = (x: number, y: number, size: number, seed: number, tone: number, grow = size) => {
    for (const pts of crack(seed, 5)) s.add(tube(pts, 0.004 / size), { tone, density: 10 }).at(onGlass(x, y), [M[0], M[1], seed], size).then(onGlass(x, y), [M[0], M[1], seed], grow);
  };
  blow(-0.22, 0.45, 0.26, 0.4, 0.6);
  blow(0.24, 0.3, 0.22, 1.9, 0.6);
  blow(-0.18, -0.38, 0.28, 3.1, 0.6);
  blow(0.14, -0.08, 0.12, 5.0, 0.0, 0.44); // the fourth blow, still spreading
  s.add(ellipsoid(0.035, 0.035, 0.012), { glow: true, density: 14 }).at(onGlass(0.14, -0.08, 0.02), M);
  // the narcissus: a long stem rising from below the frame, six petals, a small trumpet facing the glass
  const H: V = [0.78, 0.2, 0.35], H2: V = [0.74, 0.17, 0.35], face = -1.05, side = face + Math.PI / 2;
  s.add(tube(bezier([1.05, -1.2, 0.5], [1.15, -0.5, 0.5], [1.1, 0.2, 0.42], [H[0] + 0.03, H[1], H[2]]), 0.016), { tone: 0.35, density: 5 });
  s.add(tube(bezier([1.0, -1.2, 0.45], [0.7, -0.6, 0.5], [0.8, -0.3, 0.6], [0.55, -0.15, 0.62]), 0.03), { tone: 0.55, density: 2.4 });
  s.add(tube(bezier([1.12, -1.2, 0.5], [1.3, -0.7, 0.4], [1.3, -0.3, 0.35], [1.42, -0.05, 0.3]), 0.028), { tone: 0.55, density: 2.4 });
  for (let k = 0; k < 6; k++) {
    const p = (TAU * k) / 6 + 0.3, ax: V = [Math.sin(side) * Math.sin(p), Math.cos(p), Math.cos(side) * Math.sin(p)], d = 0.14;
    s.add(ellipsoid(0.02, 0.15, 0.065), { tone: 0.15, shade: 0.9, density: 2.6 }).at([H[0] + ax[0] * d, H[1] + ax[1] * d, H[2] + ax[2] * d], [side, p, 0]).then([H2[0] + ax[0] * d, H2[1] + ax[1] * d, H2[2] + ax[2] * d], [side, p, 0]);
  }
  const f: V = [Math.sin(face), 0, Math.cos(face)];
  s.add(cone(0.045, 0.085, 0.13), { tone: 0.45, shade: 1, density: 4 }).at([H[0] + f[0] * 0.07, H[1], H[2] + f[2] * 0.07], [face, Math.PI / 2, 0]).then([H2[0] + f[0] * 0.07, H2[1], H2[2] + f[2] * 0.07], [face, Math.PI / 2, 0]);
}
