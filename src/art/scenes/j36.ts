// Can large language models be sensitive to culture suicide risk assessment? (2024)
// Careful attention at a shared table. One teapot stands between two cups from two different kitchens,
// a small handled cup on its saucer and a wide bowl without a handle. It turns from one to the other.
import { type Scene, type V, revolve, tube, sphere, torus, sheet, dust, bezier, arc } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אם מודלי שפה מביאים בחשבון הקשר תרבותי כשהם מעריכים סיכון אובדני, באמצעות תיאורי מקרה של אנשים מיוון ומדרום קוריאה. באיור: קומקום אחד בין שני ספלים מבתים שונים, שפונה פעם אל האחד ופעם אל האחר.',
    en: 'The study asked whether language models take cultural context into account when they assess suicide risk, using vignettes of people from Greece and South Korea. The picture: one teapot between two cups from different homes, turning to one and then to the other.',
  };
  const Y0 = -0.6;
  s.add(sheet(3.9, 1.5, (x, z) => 0.012 * Math.sin(x * 4 + z * 3)), { tone: 0.78, rough: 0.01, density: 0.25 }).at([0, Y0 - 0.01, 0]);
  // the pot: round body, lid with a clay knob, spout and handle; it leans toward the cup it attends to
  const P: V = [0, Y0, 0], lean = 0.09;
  // (the round body only leans; spout and handle swap sides, passing through the pot)
  const pot = (shape: ReturnType<typeof sphere>, mat: object, turn = 0) => s.add(shape, mat).at(P, [0.25, 0, lean]).then(P, [0.25 + turn, 0, turn ? lean : -lean]);
  pot(revolve([[0, 0], [0.3, 0], [0.47, 0.14], [0.52, 0.36], [0.44, 0.58], [0.26, 0.7], [0.24, 0.73]]), { tone: 0.26, shade: 1.1, density: 1.6 });
  pot(revolve([[0.27, 0.72], [0.2, 0.8], [0.06, 0.85], [0, 0.85]]), { tone: 0.4, shade: 1, density: 2 });
  pot(revolve([[0, 0.84], [0.05, 0.86], [0.065, 0.91], [0.04, 0.96], [0, 0.97]]), { glow: true, density: 14 });
  pot(tube(bezier([-0.45, 0.2, 0], [-0.75, 0.25, 0], [-0.7, 0.55, 0], [-0.92, 0.68, 0]), 0.05), { tone: 0.26, shade: 1, density: 2.2 }, Math.PI);
  pot(tube(arc(0.24, -1.35, 1.35).map((p): V => [0.42 + p[0], 0.38 + p[1], 0]), 0.03), { tone: 0.15, shade: 1, density: 3 }, Math.PI);
  // left: a small cup with a handle, on a saucer
  const L: V = [-1.15, Y0, 0.3];
  s.add(revolve([[0, 0.03], [0.34, 0.03], [0.4, 0.07]]), { tone: 0.62, shade: 0.9, density: 1.6 }).at(L);
  s.add(revolve([[0.1, 0.05], [0.12, 0.08], [0.2, 0.2], [0.22, 0.38]]), { tone: 0.5, shade: 1.1, density: 2.6 }).at(L);
  s.add(tube(arc(0.09, -1.5, 1.5).map((p): V => [0.21 + p[0], 0.23 + p[1], 0]), 0.018), { tone: 0.3, density: 5 }).at(L, [-0.5, 0, 0]);
  // right: a wide bowl with a foot and no handle, on a small woven mat
  const Rr: V = [1.18, Y0, 0.15];
  s.add(revolve([[0.11, 0], [0.12, 0.05], [0.26, 0.13], [0.37, 0.27], [0.4, 0.36]]), { tone: 0.14, shade: 1.1, density: 2.4 }).at(Rr);
  s.add(torus(0.4, 0.012), { tone: 0.7, density: 5 }).at([Rr[0], Rr[1] + 0.36, Rr[2]]);
  for (const r of [0.3, 0.38, 0.46, 0.54]) s.add(torus(r, 0.012), { tone: 0.5, density: 2.5, rough: 0.004 }).at([Rr[0], Rr[1] + 0.005, Rr[2]]);
  // a little steam over the cup that is being attended to
  s.add(dust(0.07, 0.14, 0.05), { tone: 0.6, density: 1.2 }).at([L[0], Y0 + 0.62, L[2]], [0, 0, 0], 1).then([L[0], Y0 + 0.55, L[2]], [0, 0, 0], 0.4);
  s.add(dust(0.09, 0.14, 0.06), { tone: 0.6, density: 1.2 }).at([Rr[0], Y0 + 0.55, Rr[2]], [0, 0, 0], 0.4).then([Rr[0], Y0 + 0.66, Rr[2]], [0, 0, 0], 1);
}
