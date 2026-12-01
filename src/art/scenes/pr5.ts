// Simulating Psychotherapeutic Sessions with Generative Artificial Intelligence: A Proof-of-Concept Study of
// In Silico Psychotherapy Research (2026)
// In vivo, in vitro, in silico: a therapy session grown in a laboratory flask. Two tiny armchairs face each
// other at the bottom, and a dropper adds exactly one ingredient. In pose B the clay drop falls in.
import { type Scene, type V, box, cone, cylinder, ellipsoid, revolve, sphere, torus } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר מציע לחקור פסיכותרפיה בסימולציה: מפגשים שלמים בין מודל שמגלם מטפל למודל שמגלם מטופל, שבהם משנים בכל פעם גורם אחד ובודקים את השפעתו. באיור: שתי כורסאות קטנות בתוך בקבוק מעבדה, וטפטפת שמוסיפה אליו טיפה אחת.',
    en: 'The study proposes researching psychotherapy in simulation: whole sessions between a model playing the therapist and a model playing the patient, where one factor is changed at a time and its effect is measured. The picture: two small armchairs inside a laboratory flask, and a dropper adding a single drop.',
  };
  const F: V = [-0.15, -0.9, 0]; // the middle of the flask's base
  const up = (x: number, y: number, z = 0): V => [F[0] + x, F[1] + y, F[2] + z];
  // the flask: wide base, sloping shoulders, straight neck, rolled lip
  s.add(revolve([[0, 0], [0.66, 0], [0.72, 0.05], [0.7, 0.14], [0.19, 1.05], [0.19, 1.26], [0.24, 1.3], [0.23, 1.33]]), { tone: 0.72, shade: 1.1, density: 0.9 }).at(F);
  for (const [r, y] of [[0.71, 0.1], [0.19, 1.05], [0.235, 1.31]]) s.add(torus(r, 0.006), { tone: 0.2, density: 5 }).at(up(0, y));
  for (const y of [0.42, 0.56, 0.7]) s.add(torus(0.705 - (y - 0.14) * 0.56, 0.003), { tone: 0.35, density: 4 }).at(up(0, y)); // measuring lines

  // two armchairs facing each other on the bottom of the flask
  const chair = (x: number, dir: number) => {
    const c = { tone: 0.16, shade: 1.1, density: 4 };
    s.add(box(0.2, 0.07, 0.2), c).at(up(x, 0.15));
    s.add(box(0.06, 0.26, 0.2), c).at(up(x - dir * 0.1, 0.27), [0, 0, dir * 0.12]);
    for (const z of [-0.11, 0.11]) s.add(box(0.2, 0.12, 0.035), c).at(up(x, 0.2, z));
    for (const dx of [-0.08, 0.08]) for (const z of [-0.08, 0.08]) s.add(cylinder(0.012, 0.12), c).at(up(x + dx, 0.06, z));
  };
  chair(-0.24, 1); chair(0.24, -1);

  // the dropper, coming in from above, and its one drop
  const tip: V = up(0.02, 1.56), lean: V = [0, 0, -0.6], along = (d: number): V => [tip[0] + Math.sin(0.6) * d, tip[1] + Math.cos(0.6) * d, tip[2]];
  s.add(cone(0.012, 0.04, 0.16), { tone: 0.6, shade: 1, density: 5 }).at(along(0.08), lean);
  s.add(cylinder(0.04, 0.6, false), { tone: 0.7, shade: 1, density: 2.5 }).at(along(0.46), lean);
  s.add(torus(0.055, 0.012), { tone: 0.15, density: 5 }).at(along(0.77), lean);
  s.add(ellipsoid(0.075, 0.16, 0.075), { tone: 0.14, shade: 1.2, density: 3 }).at(along(0.93), lean);
  s.add(sphere(0.036), { glow: true, density: 10 }).at([tip[0], tip[1] - 0.06, tip[2]]).then(up(0.01, 0.62));
  s.add(cylinder(0.004, 3.2), { tone: 0.5, density: 5 }).at([0, F[1] - 0.004, 0], [0, 0, Math.PI / 2]);
}
