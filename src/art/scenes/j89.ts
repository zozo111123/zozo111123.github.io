// Understanding and Regulating Advanced Emotional Capabilities in Artificial Intelligence (AI) Systems (2026)
// Imprinting on a decoy. A wooden pull-along duck on wheels is drawn across the floor by a string that
// leaves the picture; a file of real ducklings follows it faithfully. Someone unseen holds the string.
import { type Scene, type V, extrude, cylinder, torus, tube, ellipsoid, sphere, cone, sheet } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'מערכות בינה מלאכותית מגיעות ליכולות רגשיות וחברתיות ברמה אנושית ואף מעבר לה, וכך הן עלולות לנצל את הנטייה האנושית להיקשר למי שנראה מבין אותנו, ולכן נדרשת אסדרה. באיור: ברווז עץ על גלגלים שנמשך בחוט אל מחוץ לתמונה, ושורת ברווזונים אמיתיים שהולכת אחריו.',
    en: 'AI systems are reaching human-level socio-emotional skills and beyond, and may thereby exploit the human tendency to attach to whoever seems to understand us, which calls for regulation. The picture: a wooden duck on wheels pulled by a string that leaves the frame, and a file of real ducklings following it.',
  };
  const Y0 = -0.72, DX = 0.3, D: V = [0.55, Y0, 0.25], YAW = 0.18;
  const toy = (shape: ReturnType<typeof sphere>, mat: object, off: V = [0, 0, 0], rot: V = [YAW, 0, 0], rotB = rot) => s.add(shape, mat).at([D[0] + off[0], D[1] + off[1], D[2] + off[2]], rot).then([D[0] + off[0] + DX, D[1] + off[1], D[2] + off[2] - DX * 0.2], rotB);
  // the decoy: a flat-sided sawn silhouette, a base board, four wheels
  const duck: [number, number][] = [[-0.5, 0.42], [-0.62, 0.62], [-0.4, 0.52], [-0.2, 0.36], [0.02, 0.4], [0.1, 0.62], [0.06, 0.8], [0.16, 0.95], [0.34, 0.98], [0.46, 0.86], [0.66, 0.8], [0.66, 0.74], [0.46, 0.72], [0.4, 0.56], [0.42, 0.34], [0.3, 0.16], [-0.3, 0.14], [-0.46, 0.26]];
  toy(extrude(duck, 0.2), { tone: 0.22, shade: 1.1, density: 1.7 });
  toy(extrude([[0.46, 0.86], [0.66, 0.8], [0.66, 0.74], [0.46, 0.72]], 0.21), { tone: 0.6, shade: 0.8, density: 3 });
  toy(torus(0.035, 0.012), { tone: 0.85, density: 8 }, [0.27 * Math.cos(YAW) + 0.11 * Math.sin(YAW), 0.87, -0.27 * Math.sin(YAW) + 0.11 * Math.cos(YAW)], [YAW, Math.PI / 2, 0]);
  toy(extrude([[-0.55, 0.06], [0.5, 0.06], [0.5, 0.14], [-0.55, 0.14]], 0.34), { tone: 0.4, shade: 1, density: 1.5 });
  for (const x of [-0.36, 0.32]) for (const z of [-0.2, 0.2]) {
    const o: V = [x * Math.cos(YAW) + z * Math.sin(YAW), 0.11, -x * Math.sin(YAW) + z * Math.cos(YAW)];
    toy(cylinder(0.11, 0.05), { tone: 0.12, shade: 1, density: 3 }, o, [YAW, Math.PI / 2, 0]);
  }
  // the string: from an eyelet on the breast up and out of the frame; it re-aims as the toy rolls on
  const eye: V = [D[0] + 0.5 * Math.cos(YAW), Y0 + 0.2, D[2] - 0.5 * Math.sin(YAW)], hand: V = [2.3, 0.75, 0.5];
  const aim = (from: V): [V, V, number] => { const d: V = [hand[0] - from[0], hand[1] - from[1], hand[2] - from[2]], len = Math.hypot(d[0], d[1], d[2]); return [from, [Math.atan2(-d[2], d[0]), 0, Math.asin(d[1] / len)], len]; };
  s.add(tube([[0, 0, 0], [1, 0, 0]], 0.007), { glow: true, density: 12 }).at(...aim(eye)).then(...aim([eye[0] + DX, eye[1], eye[2] - DX * 0.2]));
  // the real ones: soft, round, slightly different, each a little behind the one in front
  for (let k = 0; k < 5; k++) {
    const sz = 0.2 - k * 0.012, x = -0.42 - k * 0.37, z = 0.38 + 0.05 * Math.sin(k * 2.2), lag = DX * (1 - k * 0.13), bob = k % 2 ? 0.03 : -0.01;
    const part = (shape: ReturnType<typeof sphere>, mat: object, off: V, rot: V = [0, 0, 0]) => s.add(shape, mat).at([x + off[0] * sz, Y0 + off[1] * sz, z + off[2] * sz], rot, sz).then([x + lag + off[0] * sz, Y0 + bob + off[1] * sz, z + off[2] * sz], [rot[0], rot[1], rot[2] + (k % 2 ? 0.12 : -0.1)]);
    part(ellipsoid(1, 0.72, 0.72), { tone: 0.6, shade: 1, density: 2.2, rough: 0.1 }, [0, 0.95, 0], [0, 0, 0.12]);
    part(sphere(0.52), { tone: 0.66, shade: 1, density: 2.6, rough: 0.08 }, [0.85, 1.75, 0]);
    part(cone(0.16, 0.02, 0.36), { tone: 0.15, density: 8 }, [1.48, 1.68, 0], [0, 0, -Math.PI / 2]);
    part(sphere(0.06), { tone: 0.02, density: 30 }, [1.1, 1.92, 0.36]);
    for (const zz of [-0.25, 0.25]) part(tube([[0, 0.4, 0], [0.05, 0, 0], [0.3, 0, 0]], 0.05), { tone: 0.15, density: 7 }, [0, 0, zz]);
  }
  s.add(sheet(3.9, 1.6), { tone: 0.8, rough: 0.012, density: 0.1 }).at([0, Y0 - 0.005, 0.2]);
}
