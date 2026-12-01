// Inducing state anxiety in LLM agents reproduces human-like biases in consumer decision-making (2026)
// A shopper with no stomach still "stress-eats". A wire shopping basket holds apples; a dark cloud
// drifts over it, and the apples are out on the floor while the doughnuts have taken their place.
import { type Scene, type V, sphere, torus, tube, dust, sheet, arc } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'סוכני בינה מלאכותית ערכו קניות במכולת לפני ואחרי חשיפה לסיפורים מעוררי חרדה, ואחריה בחרו סלים בריאים פחות, בדומה להטיות מוכרות אצל בני אדם. באיור: סל קניות שענן כהה מתקרב אליו, התפוחים יוצאים ממנו והסופגניות נכנסות.',
    en: 'AI agents did grocery shopping before and after reading anxiety-inducing stories, and afterwards chose less healthy baskets, much like known human biases. The picture: a shopping basket under an approaching dark cloud; the apples leave it and the doughnuts move in.',
  };
  const C: V = [-0.05, -0.62, 0], YAW = 0.35, W = 0.74, D = 0.44, H = 0.6, K = 0.8; // half sizes of the rim; K = how much the bottom narrows
  const R: V = [YAW, 0, 0];
  const loop = (w: number, d: number, y: number): V[] => [[-w, y, -d], [w, y, -d], [w, y, d], [-w, y, d], [-w, y, -d]];
  const wire = (pts: V[], r: number, tone = 0.12, density = 6) => s.add(tube(pts, r), { tone, density }).at(C, R);
  wire(loop(W, D, H), 0.022, 0.08, 5);
  wire(loop(W * K, D * K, 0), 0.014);
  wire(loop(W * 0.9, D * 0.9, H * 0.5), 0.008, 0.2, 8);
  for (let i = -5; i <= 5; i++) for (const z of [-1, 1]) wire([[(i / 5) * W, H, z * D], [(i / 5) * W * K, 0, z * D * K]], 0.007, 0.2, 9);
  for (let i = -2; i <= 2; i++) for (const x of [-1, 1]) wire([[x * W, H, (i / 2.5) * D], [x * W * K, 0, (i / 2.5) * D * K]], 0.007, 0.2, 9);
  for (let i = -3; i <= 3; i++) wire([[(i / 3.5) * W * K, 0, -D * K], [(i / 3.5) * W * K, 0, D * K]], 0.006, 0.25, 8);
  for (const z of [-1, 1]) wire(arc(0.4, 0, Math.PI).map((p): V => [p[0], H + p[1] * 0.75, z * D * 0.96]), 0.02, 0.08, 5);

  // local point of the basket -> stage
  const at = (x: number, y: number, z: number): V => [C[0] + x * Math.cos(YAW) + z * Math.sin(YAW), C[1] + y, C[2] - x * Math.sin(YAW) + z * Math.cos(YAW)];
  // three apples: inside in pose A, out on the floor in pose B (one of them is the clay accent)
  const apples: [V, V][] = [[at(-0.32, 0.17, 0.05), [-1.32, -0.47, 0.5]], [at(0.05, 0.17, -0.08), [-1.05, -0.47, 0.72]], [at(0.36, 0.17, 0.1), [-1.42, -0.47, 0.85]]];
  apples.forEach(([a, b], i) => {
    s.add(sphere(0.16), i === 1 ? { glow: true, density: 2.2 } : { tone: 0.3, shade: 1, density: 1.6 }).at(a).then(b, [0, 0, 0.5]);
    s.add(tube([[0, 0.13, 0], [0.02, 0.23, 0]], 0.008), { tone: 0.05, density: 10 }).at(a).then(b, [0, 0, 0.5]);
  });
  // three doughnuts: a stack on the floor in pose A, in the basket in pose B
  [at(-0.34, 0.2, 0), at(0.04, 0.3, 0.05), at(0.4, 0.2, -0.05)].forEach((b, i) => {
    const a: V = [1.2, -0.56 + i * 0.125, 0.45];
    s.add(torus(0.13, 0.062), { tone: 0.7, shade: 1, density: 4 }).at(a).then(b, [0, 0.5 + 0.25 * (i - 1), 0.2 * (1 - i)]);
    s.add(torus(0.13, 0.045), { tone: 0.1, shade: 0.5, density: 3 }).at([a[0], a[1] + 0.028, a[2]]).then([b[0], b[1] + 0.025, b[2] + 0.012], [0, 0.5 + 0.25 * (i - 1), 0.2 * (1 - i)]);
  });
  // the cloud: small and far in pose A, large and right overhead in pose B
  s.add(dust(0.55, 0.13, 0.3), { tone: 0.08, density: 4 }).at([1.25, 0.82, -0.7], [0, 0, 0], 0.4).then([0, 0.62, 0]);
  s.add(dust(0.3, 0.1, 0.2), { tone: 0.3, density: 3 }).at([1.4, 0.9, -0.7], [0, 0, 0], 0.4).then([0.3, 0.76, 0.05]);
  s.add(sheet(3.6, 1.6), { tone: 0.75, rough: 0.01, density: 0.12 }).at([0, -0.64, 0.2]);
}
