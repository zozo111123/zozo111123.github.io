// Not One Size Fits All: The Selective Effect of Reasoning Processes for Multimodal Body Language Emotion Recognition in GAI (2026)
// One pair of round spectacles, two results. Through the left lens the wooden lay figure with its arms
// thrown up pulls together into a clear gesture; through the right lens the same figure comes apart.
import { type Scene, type V, torus, disc, tube, arc, sphere, ellipsoid, cone } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אם חשיבה צעד אחר צעד עוזרת למודלים של בינה מלאכותית לזהות רגשות משפת גוף, ומצא שהיא שיפרה מודל אחד ופגעה באחר. באיור: זוג משקפיים אחד, שדרך עדשה אחת בובת הציירים נראית שלמה וברורה, ודרך השנייה היא מתפרקת.',
    en: 'The study asked whether step-by-step reasoning helps AI models recognize emotions from body language, and found that it improved one model and impaired another. The picture: one pair of spectacles; through one lens the artist’s lay figure is whole and clear, through the other it falls apart.',
  };
  const R = 0.56, cx = 0.66, cy = 0.04, face: V = [0, Math.PI / 2, 0];
  for (const sx of [-1, 1]) {
    s.add(torus(R, 0.03), { tone: 0.08, shade: 1, density: 3 }).at([sx * cx, cy, 0.3], face);
    s.add(disc(R), { tone: 0.85, shade: 0.3, density: 0.22 }).at([sx * cx, cy, 0.3], face);
    s.add(tube([[sx * (cx + R), cy + 0.08, 0.3], [sx * (cx + R + 0.1), cy + 0.08, 0.24], [sx * (cx + R + 0.5), cy + 0.04, -0.6]], 0.02), { tone: 0.15, density: 3 });
  }
  s.add(tube(arc(0.14, 0.25, Math.PI - 0.25, 20), 0.026), { glow: true, density: 9 }).at([0, cy - 0.02, 0.3]); // the bridge: the same glasses for both
  // the lay figure: joints (x, y) of a body with both arms thrown up
  const J: Record<string, [number, number]> = { head: [0, 0.34], neck: [0, 0.24], chest: [0, 0.13], hip: [0, -0.07], sl: [-0.1, 0.2], sr: [0.1, 0.2], el: [-0.21, 0.3], er: [0.2, 0.31], hl: [-0.27, 0.43], hr: [0.3, 0.42], kl: [-0.09, -0.26], kr: [0.1, -0.25], fl: [-0.11, -0.44], fr: [0.14, -0.43] };
  const limbs: [string, string, number][] = [['sl', 'el', 0.03], ['el', 'hl', 0.024], ['sr', 'er', 0.03], ['er', 'hr', 0.024], ['hip', 'kl', 0.04], ['kl', 'fl', 0.03], ['hip', 'kr', 0.04], ['kr', 'fr', 0.03]];
  const figure = (ox: number, looseA: number, looseB: number) => {
    // every piece gets its own small error; loose = how far it sits from where it belongs, in pose A and B
    const piece = (shape: ReturnType<typeof sphere>, x: number, y: number, roll: number, tone: number) => {
      const jx = s.rand() - 0.5, jy = s.rand() - 0.5, jr = s.rand() - 0.5, far = 0.55 + 0.45 * s.rand();
      const pos = (l: number): V => [ox + x + jx * l * far, cy - 0.02 + y + jy * l * far, 0.3 + jr * l * 0.3];
      s.add(shape, { tone, shade: 1.1, density: 2.6 }).at(pos(looseA), [0, 0, roll + jr * looseA * 3]).then(pos(looseB), [jx * looseB * 4, 0, roll + jr * looseB * 9]);
    };
    piece(ellipsoid(0.055, 0.07, 0.055), ...J.head, 0, 0.3);
    piece(ellipsoid(0.1, 0.085, 0.06), ...J.chest, 0, 0.42);
    piece(ellipsoid(0.085, 0.07, 0.055), ...J.hip, 0, 0.42);
    for (const [a, b, w] of limbs) {
      const p = J[a], q = J[b], len = Math.hypot(q[0] - p[0], q[1] - p[1]);
      piece(cone(w, w * 0.75, len * 0.86), (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, Math.atan2(-(q[0] - p[0]), q[1] - p[1]), 0.5);
    }
    for (const k of ['neck', 'sl', 'sr', 'el', 'er', 'hl', 'hr', 'kl', 'kr', 'fl', 'fr']) piece(sphere(k[0] === 'h' || k[0] === 'f' ? 0.03 : 0.024), ...J[k], 0, 0.15);
  };
  figure(-cx, 0.1, 0);     // left lens: reasoning pulls the gesture together
  figure(cx, 0.14, 0.72);  // right lens: the same reasoning tears it apart
}
