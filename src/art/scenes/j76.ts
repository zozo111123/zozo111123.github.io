// Training mental health professionals in single-session IPT with a multi-agent AI simulator:
// A pre-post proof-of-concept study (2026)
// One large folded-paper crane, and behind it a field of hundreds of small identical cranes running to
// the horizon: one careful fold practised a thousand times. Two small clay cranes in the field are the
// single session itself, the thing all the practice is for.
import { type Scene, type V, mesh, tube } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בנה סימולטור של כמה סוכני בינה מלאכותית שמאפשר לאנשי מקצוע לתרגל טיפול בין-אישי של מפגש יחיד, כדי שאימון מיומנויות לא יהיה תלוי רק בהדרכה אנושית נדירה. באיור: עגור נייר אחד גדול, ומאחוריו שדה של מאות עגורים קטנים וזהים, קיפול אחד שתורגל שוב ושוב.',
    en: 'The study built a multi-agent AI simulator in which professionals practise single-session interpersonal therapy, so that skills training need not depend only on scarce human supervision. The picture: one large paper crane, and behind it a field of hundreds of small identical cranes, a single fold practised again and again.',
  };

  // the folded crane, facing +x: body, neck with a folded beak, tail, and two wings (z = side, +1 or -1)
  const body = (): V[][] => {
    const P: V = [0, 0.18, 0], F: V = [0.3, -0.1, 0], B: V = [-0.3, -0.1, 0], K: V = [0, -0.24, 0], NT: V = [0.66, 0.66, 0], TT: V = [-0.74, 0.74, 0], beak: V = [0.93, 0.43, 0];
    const t: V[][] = [];
    for (const z of [1, -1]) {
      const S: V = [0, -0.02, 0.2 * z];
      t.push([P, F, S], [P, S, B], [F, K, S], [K, B, S]);
      t.push([[0.24, -0.12, 0.05 * z], [0.1, 0.1, 0], NT], [[-0.24, -0.12, 0.05 * z], [-0.1, 0.1, 0], TT]);
      t.push([NT, [0.6, 0.56, 0.035 * z], beak]);
    }
    return t;
  };
  const wing = (z: number): V[][] => {
    const rf: V = [0.3, 0, 0.04 * z], rb: V = [-0.3, 0, 0.04 * z], rm: V = [0, 0.17, 0.02 * z], tip: V = [-0.02, 0.55, 0.95 * z];
    return [[rf, rm, tip], [rm, rb, tip]];
  };
  const whole = mesh([...body(), ...wing(1), ...wing(-1)]);

  // the large crane, low and near, tipped a little toward us; its wings dip, as in a slow beat
  const at: V = [-0.66, -0.47, 0.05], yaw = 0.5, tilt = 0.1, big = 1.2;
  const creases = (tris: V[][]) => tris.map(([p, q, r]) => tube([p, q, r, p], 0.0035)); // every fold drawn as a fine line
  s.add(mesh(body()), { tone: 0.8, shade: 0.95, density: 1.7 }).at(at, [yaw, tilt, 0], big);
  for (const line of creases(body())) s.add(line, { tone: 0.3, density: 0.55 }).at(at, [yaw, tilt, 0], big);
  for (const z of [1, -1]) {
    s.add(mesh(wing(z)), { tone: 0.86, shade: 0.95, density: 1.7 }).at(at, [yaw, tilt, 0], big).then(at, [yaw, tilt + 0.14 * z, 0], big);
    for (const line of creases(wing(z))) s.add(line, { tone: 0.3, density: 0.55 }).at(at, [yaw, tilt, 0], big).then(at, [yaw, tilt + 0.14 * z, 0], big);
  }

  // the field: rows of small cranes, all turned the same way, shrinking toward a horizon
  const horizon = 0.36, vanish = 0.6, near = -0.84;
  for (let j = 0; j < 15; j++) {
    const d = Math.pow(1.17, j), y = horizon - (horizon - near) / d, z = 0.5 - 1.9 * (1 - 1 / d), size = 0.09 / d;
    for (let gx = -40 + (j % 2) * 0.16; gx < 40; gx += 0.32) {
      const x = vanish + (gx - vanish) / d + ((s.rand() - 0.5) * 0.02) / d;
      if (Math.abs(x - 0.1) > 1.93 * (4.2 - z) / 4.2) continue;
      if (((x + 0.66) / 1.04) ** 2 + ((y + 0.34) / 0.47) ** 2 < 1 || (x < -0.1 && y < -0.4)) continue; // room for the large crane
      const pair = j === 4 && Math.abs(gx - 1.36) < 0.3, lift = pair ? 0.13 : (0.012 + 0.02 * s.rand()) / d;
      const mat = pair ? { glow: true, density: 12 } : { tone: s.rand() < 0.5 ? 0.42 : 0.7, shade: 1, density: 2.6 };
      s.add(whole, mat).at([x, y, z], [yaw, tilt, 0], pair ? size * 1.3 : size).then([x, y + lift, z], [yaw, pair ? tilt - 0.15 : tilt, 0]);
    }
  }
}
