// Large language models outperform general practitioners in identifying complex cases of childhood anxiety (2024)
// "Butterflies in the stomach": in children, anxiety often arrives at the clinic dressed as a tummy ache.
// A small striped T-shirt, nobody in it, and a swarm of butterflies exactly where the stomach is.
// One of them finds the collar and comes out, where it can finally be seen for what it is.
import { type Scene, type Shape, type V, TAU, extrude, mesh, tube, path } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר השווה מודלי שפה לרופאי משפחה בזיהוי חרדה אצל ילדים במקרים מורכבים, שבהם היא מסתתרת לעיתים מאחורי תלונות גופניות, ומצא שהמודלים זיהו אותה בשיעורים גבוהים יותר. באיור: חולצת ילדים שפרפרים מתרוצצים בבטן שלה, ואחד מהם יוצא החוצה ונראה.',
    en: 'The study compared language models with general practitioners at identifying childhood anxiety in complex cases, where it often hides behind physical complaints, and the models identified it at higher rates. The picture: a child\'s T-shirt with butterflies fluttering in its stomach, and one of them coming out into view.',
  };

  // the shirt: a boxy child's tee with some thickness, as if someone small and invisible were wearing it
  const D = 0.09, C: V = [-0.2, -0.1, 0], R: V = [0.38, 0, 0.05], K = 1.24;
  const shirt = (sh: Shape, mat: Parameters<Scene['add']>[1]) => s.add(sh, mat).at(C, R, K);
  shirt(extrude([[-0.37, -0.62], [0.37, -0.62], [0.38, 0.2], [0.66, 0.07], [0.76, 0.3], [0.41, 0.58], [0.16, 0.645], [0.08, 0.575], [0, 0.555], [-0.08, 0.575], [-0.16, 0.645], [-0.41, 0.58], [-0.76, 0.3], [-0.66, 0.07], [-0.38, 0.2]], D * 2), { tone: 0.8, shade: 0.7, rough: 0.005, density: 0.5 });
  const band = (y: number, x: number) => tube([[-x, y, D], [x, y, D], [x, y, -D], [-x, y, -D], [-x, y, D]], 0.013);
  for (let i = 0; i < 6; i++) shirt(band(-0.5 + i * 0.125, 0.372), { tone: 0.42, rough: 0.003, density: 0.9 }); // stripes that go all the way round
  shirt(band(-0.62, 0.37), { tone: 0.12, density: 2 });                                                          // the hem
  shirt(tube(path((t) => [0.16 * Math.cos(t * TAU), 0.61 + 0.035 * Math.cos(t * TAU) ** 2 - 0.055 * Math.max(0, Math.sin(t * TAU)), D * Math.sin(t * TAU)] as V, 40), 0.011), { tone: 0.1, density: 4 }); // the collar
  for (const side of [-1, 1]) shirt(tube([[side * 0.66, 0.07, D], [side * 0.76, 0.3, D], [side * 0.76, 0.3, -D], [side * 0.66, 0.07, -D], [side * 0.66, 0.07, D]], 0.009), { tone: 0.12, density: 3 });

  // a butterfly: two wings hinged on the body line (its own z axis). The wing below lies flat and reaches towards +x.
  const fan = (o: [number, number][]): V[][] => o.slice(1, -1).map((p, i) => [[o[0][0], 0, o[0][1]], [p[0], 0, p[1]], [o[i + 2][0], 0, o[i + 2][1]]]);
  const wing = mesh([...fan([[0, 0.02], [0.05, 0.088], [0.1, 0.085], [0.108, 0.04], [0.072, 0], [0, -0.01]]), ...fan([[0, -0.01], [0.07, -0.008], [0.088, -0.045], [0.062, -0.082], [0.026, -0.076], [0, -0.045]])]);
  const body = tube([[0, 0, 0.04], [0, 0, -0.045]], 0.005);
  const butterfly = (a: V, b: V, yaw: number, pitch: number, openA: number, openB: number, size: number, mat: Parameters<Scene['add']>[1]) => {
    s.add(wing, mat).at(a, [yaw, pitch, openA], size).then(b, [yaw + 0.25, pitch, openB]);
    s.add(wing, mat).at(a, [yaw, pitch, Math.PI - openA], size).then(b, [yaw + 0.25, pitch, Math.PI - openB]);
    s.add(body, { tone: 0.05, density: (mat?.density ?? 1) * 1.5 }).at(a, [yaw, pitch, 0], size).then(b, [yaw + 0.25, pitch, 0]);
  };
  // the swarm, held where the stomach is; every one of them beats its wings and shifts a little
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * TAU + s.rand(), q = (0.07 + 0.2 * Math.sqrt(s.rand())) * K, p: V = [C[0] + q * Math.cos(a) * 0.95, C[1] - 0.2 * K + q * Math.sin(a) * 1.2, (s.rand() - 0.5) * 0.1];
    const open = 0.1 + s.rand() * 0.3, shut = 0.6 + s.rand() * 0.25, flip = i % 2 === 0;
    butterfly(p, [p[0] + (s.rand() - 0.5) * 0.1, p[1] + (s.rand() - 0.5) * 0.1, p[2]], (s.rand() - 0.5) * 1.3, -1.05 - (s.rand() - 0.5) * 0.5, flip ? open : shut, flip ? shut : open, 1.05 + s.rand() * 0.55, { tone: 0.12 + s.rand() * 0.22, shade: 0.9, density: 5 });
  }
  // the one that is noticed: from the middle of the swarm, up through the collar, out into the open
  butterfly([C[0] + 0.03, C[1] - 0.05, 0.02], [C[0] + 0.62, C[1] + 0.93, 0.25], 0.3, -1.0, 0.7, 0.22, 1.7, { glow: true, density: 9 });
}
