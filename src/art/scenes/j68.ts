// Evaluating a generative AI-based pitch simulation tool: a pilot study in entrepreneurial training (2026)
// A tailor's dummy in a necktie stands in for the investor: always available, always the same, and with
// no face at all. Behind it more identical dummies wait their turn.
import { type Scene, type V, revolve, cylinder, tube, extrude, sphere, sheet } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'סימולטור מבוסס בינה מלאכותית יוצרת מאפשר ליזמים לתרגל שוב ושוב הצגה מול משקיעים בסביבה נטולת לחץ, אך חלקם ציינו שחסרים בו הרגש ושפת הגוף של פגישה אמיתית. באיור: בובת חייטים בעניבה שממלאת את מקום המשקיע, סבלנית וזמינה תמיד, ובלי פנים.',
    en: "A generative AI simulator lets entrepreneurs rehearse an investor pitch again and again without pressure, though some noted it lacks the emotion and body language of a real meeting. The picture: a tailor's dummy in a necktie standing in for the investor, patient and always available, and without a face.",
  };
  const torso: [number, number][] = [[0, -0.5], [0.25, -0.5], [0.3, -0.38], [0.25, -0.12], [0.3, 0.16], [0.36, 0.34], [0.33, 0.44], [0.13, 0.5], [0.1, 0.6], [0, 0.6]];
  const dummy = (p: V, k: number, yawA: number, yawB: number, leanB: number, tone: number, density: number, tie: boolean) => {
    const P = (y: number, z = 0): V => [p[0], p[1] + y * k, p[2] + z * k];
    s.add(revolve(torso), { tone, shade: 1, density }).at(P(0.2), [yawA, 0, 0], k).then(P(0.2), [yawB, leanB, 0]);
    s.add(sphere(0.045), { tone: 0.1, density: density * 3 }).at(P(0.84), [0, 0, 0], k).then([p[0], p[1] + 0.84 * k, p[2] + leanB * 0.6 * k]);
    s.add(cylinder(0.022, 0.75), { tone: 0.12, density: density * 4 }).at(P(-0.66), [0, 0, 0], k);
    for (let i = 0; i < 3; i++) { const a = (i / 3) * 6.283 + 0.5; s.add(tube([[0, 0, 0], [0.3 * Math.cos(a), -0.14, 0.3 * Math.sin(a)]], 0.016), { tone: 0.12, density: density * 5 }).at(P(-0.95), [0, 0, 0], k); }
    if (tie) s.add(extrude([[-0.045, 0.3], [0.045, 0.3], [0.03, 0.22], [0.075, -0.12], [0, -0.22], [-0.075, -0.12], [-0.03, 0.22]], 0.012), { glow: true, density: 5 })
      .at([p[0] + 0.335 * Math.sin(yawA) * k, p[1] + 0.44 * k, p[2] + 0.335 * Math.cos(yawA) * k], [yawA, -0.12, 0], k)
      .then([p[0] + 0.335 * Math.sin(yawB) * k, p[1] + 0.42 * k, p[2] + (0.335 * Math.cos(yawB) + leanB * 0.25) * k], [yawB, leanB - 0.12, 0]);
  };
  // the stand-in: large, cropped by the bottom edge; in pose B it turns to you and leans in to listen
  dummy([-0.45, -0.18, 0.3], 1.05, -0.55, 0.1, 0.16, 0.42, 1.6, true);
  // the same partner, as many times as needed
  dummy([0.55, -0.1, -0.45], 0.62, -0.3, -0.3, 0, 0.66, 0.8, false);
  dummy([1.02, -0.06, -0.75], 0.5, -0.3, -0.3, 0, 0.72, 0.6, false);
  dummy([1.4, -0.03, -1], 0.42, -0.3, -0.3, 0, 0.78, 0.5, false);
  s.add(sheet(3.8, 1.8), { tone: 0.8, rough: 0.012, density: 0.1 }).at([0.2, -0.9, -0.3]);
}
