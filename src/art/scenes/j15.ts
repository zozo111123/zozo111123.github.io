// The plasticity of ChatGPT's mentalizing abilities: personalization for personality structures (2023)
// A pin-impression toy: a bed of several hundred sliding pins that takes the shape of whatever is pressed
// into it. One end of the bed holds a steep, crowded, restless relief; the other lies almost flat.
// Then the same pins change places. The single clay pin goes from the highest peak down to the plain.
import { type Scene, type V, tube, sphere, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'המחקר בדק אם ChatGPT מתאים את תיאור הרגשות למבנה האישיות שהוא מתבקש לדמות, ומצא תיאורים עזים ומורכבים למבנה גבולי ושטוחים ומרוחקים למבנה סכיזואידי, לצד חשש מסטיגמה. באיור: צעצוע סיכות שלוקח את הצורה של מה שנלחץ אליו: בצד אחד תבליט חד וסוער, בצד השני מישור, ואותן סיכות מתחלפות.',
    en: 'The study tested whether ChatGPT fits its account of emotions to the personality structure it is asked to model, and found intense, complex descriptions for a borderline structure and flat, detached ones for a schizoid structure, along with a concern about stigma. The picture: a pin-impression toy that takes the shape of whatever is pressed into it: a steep, stormy relief on one side, a plain on the other, and the same pins changing places.',
  };
  const C: V = [0, -0.02, 0], TILT = 0.32, NX = 56, NZ = 18, W = 2.9, D = 0.94, DROP = 0.62;
  const P = (p: V): V => { const q = rotate(p, [0, TILT, 0]); return [C[0] + q[0], C[1] + q[1], C[2] + q[2]]; };
  const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // the stormy relief: steep peaks of very unequal height crowding each other, with a restless grain on top
  const peaks = [[-1.18, 0.06, 0.5, 0.3], [-0.84, -0.22, 0.34, 0.22], [-0.66, 0.2, 0.56, 0.25], [-0.34, -0.04, 0.42, 0.23], [-1.0, -0.33, 0.26, 0.17], [-0.48, -0.36, 0.3, 0.16], [-1.34, 0.34, 0.3, 0.2], [-0.92, 0.36, 0.2, 0.14]];
  const storm = (x: number, z: number) => Math.max(...peaks.map(([px, pz, h, r]) => h * Math.pow(Math.max(0, 1 - Math.hypot(x - px, z - pz) / r), 1.15))) + 0.035 * Math.abs(Math.sin(13 * x + 7 * z));
  const plain = (x: number) => 0.035 + 0.008 * Math.sin(3 * x);
  const shaft = tube([[0, -DROP, 0], [0, 0, 0]], 0.003), head = sphere(0.0135);

  let best = -1, bestH = 0;
  const pins: { x: number; z: number; a: number; b: number }[] = [];
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
    const x = (i / (NX - 1) - 0.5) * W, z = (j / (NZ - 1) - 0.5) * D;
    const a = plain(x) + smooth(0.1, -0.2, x) * storm(x, -z), b = plain(x) + smooth(-0.1, 0.2, x) * storm(-x, -z);
    if (a > bestH) { bestH = a; best = pins.length; }
    pins.push({ x, z, a, b });
  }
  pins.forEach((p, k) => {
    s.add(shaft, { tone: 0.8, density: 0.4 }).at(P([p.x, p.a, p.z]), [0, TILT, 0]).then(P([p.x, p.b, p.z]));
    s.add(head, k === best ? { glow: true, density: 60 } : { tone: 0.02, shade: 0.5, density: 3.2 })
      .at(P([p.x, p.a, p.z]), [0, 0, 0], k === best ? 2.2 : 1)
      .then(P([p.x, p.b, p.z]));
  });

  // the frame: the perforated plate the pins slide through, a back plate below, four posts
  const w = W / 2 + 0.07, d = D / 2 + 0.07, loop = (y: number): V[] => [[-w, y, -d], [w, y, -d], [w, y, d], [-w, y, d], [-w, y, -d]];
  for (const y of [0, -DROP]) s.add(tube(loop(y), 0.008), { tone: 0.15, density: 1.6 }).at(P([0, 0, 0]), [0, TILT, 0]);
  for (const [x, z] of [[-w, -d], [w, -d], [w, d], [-w, d]]) s.add(tube([[x, 0, z], [x, -DROP, z]], 0.008), { tone: 0.15, density: 1.6 }).at(P([0, 0, 0]), [0, TILT, 0]);
}
