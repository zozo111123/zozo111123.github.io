// The SHEMESH Program for Teacher Training (2024). Shemesh is the Hebrew word for sun.
// A classroom orrery, the brass model a teacher turns to show how the worlds go round the sun.
// The small clay sun stands still at the centre; every arm and every world keeps its own pace around it.
import { type Scene, type V, sphere, torus, tube, cylinder, revolve, ring, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'המאמר מציג את תוכנית שמ"ש להכשרת מורים. באיור: דגם כיתתי של מערכת השמש, מהסוג שמורים מסובבים כדי להסביר, ובמרכזו שמש קטנה שכל העולמות נעים סביבה, כל אחד בקצב שלו.',
    en: 'The paper presents the SHEMESH programme for teacher training; shemesh is Hebrew for sun. The picture: a classroom model of the solar system, the kind a teacher turns to explain, with a small sun at its centre and every world moving around it at its own pace.',
  };
  const C: V = [0.1, 0.2, 0], TILT = 0.46, c = Math.cos(TILT), sn = Math.sin(TILT);
  const G = (yaw: number): V => [Math.atan2(Math.sin(yaw), c * Math.cos(yaw)), Math.asin(sn * Math.cos(yaw)), Math.atan2(sn * Math.sin(yaw), c)]; // turned about the column, then tipped toward us
  const W = (p: V, turn = 0): V => { const q = rotate(rotate(p, [turn, 0, 0]), [0, TILT, 0]); return [C[0] + q[0], C[1] + q[1], C[2] + q[2]]; };

  // the stand: a turned foot, a column, and the sun on top
  s.add(revolve([[0, -0.78], [0.34, -0.78], [0.36, -0.74], [0.3, -0.7], [0.12, -0.66], [0.06, -0.6], [0.05, -0.5]]), { tone: 0.16, shade: 1.1, density: 1.4 }).at(W([0, 0, 0]), G(0));
  s.add(cylinder(0.022, 0.62), { tone: 0.1, density: 3 }).at(W([0, -0.25, 0]), G(0));
  s.add(sphere(0.105), { glow: true, density: 5 }).at(W([0, 0.1, 0]));

  // the worlds: orbit radius, size, tone, where each starts
  const worlds: [number, number, number, number][] = [
    [0.3, 0.038, 0.3, 0.5], [0.48, 0.055, 0.18, 2.5], [0.69, 0.062, 0.35, 4.3],
    [0.93, 0.05, 0.12, 5.6], [1.23, 0.12, 0.3, 1.25], [1.6, 0.1, 0.22, 3.35],
  ];
  worlds.forEach(([r, size, tone, start], i) => {
    const h = -0.07 - 0.045 * i, turn = 1.15 / Math.pow(i + 1, 0.85); // inner worlds go round faster
    s.add(torus(r, 0.003), { tone: 0.42, density: 0.9 }).at(W([0, 0.1, 0]), G(0)); // the orbit, drawn in the air
    const part = (shape: Parameters<Scene['add']>[0], mat: Parameters<Scene['add']>[1], p: V) => s.add(shape, mat).at(W(p, start), G(start)).then(W(p, start + turn), G(start + turn));
    part(tube([[0, h, 0], [r, h, 0], [r, 0.1 - size, 0]], 0.007), { tone: 0.08, density: 1.5 }, [0, 0, 0]);
    part(cylinder(0.034, 0.03), { tone: 0.14, density: 3 }, [0, h, 0]);
    part(sphere(size), { tone, shade: 1.15, density: 2.6 }, [r, 0.1, 0]);
    if (i === 2) { // a moon on its own small arm
      part(tube([[r, 0.1 - size, 0], [r, 0.03, 0], [r + 0.11, 0.03, 0.04], [r + 0.11, 0.085, 0.04]], 0.004), { tone: 0.08, density: 2.2 }, [0, 0, 0]);
      part(sphere(0.018), { tone: 0.5, density: 5 }, [r + 0.11, 0.1, 0.04]);
    }
    if (i === 4) for (const y of [-0.035, 0.03]) part(torus(Math.sqrt(size * size - y * y) * 1.01, 0.004), { tone: 0.06, density: 3 }, [r, 0.1 + y, 0]); // two bands
    if (i === 5) part(ring(size * 1.35, size * 2.05), { tone: 0.45, shade: 0.5, density: 2.2 }, [r, 0.1, 0]); // a ringed world
  });
}
