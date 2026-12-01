// The Artificial Third: Utilizing ChatGPT in Mental Health (2023)
// A tin-can telephone is a line for two. A small faceted body sits on the string and bends it:
// the third presence in a relationship that used to have two sides.
import { type Scene, type V, cylinder, disc, torus, tube, icosahedron, sheet, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'כשבינה מלאכותית נכנסת לחדר הטיפול, קשר בין שניים הופך לקשר בין שלושה. באיור: טלפון פחיות שנועד לשניים, וגוף שלישי שיושב על החוט ומכופף אותו.',
    en: 'When AI enters the therapy room, a bond between two becomes a bond among three. The picture: a tin-can telephone made for two, and a third body sitting on the string and bending it.',
  };

  // a can lying on its side; its closed bottom faces the centre, where the string is tied
  const can = (c: V, r: number, h: number, side: 1 | -1, yaw: number): V => {
    const rot: V = [yaw, 0, (side * Math.PI) / 2];
    const end = (y: number): V => { const o = rotate([0, y, 0], rot); return [c[0] + o[0], c[1] + o[1], c[2] + o[2]]; };
    s.add(cylinder(r, h, false), { tone: 0.42, shade: 1 }).at(c, rot);
    s.add(disc(r), { tone: 0.28, shade: 0.5 }).at(end(-h / 2), rot);
    for (const y of [-0.3, 0, 0.3]) s.add(torus(r * 1.02, r * 0.016), { tone: 0.15, density: 2 }).at(end(y * h), rot);
    s.add(torus(r, r * 0.06), { tone: 0.7, density: 2 }).at(end(h / 2), rot); // bright rim of the open end
    return end(-h / 2);
  };
  const left = can([-1.02, 0.1, 0.25], 0.44, 0.74, 1, 0.5);
  const right = can([1.2, 0.3, -0.5], 0.2, 0.34, -1, -0.35);

  // the third: a small gem resting on the string, heavier in pose B
  const gemA: V = [0.2, -0.2, -0.1], gemB: V = [0.2, -0.32, -0.1];
  s.add(icosahedron(0.17), { tone: 0.6, shade: 1.1, density: 2.4 }).at(gemA, [0.4, 0.3, 0.2]).then(gemB, [1.0, 0.5, 0.3]);
  s.add(icosahedron(0.05), { glow: true, density: 3 }).at([gemA[0], gemA[1], gemA[2]]).then(gemB);

  // each half of the string is a straight line from a can to the gem; it re-aims as the gem sinks
  const half = (from: V, a: V, b: V) => {
    const aim = (to: V): [V, number] => { const d: V = [to[0] - from[0], to[1] - from[1] + 0.17, to[2] - from[2]], len = Math.hypot(d[0], d[1], d[2]); return [[Math.atan2(-d[2], d[0]), 0, Math.asin(d[1] / len)], len]; };
    const [ra, la] = aim(a), [rb, lb] = aim(b);
    s.add(tube([[0, 0, 0], [1, 0, 0]], 0.004), { tone: 0.05, density: 14 }).at(from, ra, la).then(from, rb, lb);
  };
  half(left, gemA, gemB);
  half(right, gemA, gemB);

  // a low torn strip of ground far behind, so the line has a world to hang in
  s.add(sheet(3.6, 0.5, (x) => 0.05 * Math.sin(x * 3.1) + 0.03 * Math.sin(x * 7.3)), { tone: 0.72, rough: 0.012, density: 0.5 }).at([0, -0.86, -0.7], [0, 0.5, 0]);
}
