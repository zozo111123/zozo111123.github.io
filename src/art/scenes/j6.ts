// Slower velocity perception with stronger optokinetic nystagmus: A paradoxical perception in virtual reality (2022)
// A barber's pole is the everyday paradox of moving stripes: the pole spins quickly, and what the eye
// reports is a slow climb. Stripes that the eyes follow hard can seem to move slowly.
import { type Scene, type V, cylinder, mesh, sphere, revolve, sheet } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר עוסק בפרדוקס תפיסתי במציאות מדומה: דווקא כשתנועות העיניים שעוקבות אחרי פסים נעים חזקות יותר, התנועה נתפסת כאיטית יותר. באיור: עמוד ספרים מפוספס שמסתובב מהר, והפסים שלו נראים מטפסים לאט.',
    en: 'The study deals with a perceptual paradox in virtual reality: when the eye movements that follow moving stripes are stronger, the motion is perceived as slower. The picture: a striped barber’s pole that spins fast while its stripes seem to climb slowly.',
  };
  // Only the half of each stripe that faces the viewer is drawn (dots are see-through, so the back half would
  // cross-hatch the front). Turning a helix is the same as sliding it along its axis, so in pose B the
  // stripes slide up by more than half a stripe; the ends of the run are hidden inside the two metal sleeves.
  const R = 0.3, H = 1.16, N = 4, PITCH = 1.2, STEP = PITCH / N, tris: V[][] = [], SEG = 90, ARC = 14;
  for (let k = 0; k < N; k++) for (let i = 0; i < SEG; i++) for (let j = 0; j < ARC; j++) {
    const y0 = -H / 2 - STEP + (i / SEG) * (H + STEP), y1 = y0 + (H + STEP) / SEG, w = Math.PI / N / ARC;
    const a0 = (y0 / PITCH + k / N) * Math.PI * 2 + j * w, mid = ((a0 + w / 2 - 0.2) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    if (mid > Math.PI) continue; // faces away
    const q = (y: number, a: number): V => [R * Math.cos(a + ((y - y0) / PITCH) * Math.PI * 2), y, R * Math.sin(a + ((y - y0) / PITCH) * Math.PI * 2)];
    tris.push([q(y0, a0), q(y0, a0 + w), q(y1, a0 + w)], [q(y0, a0), q(y1, a0 + w), q(y1, a0)]);
  }
  const O: V = [-0.25, -0.04, 0.1], LEAN: V = [0, 0, -0.07];
  const up = (d: number): V => [O[0] + d * Math.sin(0.07), O[1] + d * Math.cos(0.07), O[2]];
  s.add(mesh(tris), { tone: 0.1, shade: 0.9, density: 2.6 }).at(O, LEAN).then(up(STEP * 0.6), LEAN);
  s.add(cylinder(R * 0.99, H, false), { tone: 0.85, shade: 0.5, density: 0.3 }).at(O, LEAN);
  // two turned metal sleeves and a ball on top
  const SL = STEP + 0.04, sleeve: [number, number][] = [[0, 0], [R * 1.22, 0], [R * 1.22, 0.05], [R * 1.1, 0.07], [R * 1.1, SL - 0.07], [R * 1.22, SL - 0.05], [R * 1.22, SL], [0, SL]];
  s.add(revolve(sleeve), { tone: 0.22, shade: 1.1, density: 3.2 }).at(up(H / 2), LEAN);
  s.add(revolve(sleeve), { tone: 0.22, shade: 1.1, density: 3.2 }).at(up(-H / 2 - SL), LEAN);
  s.add(sphere(0.12), { tone: 0.4, shade: 1.1, density: 2 }).at(up(H / 2 + SL + 0.1));
  // what is perceived: one small marker beside the pole that rises only a little while the stripes run a long way
  s.add(sphere(0.055), { glow: true, density: 12 }).at([0.72, -0.28, 0.25]).then([0.72, -0.12, 0.25]);
  for (let k = 0; k < 9; k++) s.add(cylinder(0.05, 0.006), { tone: 0.2, density: 10 }).at([0.72, -0.6 + k * 0.16, 0.25], [0, 0, 0], k % 4 ? 0.6 : 1);
  s.add(sheet(3.4, 1.4), { tone: 0.82, rough: 0.012, density: 0.08 }).at([0, -1.02, 0]);
}
