// Clinical Prompt Engineering: Encoding Clinical Knowledge into AI Training Simulations - A Crisis Deployment Case Study (2026)
// A music-box movement. Everything the tune knows is written in advance as pins on a cylinder;
// turn the crank and the comb plays it back, the same way, as many times as it is needed.
import { type Scene, type V, cylinder, box, sphere, rotate, TAU } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'איך מקודדים ידע קליני לתוך סימולציות אימון מבוססות בינה מלאכותית, ואיך מפעילים אותן בזמן משבר. באיור: מנגנון של תיבת נגינה, שבו הידע כולו כתוב מראש כפינים על גליל, והמסרק מנגן אותו בכל סיבוב.',
    en: 'How clinical knowledge can be encoded into AI training simulations, and how they are deployed during a crisis. The picture: a music-box movement, where all the knowledge is written in advance as pins on a cylinder and the comb plays it back on every turn.',
  };
  const G: V = [0.3, 0.9, 0], O: V = [-0.15, 0.4, -0.2];
  const W = (p: V): V => { const q = rotate(p, G); return [O[0] + q[0], O[1] + q[1], O[2] + q[2]]; };
  const X: V = [G[0], G[1], Math.PI / 2]; // rotation for things whose axis lies along the cylinder
  const r = 0.36, len = 1.7, turn = 0.55, touch = 0.2;
  // bedplate and the two bearings
  s.add(box(2.6, 0.06, 1.7), { tone: 0.7, shade: 0.6, density: 0.3, rough: 0.01 }).at(W([0.05, -0.5, 0.3]), G);
  for (const x of [-1, 1]) s.add(box(0.07, 0.56, 0.3), { tone: 0.16, shade: 1, density: 2 }).at(W([x * (len / 2 + 0.06), -0.22, 0]), G);
  // the cylinder (axis along x) and its pins
  s.add(cylinder(r, len), { tone: 0.62, shade: 1.1, density: 0.9 }).at(W([0, 0, 0]), X);
  const pin = (x: number, a: number): V => W([x, (r + 0.012) * Math.sin(a), (r + 0.012) * Math.cos(a)]);
  const teeth = 20, tx = (i: number) => -len / 2 + 0.08 + (i * (len - 0.16)) / (teeth - 1);
  for (let i = 0; i < 150; i++) {
    const x = tx(Math.floor(s.rand() * teeth)), a = s.rand() * TAU;
    s.add(sphere(0.014), { tone: 0.05, density: 9 }).at(pin(x, a)).then(pin(x, a + turn));
  }
  s.add(sphere(0.028), { glow: true, density: 12 }).at(pin(tx(12), touch - turn)).then(pin(tx(12), touch)); // the pin about to pluck its tooth
  // the comb: twenty steel teeth, long (low notes) to short (high notes), reaching the cylinder from the front
  const zc = r * Math.cos(touch) + 0.012, yc = r * Math.sin(touch) + 0.012;
  for (let i = 0; i < teeth; i++) {
    const L = 0.78 - i * 0.022;
    s.add(box(0.058, 0.012, L), { tone: 0.2, shade: 0.8, density: 3 }).at(W([tx(i), yc, zc + L / 2]), G);
  }
  s.add(box(len + 0.1, 0.07, 0.42), { tone: 0.12, shade: 1, density: 1.6 }).at(W([0, yc, zc + 0.8]), G);
  // the crank wheel on the axle, and its knob going round
  const cx = len / 2 + 0.2, knob = (a: number): V => W([cx + 0.07, 0.22 * Math.sin(a), 0.22 * Math.cos(a)]);
  s.add(cylinder(0.035, 0.2), { tone: 0.1, density: 4 }).at(W([len / 2 + 0.12, 0, 0]), X);
  s.add(cylinder(0.27, 0.03), { tone: 0.25, shade: 1, density: 1.6 }).at(W([cx, 0, 0]), X);
  s.add(cylinder(0.03, 0.16), { tone: 0.05, density: 6 }).at(knob(0.9), X).then(knob(0.9 + turn * 2), X);
}
