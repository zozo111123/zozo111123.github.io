// Beyond Personhood: Ethical Paradigms in the Generative Artificial Intelligence Era (2024)
// A child's shape-sorter box whose lid has a single opening, cut in the outline of a person. The wooden
// figures that fit it lie around. A small faceted body arrives, turns over the opening, and cannot go in:
// the question is no longer how to push it through, but whether one cut-out is enough.
import { type Scene, type Shape, type V, extrude, mesh, tube, rotate, sheet } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'הביואתיקה נשענת זמן רב על המושג "אישיוּת" כדי לקבוע מי ראוי להתחשבות מוסרית ומשפטית, והמאמר שואל מה קורה למושג הזה בעידן הבינה המלאכותית היוצרת. באיור: קופסת התאמת צורות שיש בה פתח אחד בלבד, בצורת אדם, וגוף חדש שאינו עובר בו.',
    en: 'Bioethics has long relied on the concept of personhood to decide who merits moral and legal consideration, and the paper asks what becomes of that concept in the era of generative AI. The picture: a shape-sorter box with a single opening, in the outline of a person, and a new body that does not pass through it.',
  };
  // the outline of a person (gingerbread-simple): right half from the top of the head down, then mirrored
  const right: [number, number][] = [...Array.from({ length: 9 }, (_, i) => { const a = Math.PI / 2 - (i / 8) * 2.25; return [0.17 * Math.cos(a), 0.8 + 0.17 * Math.sin(a)] as [number, number]; }), [0.13, 0.6], [0.4, 0.57], [0.47, 0.5], [0.45, 0.41], [0.38, 0.38], [0.18, 0.42], [0.17, 0.12], [0.27, -0.3], [0.24, -0.38], [0.1, -0.38], [0.04, -0.34], [0.0, -0.02]];
  const person: [number, number][] = [...right, ...right.slice(1, -1).reverse().map(([x, y]) => [-x, y] as [number, number])].map(([x, y]) => [x * 0.62, (y - 0.3) * 0.62]);
  const flat = (sh: Shape): Shape => ({ area: sh.area, twoSided: sh.twoSided, sample(g) { const q = sh.sample(g); return { p: [q.p[0], q.p[2], -q.p[1]], n: [q.n[0], q.n[2], -q.n[1]] }; } }); // lay a standing outline down

  const C: V = [0.1, -0.36, 0], YAW = 0.5, TILT = 0.46, c = Math.cos(TILT), sn = Math.sin(TILT);
  const G = (yaw: number): V => [Math.atan2(Math.sin(yaw), c * Math.cos(yaw)), Math.asin(sn * Math.cos(yaw)), Math.atan2(sn * Math.sin(yaw), c)]; // turned on the floor, then tipped toward us
  const P = (p: V): V => { const q = rotate(rotate(p, [YAW, 0, 0]), [0, TILT, 0]); return [C[0] + q[0], C[1] + q[1], C[2] + q[2]]; };

  // the box: the two wooden walls that face us, and a lid with the person-shaped opening (outer edge joined to the cut by a slit)
  const w = 0.72, d = 0.56, h = 0.62, corner: V[] = [[-w, 0, -d], [-w, 0, d], [w, 0, d]];
  s.add(mesh([0, 1].flatMap((i) => { const p = corner[i], q = corner[i + 1]; return [[p, q, [q[0], h, q[2]]], [p, [q[0], h, q[2]], [p[0], h, p[2]]]]; })), { tone: 0.42, shade: 1.2, density: 0.9 }).at(P([0, 0, 0]), G(YAW));
  s.add(tube([[-w, h, -d], [w, h, -d], [w, h, d], [-w, h, d], [-w, h, -d], [-w, 0, -d], [-w, 0, d], [-w, h, d], [-w, 0, d], [w, 0, d], [w, h, d]], 0.007), { tone: 0.1, density: 1.4 }).at(P([0, 0, 0]), G(YAW));
  const lid: [number, number][] = [[-w, -d], [w, -d], [w, d], [0, d], ...person.slice().reverse(), person[person.length - 1], [0, d], [-w, d]];
  s.add(flat(extrude(lid, 0.05)), { tone: 0.72, shade: 0.9, density: 0.75 }).at(P([0, h, 0]), G(YAW));
  s.add(flat(extrude(person, 0.01)), { tone: 0.03, shade: 0.2, density: 2.6 }).at(P([0, h - 0.06, 0]), G(YAW)); // the dark inside, seen through the cut

  // the pieces that fit: three wooden figures, two lying on the floor, one leaning on the box
  s.add(flat(extrude(person, 0.1)), { tone: 0.36, shade: 1.1, density: 1.3 }).at(P([-1.18, 0.05, -0.5]), G(YAW + 2.3), 0.95);
  s.add(flat(extrude(person, 0.1)), { tone: 0.42, shade: 1.1, density: 1.3 }).at(P([1.3, 0.05, 0.35]), G(YAW - 0.5), 0.95);
  s.add(flat(extrude(person, 0.1)), { tone: 0.5, shade: 1.1, density: 1.3 }).at(P([0.35, 0.05, 1.2]), G(YAW + 0.9), 0.95);

  // the new body: a faceted double pyramid, hovering over the opening (A), then set down across it (B)
  const gem: V[] = [[0.2, 0, 0], [0.062, 0, 0.19], [-0.162, 0, 0.118], [-0.162, 0, -0.118], [0.062, 0, -0.19]];
  const facets = gem.flatMap((p, i) => [[p, gem[(i + 1) % 5], [0, 0.26, 0] as V], [p, gem[(i + 1) % 5], [0, -0.26, 0] as V]]);
  s.add(mesh(facets), { glow: true, density: 3.2 }).at(P([0.02, h + 0.52, 0.03]), [0.3, 0.2, 0.25], 0.88).then(P([0.0, h + 0.18, 0.06]), [1.5, 0.5, 1.2], 0.88);

  s.add(sheet(4, 2.6), { tone: 0.75, density: 0.05, rough: 0.006 }).at(P([0, -0.005, 0.2]), G(YAW));
}
