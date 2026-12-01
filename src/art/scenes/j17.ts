// Suicide Risk Assessments Through the Eyes of ChatGPT-3.5 Versus ChatGPT-4: Vignette Study (2023)
// Listening. Two ear trumpets on their stands face the same quiet signal. The small, older horn hardly
// catches it: the feather at its ear-piece stays still. The newer, wider horn hears: its feather lifts.
import { type Scene, type V, revolve, tube, disc, sphere, ellipsoid, torus } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק איך שתי גרסאות של ChatGPT מעריכות סיכון בתיאור מקרה, בהשוואה לאנשי מקצוע, ומצא שהגרסה הישנה נטתה להעריך את הסיכון בחסר ואילו החדשה התקרבה להערכת המומחים. באיור: שתי חצוצרות שמע מול אותו אות שקט, הקטנה כמעט לא קולטת אותו והגדולה שומעת.',
    en: 'The study examined how two versions of ChatGPT rate risk in a case vignette compared with professionals, and found that the older version tended to underestimate it while the newer one came closer to the experts. The picture: two ear trumpets facing the same quiet signal; the small one barely catches it, the large one hears.',
  };
  const floor = -0.86;
  // a horn lying on its side with its bell to the right; k = size. Returns nothing, draws horn + stand + feather.
  const horn = (c: V, k: number, yaw: number, tone: number, featherA: number, featherB: number) => {
    const prof: [number, number][] = [[0.028, 0], [0.036, 0.45], [0.06, 0.8], [0.13, 1.02], [0.3, 1.18], [0.47, 1.24]].map(([r, y]) => [r * k, (y - 0.6) * k] as [number, number]);
    const R: V = [yaw, 0, -Math.PI / 2];
    const along = (d: number): V => [c[0] + d * k * Math.cos(yaw), c[1], c[2] - d * k * Math.sin(yaw)];
    s.add(revolve(prof), { tone, shade: 1.1, density: 1.5 }).at(c, R);
    s.add(torus(0.47 * k, 0.012 * k), { tone: 0.08, density: 5 }).at(along(0.64), R);
    s.add(sphere(0.05 * k), { tone: 0.1, density: 4 }).at(along(-0.62));
    s.add(tube([[c[0], c[1] - 0.05 * k, c[2]], [c[0], floor, c[2]]], 0.014), { tone: 0.12, density: 6 });
    s.add(disc(0.2 * k), { tone: 0.2, density: 2.5 }).at([c[0], floor, c[2]]);
    // the telltale feather at the ear-piece: it lifts only when something is heard
    const e = along(-0.66), f = (a: number): V => [e[0] - 0.17 * k * Math.sin(a), e[1] - 0.17 * k * Math.cos(a), e[2]];
    s.add(ellipsoid(0.035 * k, 0.17 * k, 0.008), { tone: 0.3, shade: 0.8, density: 5 }).at(f(featherA), [0, 0, -featherA]).then(f(featherB), [0, 0, -featherB]);
  };
  horn([-0.72, 0.42, -0.45], 0.55, 0.12, 0.5, 0.05, 0.16);
  horn([-0.18, -0.2, 0.25], 1.15, -0.1, 0.3, 0.1, 1.35);
  // the quiet signal they are both turned to
  s.add(sphere(0.045), { glow: true, density: 12 }).at([1.3, 0.1, 0]).then([1.27, 0.12, 0]);
  for (const r of [0.14, 0.26]) s.add(torus(r, 0.003), { tone: 0.6, density: 10 }).at([1.3, 0.1, 0], [0.2, 0, Math.PI / 2]).then([1.27, 0.12, 0], [0.2, 0, Math.PI / 2], 1.25);
  s.add(disc(1.9), { tone: 0.82, density: 0.12, rough: 0.008 }).at([0.1, floor - 0.01, -0.1]);
}
