// The Relationship Between Seeking Emotional Support and Mental Resilience to Post-Traumatic Growth Among
// Adolescents in Emerging Adulthood Who Experienced Parental Loss (2022)
// A climbing plant on a garden trellis. Where it has grown to, a piece of the trellis is gone. The young
// shoot first reaches into the gap, where the support used to be; then it turns and finds the lath beside
// it, and goes on growing. Growth here is not doing without support, it is reaching for it again.
import { type Scene, type Shape, type V, TAU, tube, mesh, path, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'המחקר עוסק בצעירים שאיבדו הורה, ובקשר בין פנייה לתמיכה רגשית וחוסן נפשי לבין צמיחה אחרי האובדן. באיור: צמח מטפס על סבכה שחלק ממנה חסר; הענף הצעיר נשלח אל הרווח, ואז פונה ונאחז בפס שלידו וממשיך לצמוח.',
    en: 'The study concerns young people who lost a parent, and how seeking emotional support and resilience relate to growth after the loss. The picture: a climbing plant on a trellis with a piece missing; the young shoot reaches into the gap, then turns, takes hold of the lath beside it and grows on.',
  };

  // everything lives on the plane of the trellis, which is turned a little for depth
  const O: V = [0, 0, -0.1], TURN = 0.24, G: [number, number] = [0.22, 0.14], HOLE = 0.44;
  const flat = (sh: Shape, mat: Parameters<Scene['add']>[1]) => s.add(sh, mat).at(O, [TURN, 0, 0]);
  const world = (x: number, y: number, z = 0): V => { const p = rotate([x, y, z], [TURN, 0, 0]); return [O[0] + p[0], O[1] + p[1], O[2] + p[2]]; };

  // the trellis: two families of slanted laths; around G they are broken off, each at its own length
  for (const dir of [1, -1]) for (let k = -11; k <= 11; k++) {
    const cut = HOLE * (0.86 + 0.3 * s.rand()), z = dir * 0.012;
    let run: V[] = [];
    const flush = () => { if (run.length > 1) flat(tube(run, 0.013), { tone: 0.56, shade: 0.8, density: 1.1 }); run = []; };
    for (let x = -1.8; x <= 2.5; x += 0.03) {
      const y = dir * x + k * 0.37;
      if (Math.abs(y) < 1.03 + 0.1 * (x + 1.8) && Math.hypot(x - G[0], y - G[1]) > cut) run.push([x, y, z]); else flush();
    }
    flush();
  }
  flat(tube([[0.42, 0.42, 0.012], [0.3, 0.2, 0.03]], 0.013), { tone: 0.5, density: 1.3 }); // one snapped end still hanging into the gap

  // the plant: a stem that has climbed from the lower left, with a leaf at every turn
  const stem = (t: number): V => [-1.3 + 1.04 * t + 0.1 * Math.sin(t * 10), -1.2 + 1.16 * t + 0.04 * Math.cos(t * 10), 0.035];
  flat(tube(path(stem, 60), 0.014), { tone: 0.1, shade: 1, density: 2.6 });
  const half = (side: number): V[][] => { const o: [number, number][] = [[0, 0], [0.05, 0.036], [0.12, 0.052], [0.19, 0.036], [0.26, 0]]; return o.slice(0, -1).flatMap((p, i) => { const q = o[i + 1]; return [[[p[0], 0, 0], [p[0], side * p[1], 0.02], [q[0], side * q[1], 0.02]], [[p[0], 0, 0], [q[0], side * q[1], 0.02], [q[0], 0, 0]]] as V[][]; }); };
  const leaf: Shape = mesh([...half(1), ...half(-1)]);
  for (let i = 0; i < 11; i++) {
    const t = 0.06 + i * 0.088, p = stem(t), q = stem(t + 0.01), a = Math.atan2(q[1] - p[1], q[0] - p[0]) + (i % 2 ? 1.05 : -1.05), size = 1 + 0.45 * Math.sin(i * 2.1) ** 2;
    s.add(leaf, { tone: 0.24, shade: 1.3, density: 3 }).at(world(p[0], p[1], 0.04), [TURN, 0, a], size).then(world(p[0], p[1], 0.04), [TURN, 0, a + (i % 2 ? 0.07 : -0.07)]);
  }

  // the young shoot at the end of the stem: in pose A it points into the gap, in pose B it has turned to the lath beside it
  const E = stem(1), base = world(E[0], E[1], 0.035), INTO = 0.32, FOUND = 1.22;
  const shoot = (sh: Shape, mat: Parameters<Scene['add']>[1]) => s.add(sh, mat).at(base, [TURN, 0, INTO]).then(base, [TURN, 0, FOUND]);
  const curve = (t: number): V => [0.6 * t, 0.07 * Math.sin(t * Math.PI), 0];
  shoot(tube(path(curve, 24), 0.011), { tone: 0.1, shade: 1, density: 3 });
  for (const [t, side] of [[0.45, 1], [0.72, -1]] as const) { const p = curve(t); shoot({ area: leaf.area * 0.5, twoSided: true, sample(g) { const q = leaf.sample(g), r = rotate([q.p[0] * 0.7, q.p[1] * 0.7, q.p[2] * 0.7], [0, 0, side * 0.9]); return { p: [p[0] + r[0], p[1] + r[1], p[2] + r[2]], n: q.n }; } }, { tone: 0.3, shade: 1.3, density: 3.4 }); }
  // the tendril at its very tip: the part that reaches. It is the point of the picture.
  shoot(tube(path((t) => [0.6 + 0.02 + 0.06 * t + 0.05 * (1 - 0.5 * t) * Math.sin(t * TAU * 1.75), 0.05 * (1 - 0.5 * t) * (1 - Math.cos(t * TAU * 1.75)), 0.02 * t], 40), 0.008), { glow: true, density: 10 });
}
