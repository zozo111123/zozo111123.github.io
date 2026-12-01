// The "Logic" of Emotion: Do Reasoning Models and Chain-of-Thought Prompting Improve GAI's
// Non-Verbal Emotion Recognition? (2026)
// A gesture is one unbroken movement: here a long ribbon thrown into loops. A carpenter's folding rule
// tries to follow it step by straight step, each stick laid from one point of the curve to the next.
// It unfolds three more sticks; the ribbon's clay end is still ahead of it, and still curling.
import { type Scene, type V, mesh, box, tube, cylinder } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אם מודל "חושב" והנחיה של שרשרת מחשבה, שפותחו למשימות לוגיות, משפרים את היכולת של בינה מלאכותית לזהות רגש בתנועות גוף, משימה הוליסטית ולא לינארית. באיור: סרט ארוך שמתפתל בלולאות, ומטר נגרים מתקפל שמנסה לעקוב אחריו במקלות ישרים.',
    en: 'The study tested whether a "reasoning" model and chain-of-thought prompting, both developed for logical tasks, improve AI\'s ability to recognise emotion in body movement, a holistic and non-linear task. The picture: a long ribbon thrown into loops, and a carpenter\'s folding rule trying to follow it with straight sticks.',
  };
  const TAU = Math.PI * 2;
  const curve = (t: number): V => [-1.32 + 2.75 * t - 0.6 * Math.sin(TAU * 2 * t - 1.2), -0.05 + 0.5 * Math.cos(TAU * 2 * t - 1.2) * (0.8 + 0.2 * t) + 0.3 * (t - 0.5), 0.42 * Math.sin(TAU * 1.5 * t + 0.6)];
  const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], unit = (v: V): V => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

  // the ribbon: a strip that twists slowly as it runs along the curve
  const strip = (t0: number, t1: number, n: number, origin: V = [0, 0, 0]): V[][] => {
    const edge = (t: number): [V, V] => {
      const c = curve(t), T = unit(sub(curve(t + 0.002), curve(t - 0.002))), n1 = unit(cross(T, [0, 0, 1])), n2 = cross(T, n1), a = 2.2 + 5.5 * t, w = 0.075;
      const d: V = [(Math.cos(a) * n1[0] + Math.sin(a) * n2[0]) * w, (Math.cos(a) * n1[1] + Math.sin(a) * n2[1]) * w, (Math.cos(a) * n1[2] + Math.sin(a) * n2[2]) * w];
      return [sub([c[0] + d[0], c[1] + d[1], c[2] + d[2]], origin), sub([c[0] - d[0], c[1] - d[1], c[2] - d[2]], origin)];
    };
    return Array.from({ length: n }, (_, i) => { const [a, b] = edge(t0 + ((t1 - t0) * i) / n), [p, q] = edge(t0 + ((t1 - t0) * (i + 1)) / n); return [[a, b, p], [b, q, p]]; }).flat();
  };
  s.add(mesh(strip(0, 0.955, 300)), { tone: 0.58, shade: 1.5, density: 1.1 });
  const joint = curve(0.955);
  s.add(mesh(strip(0.955, 1, 14, joint)), { glow: true, density: 5 }).at(joint, [0, 0, 0]).then(joint, [0.3, 0, 0.7]);

  // the folding rule: nine sticks hinged end to end, each a straight chord of the curve
  const LEN = 0.6, pts: V[] = [curve(0.012)];
  for (let t = 0.012; pts.length < 10 && t < 1; t += 0.0005) { const p = curve(t), q = pts[pts.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) >= LEN) pts.push(p); }
  const ticks = tube(Array.from({ length: 21 }, (_, k) => { const x = -LEN / 2 + 0.01 + (k / 20) * (LEN - 0.02), h = k % 5 === 0 ? 0.03 : 0.016; return [[x, -0.029, 0.008], [x, -0.029 + h, 0.008], [x, -0.029, 0.008]] as V[]; }).flat(), 0.002);
  const OPEN_A = 4, OPEN_B = 7;
  for (let i = 0; i < 9; i++) {
    const pose = (open: number): [V, V] => {
      const k = Math.min(i, open - 1), a = pts[k], b = pts[k + 1], d = sub(b, a), fold = i - k; // sticks not yet opened lie folded on the last open one
      return [[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.004 * fold, (a[2] + b[2]) / 2 + 0.2 + 0.017 * fold], [Math.atan2(-d[2], d[0]), 0, Math.asin(d[1] / LEN)]];
    };
    const [pa, ra] = pose(OPEN_A), [pb, rb] = pose(OPEN_B);
    s.add(box(LEN, 0.058, 0.014), { tone: 0.78, shade: 0.9, density: 1.5 }).at(pa, ra).then(pb, rb);
    s.add(tube([[-LEN / 2, -0.029, 0.008], [LEN / 2, -0.029, 0.008], [LEN / 2, 0.029, 0.008], [-LEN / 2, 0.029, 0.008], [-LEN / 2, -0.029, 0.008]], 0.003), { tone: 0.1, density: 1.8 }).at(pa, ra).then(pb, rb);
    s.add(ticks, { tone: 0.12, density: 1.3 }).at(pa, ra).then(pb, rb);
  }
  // brass hinge pins at the joints that are open in both poses
  for (let k = 0; k <= OPEN_A; k++) s.add(cylinder(0.016, 0.03), { tone: 0.08, density: 4 }).at([pts[k][0], pts[k][1], pts[k][2] + 0.2], [0, Math.PI / 2, 0]);
}
