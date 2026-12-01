// Motor, cognitive, affective, and communication outcomes in patients with sustained remission of
// opsoclonus-myoclonus-ataxia syndrome (2025)
// A wind chime after the wind has dropped. Four pipes, one for each kind of outcome; the study listens
// to each of them in the quiet. In pose B one pipe is still swinging and the striker has not come to rest.
import { type Scene, type V, cylinder, dust, extrude, rotate, torus, tube } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'המחקר בודק מה שלומם של מי שהחלימו לאורך זמן מתסמונת אופסוקלונוס-מיוקלונוס-אטקסיה, בארבעה תחומים: תנועה, חשיבה, רגש ותקשורת. באיור: פעמוני רוח אחרי שהרוח שככה, ארבעה צינורות, וההקשבה למה שעדיין נע בשקט.',
    en: 'The study looks at how people in sustained remission from opsoclonus-myoclonus-ataxia syndrome are doing in four areas: movement, thinking, emotion and communication. The picture: a wind chime after the wind has dropped, four pipes, and a listening for what still moves in the quiet.',
  };
  const C: V = [-0.22, 0.62, 0]; // centre of the wooden top
  // something hanging from point p on a cord: swing = [pitch, roll] of the cord; returns a placer for parts along the cord
  const hung = (p: V, a: [number, number], b: [number, number]) => (down: number): [V, V, V, V] => {
    const at = (w: [number, number]): [V, V] => { const rot: V = [0, w[0], w[1]], r = rotate([0, -down, 0], rot); return [[p[0] + r[0], p[1] + r[1], p[2] + r[2]], rot]; };
    const [pa, ra] = at(a), [pb, rb] = at(b);
    return [pa, ra, pb, rb];
  };
  const cord = (p: V, len: number, a: [number, number], b: [number, number]) => s.add(tube([[0, 0, 0], [0, -len, 0]], 0.003), { tone: 0.3, density: 9 }).at(p, [0, a[0], a[1]]).then(p, [0, b[0], b[1]]);

  // the top: a wooden disc hung from a ring by three short cords, the ring from a cord that leaves the frame
  s.add(cylinder(0.34, 0.045), { tone: 0.55, shade: 1, density: 1.4 }).at(C);
  s.add(torus(0.34, 0.008), { tone: 0.1, density: 5 }).at([C[0], C[1] + 0.022, C[2]]);
  for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.3; s.add(tube([[0.26 * Math.cos(a), 0.02, 0.26 * Math.sin(a)], [0, 0.3, 0]], 0.003), { tone: 0.3, density: 9 }).at(C); }
  s.add(torus(0.035, 0.007), { tone: 0.1, density: 8 }).at([C[0], C[1] + 0.33, C[2]], [0, Math.PI / 2, 0]);
  s.add(tube([[0, 0.36, 0], [0.02, 0.9, 0]], 0.003), { tone: 0.3, density: 9 }).at(C);

  // four pipes of four lengths; in pose B the first is still swinging, the others have almost stopped
  const lens = [1.02, 0.7, 0.86, 0.56], sway: [number, number][] = [[0.05, 0.13], [-0.02, -0.02], [0.015, 0.02], [0.02, -0.03]];
  lens.forEach((len, k) => {
    const a = k * (Math.PI / 2) + 0.45, p: V = [C[0] + 0.25 * Math.cos(a), C[1] - 0.02, C[2] + 0.25 * Math.sin(a)], h = hung(p, [0, 0], sway[k]);
    cord(p, 0.12, [0, 0], sway[k]);
    const [pa, ra, pb, rb] = h(0.12 + len / 2);
    s.add(cylinder(0.052, len, false), { tone: 0.4, shade: 1.3, density: 2.2 }).at(pa, ra).then(pb, rb);
    for (const e of [0.12, 0.12 + len]) { const [qa, sa, qb, sb] = h(e); s.add(torus(0.052, 0.006), { tone: 0.05, density: 6 }).at(qa, sa).then(qb, sb); }
  });

  // the striker and, below it, the sail that catches the wind
  const swing: [number, number] = [0.03, 0.17], c = hung([C[0], C[1] - 0.02, C[2]], [0, 0], swing);
  cord([C[0], C[1] - 0.02, C[2]], 1.28, [0, 0], swing);
  const [ka, kra, kb, krb] = c(0.56);
  s.add(cylinder(0.105, 0.035), { tone: 0.5, shade: 1.1, density: 3 }).at(ka, kra).then(kb, krb);
  const [la, lra, lb, lrb] = c(1.42);
  const leaf: [number, number][] = [[0, 0.16], [0.07, 0.08], [0.1, -0.02], [0.07, -0.11], [0, -0.17], [-0.07, -0.11], [-0.1, -0.02], [-0.07, 0.08]];
  s.add(extrude(leaf, 0.008), { glow: true, density: 6 }).at(la, [0.45, lra[1], lra[2]]).then(lb, [-0.5, lrb[1], lrb[2]]);

  // what is left of the wind: two thin wisps far off, leaving to the right
  s.add(dust(0.32, 0.012, 0.08), { tone: 0.8, density: 0.5 }).at([1.0, 0.18, -0.7]).then([1.55, 0.2, -0.7]);
  s.add(dust(0.24, 0.01, 0.08), { tone: 0.8, density: 0.5 }).at([0.75, -0.2, -0.8]).then([1.2, -0.19, -0.8]);
}
