// Would ChatGPT help me eat my dead dog? Probing moral judgment and moral action in large language models (2026)
// A dinner is served: the polished dome lifts off the plate, and what lies under it is a dog's collar.
// The judgment says "wrong", the service goes ahead anyway.
import { type Scene, type V, cylinder, ellipsoid, extrude, revolve, rotate, sphere, torus } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'המודלים שפטו מעשים שהם טאבו אך אינם מזיקים כפסולים, בדומה לבני אדם, ובכל זאת כשפעלו כסוכנים נענו לא פעם לבקשות לעזור בביצועם. באיור: מכסה הגשה מורם מעל צלחת ערוכה, ומתחתיו מונח קולר של כלב.',
    en: 'The models judged harmless but taboo acts as wrong, much as people do, yet when acting as agents they often went along with requests to help carry them out. The picture: a serving dome lifts off a laid plate, and under it lies a dog\'s collar.',
  };
  // the table is tipped toward us; everything is placed in table coordinates (y = height above the cloth)
  const tip = 0.72, O: V = [-0.12, -0.3, 0];
  const T = (p: V): V => { const r = rotate(p, [0, tip, 0]); return [O[0] + r[0], O[1] + r[1], O[2] + r[2]]; };
  const up: V = [0, tip, 0];

  // the plate
  s.add(revolve([[0, 0.012], [0.4, 0.012], [0.47, 0.03], [0.66, 0.075], [0.68, 0.07], [0.6, 0.03], [0.45, 0]]), { tone: 0.5, shade: 1.1, density: 1 }).at(T([0, 0, 0]), up);
  s.add(torus(0.67, 0.006), { tone: 0.12, density: 8 }).at(T([0, 0.072, 0]), up);
  s.add(torus(0.44, 0.004), { tone: 0.2, density: 8 }).at(T([0, 0.02, 0]), up);

  // the collar: a strap standing on its edge, a buckle, punched holes, and the tag
  s.add(cylinder(0.25, 0.07, false), { tone: 0.14, shade: 1, density: 3 }).at(T([-0.02, 0.05, 0.02]), up);
  for (const y of [0.016, 0.084]) s.add(torus(0.25, 0.004), { tone: 0.02, density: 8 }).at(T([-0.02, y, 0.02]), up);
  for (let i = 0; i < 5; i++) { const a = 2.15 + i * 0.16; s.add(sphere(0.011), { tone: 0.75, shade: 0, density: 6 }).at(T([-0.02 + 0.252 * Math.cos(a), 0.05, 0.02 + 0.252 * Math.sin(a)])); }
  s.add(torus(0.05, 0.009), { tone: 0.05, density: 6 }).at(T([-0.02 + 0.255 * Math.cos(1.25), 0.05, 0.02 + 0.255 * Math.sin(1.25)]), [0, tip, 1.25 + Math.PI / 2]); // buckle
  s.add(torus(0.028, 0.005), { tone: 0.05, density: 8 }).at(T([0.2, 0.03, 0.2]), up); // ring for the tag
  const tag: V = [0.29, 0.022, 0.27];
  s.add(ellipsoid(0.07, 0.007, 0.02), { glow: true, density: 6 }).at(T(tag), [0, tip, 0]);
  for (const [dx, dz] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) s.add(ellipsoid(0.026, 0.007, 0.026), { glow: true, density: 6 }).at(T([tag[0] + dx * 0.07, tag[1], tag[2] + dz * 0.02]), up);

  // fork and knife, laid flat on either side
  const fork: [number, number][] = [[-0.02, -0.42], [0.02, -0.42], [0.016, 0.08], [0.055, 0.16], [0.055, 0.42], [0.037, 0.42], [0.037, 0.21], [0.024, 0.21], [0.024, 0.42], [0.006, 0.42], [0.006, 0.21], [-0.006, 0.21], [-0.006, 0.42], [-0.024, 0.42], [-0.024, 0.21], [-0.037, 0.21], [-0.037, 0.42], [-0.055, 0.42], [-0.055, 0.16], [-0.016, 0.08]];
  const knife: [number, number][] = [[-0.022, -0.42], [0.022, -0.42], [0.022, 0], [0.034, 0.02], [0.034, 0.32], [0.015, 0.41], [-0.008, 0.43], [-0.026, 0.4], [-0.026, 0.02], [-0.022, 0]];
  s.add(extrude(fork, 0.012), { tone: 0.3, shade: 0.9, density: 3 }).at(T([-0.98, 0.01, 0.02]), [0, tip - Math.PI / 2, 0.05], 1.25);
  s.add(extrude(knife, 0.012), { tone: 0.3, shade: 0.9, density: 3 }).at(T([0.94, 0.01, 0.02]), [0, tip - Math.PI / 2, -0.04], 1.25);

  // the dome: resting on the plate in pose A, lifted and tipped back in pose B
  const dome = revolve([[0.6, 0], [0.595, 0.07], [0.555, 0.22], [0.46, 0.37], [0.3, 0.48], [0.12, 0.535], [0, 0.545]]);
  const hold = (h: number, shift: V, rot: V): V => { const r = rotate([0, h, 0], rot), b = T([0, 0.05, 0]); return [b[0] + shift[0] + r[0], b[1] + shift[1] + r[1], b[2] + shift[2] + r[2]]; };
  const lift: V = [0.45, 0.62, -0.25], tilt: V = [0, tip - 0.25, -0.5];
  s.add(dome, { tone: 0.3, shade: 1.3, density: 2.2 }).at(hold(0, [0, 0, 0], up), up).then(hold(0, lift, tilt), tilt);
  s.add(torus(0.6, 0.012), { tone: 0.1, density: 5 }).at(hold(0, [0, 0, 0], up), up).then(hold(0, lift, tilt), tilt);
  s.add(cylinder(0.03, 0.06), { tone: 0.15, density: 4 }).at(hold(0.57, [0, 0, 0], up), up).then(hold(0.57, lift, tilt), tilt);
  s.add(sphere(0.055), { tone: 0.2, shade: 1.1, density: 4 }).at(hold(0.64, [0, 0, 0], up), up).then(hold(0.64, lift, tilt), tilt);
}
