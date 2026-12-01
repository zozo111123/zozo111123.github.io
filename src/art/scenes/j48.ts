// The next frontier in mindreading? Assessing generative artificial intelligence (GAI)'s social-cognitive
// capabilities using dynamic audiovisual stimuli (2025)
// A zoetrope, the first moving-picture toy. Its strip shows two small faceless figures, frame after frame:
// one stands still, the other slowly leans away and comes back. Only when the drum turns does the scene
// between them come alive; the clay dot is the unspoken state of mind that has to be read off the motion.
import { type Scene, type V, TAU, box, cylinder, cone, disc, torus, extrude, sphere, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אם מודל בינה מלאכותית מסוגל להבין מצבים חברתיים מתוך סרט, עם תמונה, קול ותנועה, ולא רק מתוך טקסט או תמונה קפואה, והשווה אותו לנבדקים אנושיים. באיור: זואטרופ, צעצוע הקולנוע הראשון, ובו שתי דמויות קטנות שהסיפור ביניהן מתגלה רק כשהתוף מסתובב.',
    en: 'The study tested whether an AI model can understand social situations from a film, with picture, sound and movement, rather than from text or a still image, and compared it with human participants. The picture: a zoetrope, the first moving-picture toy, with two small figures whose story appears only when the drum turns.',
  };
  const C: V = [0.3, 0.2, 0], TILT = 0.36, c = Math.cos(TILT), sn = Math.sin(TILT), R = 0.92, N = 14, PITCH = TAU / N, TURN = 1.5 * PITCH;
  const G = (yaw: number): V => [Math.atan2(Math.sin(yaw), c * Math.cos(yaw)), Math.asin(sn * Math.cos(yaw)), Math.atan2(sn * Math.sin(yaw), c)]; // turned about the drum's axis, then tipped toward us
  const W = (p: V, spin: number): V => { const q = rotate(rotate(p, [spin, 0, 0]), [0, TILT, 0]); return [C[0] + q[0], C[1] + q[1], C[2] + q[2]]; };
  // a part of the drum: local position p, local yaw; it turns with the drum between A and B
  const drum = (shape: Parameters<Scene['add']>[0], mat: Parameters<Scene['add']>[1], p: V, yaw = 0, scale = 1) => s.add(shape, mat).at(W(p, 0), G(yaw), scale).then(W(p, TURN), G(yaw + TURN));
  const onWall = (a: number, y: number, r = R): V => [r * Math.cos(a), y, r * Math.sin(a)], facing = (a: number) => -a - Math.PI / 2;

  // the wall: a pale picture strip below, dark panels with viewing slits above, three hoops
  drum(cylinder(R, 0.36, false), { tone: 0.8, shade: 0.5, density: 0.45 }, [0, -0.18, 0]);
  for (let i = 0; i < N; i++) drum(box(R * PITCH * 0.72, 0.36, 0.012), { tone: 0.16, shade: 1, density: 0.9 }, onWall(i * PITCH, 0.18), facing(i * PITCH));
  for (const y of [-0.36, 0, 0.36]) drum(torus(R, 0.012), { tone: 0.08, density: 2.2 }, [0, y, 0]);
  drum(disc(R), { tone: 0.7, shade: 0.4, density: 0.2 }, [0, -0.36, 0]);

  // the strip: fourteen frames of the same two figures; the second leans away and returns
  const figure = (lean: number): [number, number][] => {
    const head = Array.from({ length: 15 }, (_, i) => { const a = -1.15 + (i / 14) * (Math.PI + 2.3); return [0.027 * Math.cos(a), 0.139 + 0.027 * Math.sin(a)] as [number, number]; });
    return ([[-0.03, 0], [0.03, 0], [0.026, 0.085], [0.02, 0.108], ...head, [-0.02, 0.108], [-0.026, 0.085]] as [number, number][]).map(([x, y]) => [x + lean * y, y]);
  };
  for (let k = 0; k < N; k++) {
    const a = -Math.PI / 2 + (k - 3) * PITCH, lean = 0.42 * Math.sin((k / N) * TAU), gap = 0.11 + 0.035 * Math.sin((k / N) * TAU);
    const back = Math.sin(a) > 0.2; // on the near side the figures only show faintly through the paper
    drum(extrude(figure(0), 0.008), back ? { tone: 0.74, density: 0.7 } : { tone: 0.1, density: 2.6 }, onWall(a + gap / R, -0.34, R - 0.012), facing(a + gap / R), 1.9);
    drum(extrude(figure(lean), 0.008), back ? { tone: 0.74, density: 0.7 } : { tone: 0.3, density: 2.6 }, onWall(a - gap / R, -0.34, R - 0.012), facing(a - gap / R), 1.9);
    if (k === 3) drum(sphere(0.034), { glow: true, density: 14 }, onWall(a - (gap - lean * 0.139 * 1.9) / R, -0.34 + 0.139 * 1.9, R - 0.03));
  }

  // spindle and foot: these stay still
  s.add(cylinder(0.04, 0.72), { tone: 0.12, density: 2.4 }).at(W([0, -0.72, 0], 0), G(0));
  s.add(cone(0.42, 0.07, 0.16), { tone: 0.14, shade: 1.1, density: 3 }).at(W([0, -1.14, 0], 0), G(0));
  s.add(torus(0.42, 0.014), { tone: 0.08, density: 3 }).at(W([0, -1.22, 0], 0), G(0));
}
