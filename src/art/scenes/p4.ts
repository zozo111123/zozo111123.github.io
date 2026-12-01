// When the Body Speaks and the Tone Echoes: Exploring GAI Multimodal Emotion Recognition (2026)
// Feeling without a single word: only a posture and a tone. A jointed wooden artist's mannequin has no face
// to read; it holds a conductor's baton, the gesture that is nothing but tone. In pose A the body is open and the
// baton is raised; in pose B the same body closes and the baton is lowered along a dotted sweep.
import { type Scene, type Shape, type V, ellipsoid, sphere, cylinder, cone, tube, bezier, sheet } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק עד כמה מודלים של בינה מלאכותית יוצרת מזהים רגשות בלי מילים, מתוך תנועות גוף ומתוך טון הדיבור, בהשוואה לבני אדם. באיור: בובת עץ של ציירים, בלי פנים, מחזיקה שרביט מנצחים; התנוחה שלה והתנועה של השרביט הן כל מה שיש לקרוא.',
    en: 'The study tested how well generative AI models recognize emotions without words, from body movement and from tone of voice, compared with people. The picture: a faceless wooden artist\'s mannequin holding a conductor\'s baton; its posture and the sweep of the baton are all there is to read.',
  };

  const K = 1.02, P: V = [-0.34, -0.2, 0];
  const go = (from: V, d: V, len: number): V => { const l = Math.hypot(d[0], d[1], d[2]); return [from[0] + (d[0] / l) * len * K, from[1] + (d[1] / l) * len * K, from[2] + (d[2] / l) * len * K]; };
  // how to lay a shape that stands on the y axis along the line from a to b
  const along = (a: V, b: V): [V, V] => { const d: V = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]); return [[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], [Math.atan2(d[2], -d[0]), 0, Math.acos(d[1] / l)]]; };

  // one pose of the skeleton: every joint, from the directions of the spine, head, arms and legs
  const pose = (spine: V, head: V, armF: [V, V], armO: [V, V]) => {
    const chest = go(P, spine, 0.34), neck = go(chest, spine, 0.1), top = go(neck, head, 0.2);
    const shF = go(go(chest, spine, 0.04), [1, 0, 0.1], 0.17), shO = go(go(chest, spine, 0.04), [-1, 0, 0.1], 0.17);
    const elF = go(shF, armF[0], 0.27), wrF = go(elF, armF[1], 0.25), elO = go(shO, armO[0], 0.27), wrO = go(elO, armO[1], 0.25);
    const hipF = go(P, [1, -0.3, 0], 0.09), hipO = go(P, [-1, -0.3, 0], 0.09), knF = go(hipF, [0.22, -1, 0.12], 0.33), knO = go(hipO, [-0.1, -1, 0.02], 0.33), anF = go(knF, [0.08, -1, -0.12], 0.32), anO = go(knO, [-0.04, -1, 0], 0.32);
    return { chest, neck, top, shF, shO, elF, wrF, elO, wrO, hipF, hipO, knF, knO, anF, anO, tipF: go(wrF, armF[1], 0.55), midF: go(wrF, armF[1], 0.22), handO: go(wrO, armO[1], 0.1), toeF: go(anF, [0.3, -0.25, 1], 0.12), toeO: go(anO, [-0.2, -0.25, 1], 0.12), P };
  };
  type J = keyof ReturnType<typeof pose>;
  const A = pose([0.06, 1, -0.05], [0.12, 1, 0.1], [[0.88, 0.42, 0.1], [0.5, 0.82, 0.12]], [[-0.9, 0.3, 0.15], [-0.62, 0.74, 0.25]]);
  const B = pose([-0.14, 1, 0.12], [-0.3, 0.85, 0.42], [[0.3, -0.94, 0.1], [0.42, -0.8, 0.42]], [[-0.3, -0.92, 0.2], [0.72, 0.42, 0.55]]);

  const wood = (tone: number, density = 1.5) => ({ tone, shade: 1.15, density });
  const limb = (a: J, b: J, sh: Shape, tone: number) => { const [pa, ra] = along(A[a], A[b]), [pb, rb] = along(B[a], B[b]); s.add(sh, wood(tone)).at(pa, ra, K).then(pb, rb); };
  const ball = (j: J, r: number) => s.add(sphere(r), { tone: 0.12, shade: 1, density: 2.4 }).at(A[j], [0, 0, 0], K).then(B[j]);
  limb('P', 'chest', ellipsoid(0.12, 0.2, 0.085), 0.42); limb('neck', 'top', ellipsoid(0.078, 0.105, 0.085), 0.5);
  s.add(ellipsoid(0.11, 0.075, 0.08), wood(0.36)).at(P, [0, 0, 0], K);
  limb('shF', 'elF', ellipsoid(0.042, 0.135, 0.042), 0.46); limb('elF', 'wrF', ellipsoid(0.036, 0.125, 0.036), 0.5);
  limb('shO', 'elO', ellipsoid(0.042, 0.135, 0.042), 0.46); limb('elO', 'wrO', ellipsoid(0.036, 0.125, 0.036), 0.5); limb('wrO', 'handO', ellipsoid(0.03, 0.055, 0.018), 0.4);
  limb('hipF', 'knF', ellipsoid(0.058, 0.165, 0.058), 0.44); limb('knF', 'anF', ellipsoid(0.046, 0.16, 0.046), 0.48); limb('anF', 'toeF', ellipsoid(0.04, 0.07, 0.03), 0.38);
  limb('hipO', 'knO', ellipsoid(0.058, 0.165, 0.058), 0.44); limb('knO', 'anO', ellipsoid(0.046, 0.16, 0.046), 0.48); limb('anO', 'toeO', ellipsoid(0.04, 0.07, 0.03), 0.38);
  for (const j of ['shF', 'shO', 'hipF', 'hipO'] as J[]) ball(j, 0.05);
  for (const j of ['elF', 'elO', 'knF', 'knO', 'neck'] as J[]) ball(j, 0.04);
  for (const j of ['wrF', 'wrO', 'anF', 'anO'] as J[]) ball(j, 0.032);

  // a conductor's baton in the raised hand: a gesture whose whole meaning is tone. It is the one warm thing here.
  { const [pa, ra] = along(A.wrF, A.tipF), [pb, rb] = along(B.wrF, B.tipF); s.add(cone(0.011, 0.003, 0.55), { glow: true, density: 9 }).at(pa, ra, K).then(pb, rb); }
  // the beat the baton has drawn in the air: a dotted sweep from where its tip was to where it comes to rest
  bezier(A.tipF, [A.tipF[0] + 0.75, A.tipF[1] - 0.25, 0.2], [B.tipF[0] + 0.7, B.tipF[1] + 0.55, 0.3], B.tipF, 26).forEach((p, i) => { if (i > 0 && i < 26) s.add(sphere(0.007), { tone: 0.2, density: 30 }).at(p); });

  // the stand every such mannequin has: a round foot and a rod up to the hips; and the table
  s.add(tube([[P[0], P[1] - 0.02, -0.11], [P[0], -0.95, -0.11]], 0.011), { tone: 0.1, density: 2.6 }).at([0, 0, 0]);
  s.add(cylinder(0.3, 0.035), { tone: 0.3, shade: 1, density: 0.9 }).at([P[0], -0.97, -0.05]);
  s.add(sheet(3.6, 1.4, (x, z) => 0.005 * Math.sin(x * 5 + z * 3)), { tone: 0.84, rough: 0.008, density: 0.13 }).at([0, -0.99, 0]);
}
