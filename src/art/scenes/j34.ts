// Breaking Bad News: A Case Study of Social Workers Communicating Bereavement and Distressing News
// in the Aftermath of Hamas Attack in Israel (2024)
// The physics-class pair: two tuning forks of the same pitch on their sounding boxes. Only the far one
// was struck. The near one, which nothing touched, sounds as well, because it is tuned to the same note.
// The person who carries the news lives in the same reality as the family, and rings with it.
import { type Scene, type V, box, rect, tube, sphere, arc, sheet, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'חקר המקרה מתאר את המחיר הרגשי שמשלמים עובדות ועובדים סוציאליים שמוסרים למשפחות בשורות קשות בזמן שהם עצמם חיים באותה מציאות, ואת הצורך שלהם בהכשרה ובליווי. באיור: שני קולנים מכוונים לאותו צליל; רק על הרחוק הקישו, והקרוב מהדהד יחד איתו.',
    en: 'The case study describes the emotional cost to social workers who deliver the hardest news to families while living in the same reality themselves, and their need for training and support. The picture: two tuning forks of the same pitch; only the far one was struck, and the near one rings along with it.',
  };
  const fork = (base: V, yaw: number, k: number, swing: number, open: number, mark: boolean) => {
    const at = (p: V): V => { const q = rotate(p, [yaw, 0, 0]); return [base[0] + q[0] * k, base[1] + q[1] * k, base[2] + q[2] * k]; };
    const hb = 0.24, g = 0.085, Lp = 0.78, y0 = hb + 0.24;
    // the sounding box: pale wood, dark edges, one open end turned toward the other fork
    s.add(box(0.66, hb, 0.32), { tone: 0.62, shade: 1, density: 0.8 }).at(at([0, hb / 2, 0]), [yaw, 0, 0], k);
    s.add(tube([[-0.33, hb, 0.16], [0.33, hb, 0.16], [0.33, 0, 0.16], [-0.33, 0, 0.16], [-0.33, hb, 0.16], [-0.33, hb, -0.16], [0.33, hb, -0.16], [0.33, hb, 0.16]], 0.006), { tone: 0.12, density: 1.3 }).at(at([0, 0, 0]), [yaw, 0, 0], k);
    s.add(rect(0.27, hb - 0.05), { tone: 0.08, shade: 0.3, density: 2 }).at(at([open * 0.332, hb / 2, 0]), [yaw + Math.PI / 2, 0, 0], k);
    // stem and the two prongs; each prong leans a little in (A) and out (B)
    s.add(tube([[0, hb, 0], [0, y0, 0]], 0.03), { tone: 0.16, shade: 1, density: 1.4 }).at(at([0, 0, 0]), [yaw, 0, 0], k);
    for (const side of [-1, 1]) {
      const bend: V[] = Array.from({ length: 9 }, (_, i) => { const a = (i / 8) * (Math.PI / 2); return [side * g * (1 - Math.cos(a)), g * Math.sin(a), 0] as V; });
      const prong = tube([...bend, [side * g, g + Lp, 0]], 0.03);
      s.add(prong, { tone: 0.16, shade: 1.1, density: 1.4 }).at(at([0, y0, 0]), [yaw, 0, side * swing * 0.5], k).then(at([0, y0, 0]), [yaw, 0, -side * swing]);
      if (mark) s.add(tube([[side * g, g + Lp - 0.07, 0], [side * g, g + Lp + 0.004, 0]], 0.034), { glow: true, density: 7 }).at(at([0, y0, 0]), [yaw, 0, side * swing * 0.5], k).then(at([0, y0, 0]), [yaw, 0, -side * swing]);
      // small marks of trembling beside the tip
      for (const d of [0.05, 0.085]) s.add(tube(arc(0.09, -0.5, 0.5, 10), 0.004), { tone: 0.35, density: 1.6 }).at(at([side * (g + d - 0.06), y0 + g + Lp - 0.1, 0]), [yaw, 0, side > 0 ? 0 : Math.PI], k * 0.9).then(at([side * (g + d + 0.02), y0 + g + Lp - 0.1, 0]), undefined, k * 1.15);
    }
    return at([0, y0 + g + Lp * 0.55, 0]);
  };
  // the struck fork: farther, half out of the frame; the answering fork: near and large
  const src = fork([-1.3, -0.8, -0.8], 0.5, 0.95, 0.07, 1, false);
  fork([0.42, -0.8, 0.35], -0.2, 1.22, 0.05, -1, true);

  // the sound between them: rings widening from the struck fork
  for (let i = 0; i < 6; i++) s.add(tube(arc(0.3 + 0.24 * i, -0.42, 0.42, 40), 0.004), { tone: 0.5, density: 0.7 }).at(src, [-0.25, 0, 0]).then(src, undefined, 1.16);

  // the small felt hammer that struck it, lying where it was put down
  s.add(tube([[0, 0, 0], [0.42, 0, 0]], 0.012), { tone: 0.2, density: 2 }).at([-0.62, -0.74, 0.5], [0.5, 0, 0.02]);
  s.add(sphere(0.05), { tone: 0.45, shade: 1, density: 2 }).at([-0.26, -0.7, 0.3]);
  s.add(sheet(4.2, 2.3), { tone: 0.72, density: 0.07, rough: 0.006 }).at([0, -0.81, -0.35]);
}
