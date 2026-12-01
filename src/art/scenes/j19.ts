// Exploring Post-Traumatic Growth Among Young Adults Coping With Parental Loss:
// The Role of Resilience and of Willingness to Seek Psychological Help (2024)
// A slice of a tree trunk. One early ring carries a mark. The rings right after it are thin and bend
// around the mark; the later ones grow wide again and round themselves out. Nothing erases the mark:
// the tree grows around it, and the widest rings come years afterwards.
import { type Scene, type V, TAU, tube, path, ring, cylinder, ellipsoid, sphere, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק צעירות וצעירים שאיבדו הורה בשנות בית הספר, ומצא שחוסן ונכונות לפנות לעזרה נפשית קשורים לצמיחה אחרי האובדן, ושהצמיחה גדולה יותר כשעבר זמן רב יותר. באיור: פרוסת גזע עץ שבאחת מטבעותיה המוקדמות יש סימן, והטבעות שאחריו מתרחבות סביבו עם השנים.',
    en: 'The study looked at young adults who lost a parent during their school years, and found that resilience and willingness to seek psychological help go together with growth after the loss, and that growth is greater when more time has passed. The picture: a slice of a tree trunk with a mark in one early ring, and the rings after it widening around it over the years.',
  };
  const C: V = [0.34, -0.16, 0], TILT = 0.95, K = 1.12, c = Math.cos(TILT), sn = Math.sin(TILT), G: V = [0, TILT, 0];
  const P = (p: V): V => { const q = rotate(p, G); return [C[0] + q[0] * K, C[1] + q[1] * K, C[2] + q[2] * K]; };
  const MARK = 2.05, AT = 4; // where the mark sits (angle on the slice) and in which ring
  const radii = [0.07, 0.14, 0.21, 0.275, 0.315, 0.345, 0.38, 0.435, 0.505, 0.59, 0.69, 0.8, 0.9];
  const grow = [1, 1, 1, 1, 1, 1, 1, 1, 1, 0.94, 0.86, 0.79, 0.74]; // pose A: the outer rings are not grown yet
  const ringPath = (i: number, r: number) => {
    const p1 = s.rand() * TAU, p2 = s.rand() * TAU, after = i - AT, dent = after >= 0 ? 0.075 * Math.exp(-after / 2.4) : 0, wide = 0.24 + 0.07 * Math.max(0, after);
    return path((t) => {
      const a = t * TAU, d = Math.atan2(Math.sin(a - MARK), Math.cos(a - MARK)); // d: how far round the slice from the mark
      const rr = r * (1 + 0.013 * Math.sin(3 * a + p1) + 0.008 * Math.sin(7 * a + p2)) - dent * Math.exp(-(d * d) / (wide * wide));
      return [rr * Math.cos(a), 0, rr * Math.sin(a)] as V;
    }, 140);
  };
  radii.forEach((r, i) => s.add(tube(ringPath(i, r), 0.0045), { tone: i < 6 ? 0.16 : 0.26, density: 0.9 + r }).at(P([0, 0, 0]), G, K * grow[i]).then(P([0, 0, 0]), G, K));

  // the wood between the rings: darker heartwood, pale sapwood, and the bark with the thickness of the slice
  s.add(ring(0, 0.36), { tone: 0.6, shade: 0.4, density: 0.42, rough: 0.003 }).at(P([0, -0.004, 0]), G, K);
  s.add(ring(0.36, 0.72), { tone: 0.8, shade: 0.4, density: 0.2 }).at(P([0, -0.004, 0]), G, K * 0.98).then(P([0, -0.004, 0]), G, K * 1.36);
  s.add(tube(ringPath(99, 0.985), 0.022), { tone: 0.12, shade: 1, density: 1.1, rough: 0.012 }).at(P([0, -0.01, 0]), G, K * 0.72).then(P([0, -0.01, 0]), G, K);
  s.add(cylinder(0.985, 0.13, false), { tone: 0.2, shade: 1.1, density: 0.55, rough: 0.014 }).at(P([0, -0.075 * 0.72, 0]), G, K * 0.72).then(P([0, -0.075, 0]), G, K);
  s.add(sphere(0.012), { tone: 0.05, density: 6 }).at(P([0, 0, 0]), G, K); // the pith
  s.add(tube([0.16, 0.26, 0.37, 0.47, 0.56].map((r, i) => [r * Math.cos(5.0 + 0.05 * (i % 2)), 0, r * Math.sin(5.0 + 0.05 * (i % 2))] as V), 0.003), { tone: 0.2, density: 1.2 }).at(P([0, 0, 0]), G, K); // one drying crack

  // the mark: a small sealed scar in the fifth ring
  const m = radii[AT] - 0.045, yaw = MARK + Math.PI / 2;
  const lying: V = [Math.atan2(Math.sin(yaw), c * Math.cos(yaw)), Math.asin(sn * Math.cos(yaw)), Math.atan2(sn * Math.sin(yaw), c)]; // turned on the slice, then tipped with it
  s.add(ellipsoid(0.03, 0.006, 0.058), { glow: true, density: 9 }).at(P([m * Math.cos(MARK), 0.004, m * Math.sin(MARK)]), lying, K);
}
