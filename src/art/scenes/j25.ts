// An Ethical Perspective on the Democratization of Mental Health With Generative AI (2024)
// The velvet rope that kept expert knowledge for the few has been unhooked. It swings open and the
// carpet runs on past the two posts; the open hook is the point where care is now needed.
import { type Scene, type V, cylinder, cone, sphere, torus, sheet } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר בוחן מבחינה אתית את הדמוקרטיזציה של ידע וטיפול בבריאות הנפש באמצעות בינה מלאכותית יוצרת: נגישות רחבה והשטחת היררכיות, לצד סיכונים שדורשים זהירות. באיור: חבל קטיפה שהוסר מהעמוד שלו, והשטיח שממשיך הלאה בין שני העמודים.',
    en: 'The paper weighs the ethics of democratizing mental health knowledge and care through generative AI: wide access and flatter hierarchies, alongside risks that call for caution. The picture: a velvet rope unhooked from its post, and the carpet running on between the two posts.',
  };
  const floor = -0.82, A: V = [-0.95, 0.42, 0.25], B: V = [0.75, 0.42, -0.15];
  // two brass posts: a wide foot, a slim shaft, a collar with a ring, a ball on top
  for (const p of [A, B]) {
    s.add(cone(0.24, 0.07, 0.1), { tone: 0.2, shade: 1, density: 2 }).at([p[0], floor + 0.05, p[2]]);
    s.add(cylinder(0.035, 1.2, false), { tone: 0.3, shade: 1.2, density: 3 }).at([p[0], floor + 0.68, p[2]]);
    s.add(torus(0.05, 0.014), { tone: 0.1, density: 5 }).at([p[0], p[1], p[2]]);
    s.add(sphere(0.085), { tone: 0.25, shade: 1.2, density: 3 }).at([p[0], p[1] + 0.2, p[2]]);
  }
  // the rope, strung as a line of soft beads. Pose A: it still hangs between the posts.
  // Pose B: unhooked from the right post, it hangs from the left one and its end rests on the floor.
  const n = 46;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const a: V = [A[0] + (B[0] - A[0]) * t, A[1] - 0.34 * 4 * t * (1 - t), A[2] + (B[2] - A[2]) * t];
    const drop = Math.min(t * 1.95, A[1] - floor - 0.04), run = Math.max(0, t * 1.95 - drop);
    const b: V = [A[0] + 0.06 + 0.42 * Math.sin(run * 1.6), A[1] - drop, A[2] + 0.12 + 0.3 * (1 - Math.cos(run * 1.6))];
    const end = i === n - 1;
    s.add(sphere(end ? 0.05 : 0.036), end ? { glow: true, density: 9 } : { tone: 0.14 + 0.08 * (i % 2), shade: 1, density: 2.6 }).at(a).then(b);
  }
  // the carpet runs from the viewer straight through the gap and on into the distance
  s.add(sheet(0.95, 4.2, (x, z) => 0.006 * Math.sin(z * 30)), { tone: 0.55, shade: 0.6, density: 0.8, rough: 0.006 }).at([-0.05, floor, -0.3], [0.25, 0.12, 0]);
  for (const sx of [-1, 1]) s.add(sheet(0.04, 4.2), { tone: 0.15, density: 5 }).at([-0.05 + sx * 0.46, floor + 0.004, -0.3 - sx * 0.12], [0.25, 0.12, 0]);
}
