// Algorithmic Witnessing: A Narrative Review and the AI CARE Framework for Trauma Testimony (2026)
// A recording drum, the kind that writes down the trembling of the ground. It captures every tremor and
// arranges it in neat turns of line. The heavy weight that holds the pen is built to do one thing: not to be moved.
import { type Scene, type V, box, cylinder, path, rotate, sphere, torus, tube, TAU } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'הסקירה שואלת מה קורה כשעדות על טראומה נמסרת לבינה מלאכותית: המכונה מיטיבה לקלוט את הסיפור ולסדר אותו, ומוגבלת בהדהוד הרגשי ובנוכחות הגופנית. באיור: תוף רישום שכותב כל רעד בקו מסודר, והמשקולת שמעליו נשארת בלי לזוע.',
    en: 'The review asks what happens when testimony of trauma is told to an AI: the machine is good at capturing the story and putting it in order, and limited in emotional resonance and bodily presence. The picture: a recording drum writes every tremor down as a neat line, while the weight above it does not stir.',
  };
  // instrument coordinates: gx along the drum (right), gy up, gz toward us; the whole thing is turned a little
  const yg = 0.35, O: V = [-0.2, -0.12, 0];
  const G = (p: V): V => { const r = rotate(p, [yg, 0, 0]); return [O[0] + r[0], O[1] + r[1], O[2] + r[2]]; };
  const R = 0.45, turn = 0.35, mid = -0.225, len = 2.55; // drum radius, how far it turns in pose B, its centre and length
  const still: V = [yg, 0, Math.PI / 2], turned: V = [yg, -turn, Math.PI / 2];

  // the paper drum and its axle
  s.add(cylinder(R, len), { tone: 0.74, shade: 1.1, density: 1.5 }).at(G([mid, 0, 0]), still).then(G([mid, 0, 0]), turned);
  s.add(cylinder(0.035, 0.22), { tone: 0.1, density: 4 }).at(G([1.1, 0, 0]), still);
  s.add(torus(R, 0.006), { tone: 0.12, density: 6 }).at(G([mid + len / 2, 0, 0]), still);

  // the written line: a helix of calm turns, one burst (the event), and a last small wave at the pen
  const pen = 0.5, x0 = -0.62, pitch = 0.105, turns = 16; // the pen touches the drum a little in front of the top
  const wave = (t: number) => { // t = how far back from the pen, in radians
    if (t < turn) return 0.022 * Math.sin((TAU * t) / turn);
    const k = (t - 2.1 * TAU) / (0.42 * TAU);
    return 0.052 * Math.exp(-k * k) * Math.sin(t * 11) + 0.003 * Math.sin(t * 17);
  };
  const line = (t0: number, t1: number, steps: number): V[] => path((q) => { const t = t0 + (t1 - t0) * q, a = pen - t; return [(R + 0.004) * Math.cos(a), mid - (x0 + (pitch * t) / TAU + wave(t)), (R + 0.004) * Math.sin(a)] as V; }, steps);
  // (drum-local: the axis is y, so a point at angle a from the top is [R cos a, axial, R sin a] before the quarter roll)
  const ink = { tone: 0.04, shade: 0, density: 9 };
  for (let j = 0; j < turns; j++) s.add(tube(line(Math.max(0, j * TAU + pen - 2.75), j * TAU + pen + 0.75, 110), 0.003), ink).at(G([mid, 0, 0]), still).then(G([mid, 0, 0]), turned); // only the side of each turn that faces us
  s.add(tube(line(0, turn, 40), 0.003), ink).at(G([mid, 0, 0]), still); // the newest wave: it stays under the pen while the drum turns on

  // the frame: a base board and the bracket that carries the axle
  s.add(box(3.0, 0.05, 0.7), { tone: 0.45, shade: 0.8, density: 0.35 }).at(G([-0.2, -0.66, 0]), [yg, 0, 0]);
  for (const z of [-0.26, 0.26]) s.add(tube([[1.16, 0, 0], [1.16, -0.64, z]], 0.014), { tone: 0.15, density: 4 }).at(G([0, 0, 0]), [yg, 0, 0]);

  // the witness: a post, a boom, a heavy weight, and the pen that hangs from it
  const tip: V = [x0, (R + 0.01) * Math.cos(pen), (R + 0.01) * Math.sin(pen)], mass: V = [x0, 0.8, tip[2] + 0.02];
  s.add(cylinder(0.03, 1.56), { tone: 0.16, shade: 0.9, density: 2.5 }).at(G([1.38, 0.14, mass[2]]), [yg, 0, 0]);
  s.add(tube([[1.38, 0.86, mass[2]], mass], 0.012), { tone: 0.12, density: 5 }).at(G([0, 0, 0]), [yg, 0, 0]);
  s.add(sphere(0.15), { tone: 0.12, shade: 1.1, density: 2.2 }).at(G(mass));
  s.add(tube([[mass[0], mass[1] - 0.14, mass[2]], tip], 0.006), { tone: 0.05, density: 10 }).at(G([0, 0, 0]), [yg, 0, 0]);
  s.add(sphere(0.026), { glow: true, density: 8 }).at(G(tip));
}
