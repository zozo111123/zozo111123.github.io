// A Scalable AI-Based System for Evaluating and Enhancing Responsible Media Coverage of Suicide (2026)
// Papageno's panpipes, built from cut-paper tubes. The pipes on the left are still torn and too long:
// their ragged ends lift off, each pipe is re-cut to its true length, and a robin sings on the trimmed end.
// (Reporting re-tuned from the Werther effect to the Papageno effect: every article re-cut until it sounds right.)
import { type Scene, type V, cylinder, disc, torus, box, mesh, ellipsoid, sphere, cone, tube, rotate, TAU } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'מערכת בינה מלאכותית שמעריכה כתבות על התאבדות ומשפרת אותן לפי הנחיות ארגון הבריאות העולמי לדיווח אחראי, בכמה שפות. באיור: חליל פאן מגלילי נייר שקצותיו הקרועים נגזמים עד שכל קנה מכוון, וציפור שיר קטנה שרה עליו.',
    en: 'An AI system that rates news articles about suicide against the WHO guidelines for responsible reporting and rewrites them to follow those guidelines, in several languages. The picture: panpipes of paper tubes whose torn ends are trimmed until every pipe rings true, with a small songbird singing on them.',
  };
  // the whole instrument is one tilted group: W places a local point, R gives the matching rotation
  const O: V = [-0.1, 0.0, 0.1], G: V = [-0.3, 0.32, -0.1];
  const W = (p: V): V => { const q = rotate(p, G); return [O[0] + q[0], O[1] + q[1], O[2] + q[2]]; };
  const R = (roll = 0, spin = 0): V => [G[0] + spin, G[1], G[2] + roll];
  const n = 8, r = 0.088, top = 0.4, px = (i: number) => -0.74 + i * 0.19;

  for (let i = 0; i < n; i++) {
    const L = 1.72 - i * 0.15, x = px(i), torn = i < 5;
    s.add(cylinder(r, L, false), { tone: 0.5 + 0.07 * (i % 2), shade: 1, rough: torn ? 0.005 : 0 }).at(W([x, top - L / 2, 0]), R());
    s.add(disc(r * 0.93), { tone: 0.06, shade: 0.3, density: 1.6 }).at(W([x, top - 0.015, 0]), R()); // the dark mouth of the pipe
    s.add(torus(r, 0.007), { tone: 0.8, density: 4 }).at(W([x, top, 0]), R()); // the true cut line
    if (!torn) continue;
    // the torn excess above the cut line: a ragged paper collar that lifts off and drifts away
    const e = 0.16 + 0.22 * s.rand(), K = 14, jag = Array.from({ length: K }, () => e * (0.4 + 0.6 * s.rand()));
    const tris: V[][] = [];
    for (let k = 0; k < K; k++) {
      const a0 = (TAU * k) / K, a1 = (TAU * (k + 1)) / K, h0 = jag[k], h1 = jag[(k + 1) % K];
      const p0: V = [r * Math.cos(a0), 0, r * Math.sin(a0)], p1: V = [r * Math.cos(a1), 0, r * Math.sin(a1)];
      tris.push([p0, p1, [p1[0], h1, p1[2]]], [p0, [p1[0], h1, p1[2]], [p0[0], h0, p0[2]]]);
    }
    const up = 0.2 + 0.2 * s.rand(), dx = -0.04 - 0.16 * s.rand(), dz = 0.3 * (s.rand() - 0.5);
    s.add(mesh(tris), { tone: 0.6, shade: 0.9, rough: 0.007, density: 1.5 })
      .at(W([x, top, 0]), R()).then(W([x + dx, top + up, dz]), R(0.5 * (s.rand() - 0.5), 1.2 * (s.rand() - 0.5)));
  }
  // two bindings hold the pipes together
  const mid = (px(0) + px(n - 1)) / 2, span = px(n - 1) - px(0) + 2 * r + 0.03;
  for (const y of [0.2, -0.02]) s.add(box(span, 0.06, 2 * r + 0.025), { tone: 0.16, shade: 0.8, density: 1.4 }).at(W([mid, y, 0]), R());

  // the songbird on the trimmed pipes: a robin, its breast is the one warm accent
  const k = 1.3, P: V = [px(6.45), top, 0];
  const B = (dx: number, dy: number, dz = 0): V => W([P[0] + dx * k, P[1] + dy * k, P[2] + dz * k]);
  const ink = { tone: 0.24, shade: 0.9, density: 3 };
  s.add(ellipsoid(0.15 * k, 0.105 * k, 0.1 * k), ink).at(B(0.02, 0.16), R(-0.45)).then(B(0.02, 0.165), R(-0.55));
  s.add(ellipsoid(0.11 * k, 0.058 * k, 0.03 * k), { tone: 0.08, density: 3 }).at(B(0.06, 0.16, 0.085), R(-0.55)).then(B(0.07, 0.165, 0.085), R(-0.7));
  s.add(box(0.22 * k, 0.014 * k, 0.07 * k), { tone: 0.12, density: 3 }).at(B(0.2, 0.085), R(-0.4)).then(B(0.205, 0.1), R(-0.15));
  s.add(ellipsoid(0.058 * k, 0.07 * k, 0.05 * k), { glow: true, density: 5 }).at(B(-0.078, 0.15, 0.035), R(-0.3)).then(B(-0.082, 0.16, 0.035), R(-0.4));
  const head = (dx: number, dy: number): [V, V] => [B(-0.1 + dx, 0.275 + dy), B(-0.092 + dx, 0.3 + dy)];
  const beak = (roll: number, lift: number): V => B(-0.1 - 0.1 * Math.sin(roll), 0.275 + lift + 0.1 * Math.cos(roll));
  s.add(sphere(0.072 * k), ink).at(head(0, 0)[0]).then(head(0, 0)[1]);
  s.add(sphere(0.012 * k), { tone: 0, density: 8 }).at(B(-0.125, 0.295, 0.064)).then(B(-0.115, 0.322, 0.064));
  s.add(cone(0.022 * k, 0.001, 0.085 * k), { tone: 0.05, density: 5 }).at(beak(1.2, 0), R(1.2)).then(beak(0.8, 0.028), R(0.8)); // upper bill lifts: it sings
  s.add(cone(0.02 * k, 0.001, 0.075 * k), { tone: 0.05, density: 5 }).at(beak(1.5, 0), R(1.5)).then(beak(1.75, 0.02), R(1.75));
  for (const [x, z] of [[-0.02, 0.035], [0.05, -0.03]]) s.add(tube([B(x, 0.075, z), B(x - 0.012, 0, z)], 0.006), { tone: 0.05, density: 12 });
}
