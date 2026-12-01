// Reading emotions in dynamic social scenes: social-cognitive recognition by video-capable multimodal
// generative artificial intelligence (AI) (2026)
// A dance-step chart on a wooden floor: no faces, no bodies, only where two people put their feet, step
// after step. The feeling of the scene is in how the two tracks move towards each other, and the reader
// who gets it right is the one who follows the steps between people rather than a single still pose.
import { type Scene, type Shape, type V, extrude, ellipsoid, tube, bezier, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'המחקר בדק אם מודל שפה שצופה בסרטונים מזהה רגשות ומצבים נפשיים בסצנות חברתיות נעות, בהשוואה לנורמות של מדרגים אנושיים, ומצא התאמה קרובה אליהן, בעיקר בסצנות עם כמה אנשים. באיור: תרשים צעדי ריקוד על רצפת עץ, שבו שני מסלולי צעדים מתקרבים זה לזה, והרגש נקרא מהתנועה שביניהם.',
    en: 'The study tested whether a video-capable language model recognises emotions and mental states in moving social scenes, against norms from human raters, and found close agreement with them, mainly in scenes with several people. The picture: a dance-step chart on a wooden floor, where two tracks of steps draw towards each other and the feeling is read from the movement between them.',
  };

  // the floor is drawn flat in its own (x, y) plane and then laid back, away from the viewer
  const YAW = 0.2, PITCH = -0.72, C: V = [0.02, -0.06, 0];
  const lay = (x: number, y: number): V => { const q = rotate([x, y, 0], [YAW, PITCH, 0]); return [C[0] + q[0], C[1] + q[1], C[2] + q[2]]; };
  const scaleXY = (sh: Shape, k: number): Shape => ({ area: sh.area * k * k, twoSided: true, sample(g) { const q = sh.sample(g); return { p: [q.p[0] * k, q.p[1] * k, q.p[2]], n: q.n }; } });

  // floorboards with staggered butt joints
  for (let i = -11; i <= 11; i++) {
    const x = i * 0.21;
    s.add(tube([[x, -1.5, 0], [x, 1.5, 0]], 0.002), { tone: 0.3, density: 0.2 }).at(C, [YAW, PITCH, 0]);
    for (let k = 0; k < 3; k++) { const y = -1.4 + s.rand() * 2.8; s.add(tube([[x, y, 0], [x + 0.21, y, 0]], 0.002), { tone: 0.3, density: 0.2 }).at(C, [YAW, PITCH, 0]); }
  }

  // two kinds of shoe print (toe towards +y): a broad sole with a block heel, a slim sole with a small round heel
  const K = 1.3;
  const outline = (poly: [number, number][]): Shape => tube([...poly, poly[0]].map((p) => [p[0], p[1], 0] as V), 0.0035);
  const broad = (m: number): Shape[] => [
    extrude([[-0.036 * m, -0.02], [-0.044 * m, 0.05], [-0.03 * m, 0.105], [0.004 * m, 0.126], [0.03 * m, 0.1], [0.036 * m, 0.05], [0.03 * m, -0.02], [0, -0.03]], 0.003),
    extrude([[-0.03 * m, -0.105], [-0.031 * m, -0.052], [0.028 * m, -0.052], [0.028 * m, -0.1], [0, -0.113]], 0.003),
  ];
  const slim = (m: number): Shape[] => [
    outline([[-0.024 * m, -0.012], [-0.033 * m, 0.05], [-0.022 * m, 0.1], [0.004 * m, 0.134], [0.02 * m, 0.1], [0.027 * m, 0.05], [0.02 * m, -0.012]]),
    ellipsoid(0.013, 0.013, 0.0015),
  ];
  const heelAt = (sh: Shape): Shape => ({ area: sh.area, sample(g) { const q = sh.sample(g); return { p: [q.p[0], q.p[1] - 0.06, q.p[2]], n: q.n }; } });

  // a dancer: a curved track of six steps. Steps 0 and 1 are fading history, 2 and 3 are where the feet stand
  // in pose A, 4 and 5 where they stand in pose B (each foot goes two steps on).
  const dancer = (pts: [V, V, V, V], kind: 'broad' | 'slim', tone: number) => {
    const line = bezier(...pts, 120);
    const step = (k: number): [number, number, number] => {
      const i = Math.round((k / 5) * 116) + 2, p = line[i], d: V = [line[i + 2][0] - line[i - 2][0], line[i + 2][1] - line[i - 2][1], 0], l = Math.hypot(d[0], d[1]), side = k % 2 ? 1 : -1;
      return [p[0] + (d[1] / l) * 0.1 * side, p[1] - (d[0] / l) * 0.1 * side, Math.atan2(-d[0], d[1])];
    };
    const print = (k: number): Shape[] => { const m = k % 2 ? 1 : -1, parts = kind === 'broad' ? broad(m) : slim(m); if (kind === 'slim') parts[1] = heelAt(parts[1]); return parts.map((p) => scaleXY(p, K)); };
    for (let k = 0; k <= 3; k++) {
      const [x, y, h] = step(k), [x2, y2, h2] = step(k + 2), moving = k >= 2;
      for (const sh of print(k)) {
        const part = s.add(sh, { tone, shade: 0.2, density: moving ? 16 : 3 + k * 4 }).at(lay(x, y), [YAW, PITCH, h]);
        if (moving) part.then(lay(x2, y2), [YAW, PITCH, h2]);
      }
    }
    // chalk dots along the part of the track still to be danced
    for (let i = 76; i <= 120; i += 4) s.add(ellipsoid(0.008, 0.008, 0.001), { tone, density: 14 }).at(lay(line[i][0], line[i][1]), [YAW, PITCH, 0]);
  };
  dancer([[-1.5, -0.75, 0], [-0.9, -0.9, 0], [-0.8, -0.1, 0], [-0.3, -0.03, 0]], 'broad', 0.08);
  dancer([[1.4, 0.1, 0], [1.05, 0.6, 0], [0.8, 0.06, 0], [0.3, 0.03, 0]], 'slim', 0.08);

  // the point of the picture: the place between the two, where the scene is read
  s.add(ellipsoid(0.055, 0.055, 0.003), { glow: true, density: 30 }).at(lay(0, 0), [YAW, PITCH, 0]);
}
