// Discrepancies in Anxiety Ratings Between Children with ADHD and Their Parents: The Impact of Sensory-Motor Dysfunction (2025)
// A child's pinwheel. What a parent sees is the sails going round; the small still point at the middle,
// the pin everything turns on, is easy to miss. In pose B the sails have spun on and the clay pin has not moved.
import { type Scene, type V, cylinder, mesh, sphere, torus } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'ילדים עם הפרעת קשב דיווחו על חרדה גבוהה מזו שהוריהם ייחסו להם, והמחקר בודק אם קשיים תחושתיים-תנועתיים גלויים מסתירים מההורים את מצבו הרגשי של הילד. באיור: שבשבת צעצוע שכנפיה מסתחררות, והסיכה הקטנה והשקטה שבמרכזה נעלמת מהעין.',
    en: 'Children with ADHD reported more anxiety than their parents attributed to them, and the study asks whether visible sensory-motor difficulties hide the child\'s emotional state from the parents. The picture: a toy pinwheel whose sails are whirling, while the small still pin at its centre escapes the eye.',
  };
  const C: V = [0.18, 0.2, 0.15], face = -0.35, spin = 1.15;
  // the stick, running down and off the frame
  s.add(cylinder(0.022, 1.7), { tone: 0.3, shade: 1, density: 3 }).at([C[0] - 0.05, C[1] - 0.85, C[2] - 0.08], [0, 0, 0.06]);
  // four sails: each a flat triangle of the paper square and the corner curled over to the pin
  const flat = mesh([[[0, 0, 0], [0.66, 0.66, 0], [0, 0.7, 0]]]);
  const curl = mesh([[[0.66, 0.66, 0], [0.36, 0.52, 0.16], [0, 0.7, 0]], [[0.66, 0.66, 0], [0.36, 0.52, 0.16], [0.04, 0.04, 0.09]], [[0.66, 0.66, 0], [0.5, 0.25, 0.14], [0.04, 0.04, 0.09]]]);
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2;
    s.add(flat, { tone: 0.72, shade: 0.9, density: 1.6, rough: 0.003 }).at(C, [face, 0, a]).then(C, [face, 0, a - spin]);
    s.add(curl, { tone: k % 2 ? 0.2 : 0.38, shade: 1.1, density: 2.2, rough: 0.003 }).at(C, [face, 0, a]).then(C, [face, 0, a - spin]);
  }
  // traces of the turning, and the pin
  for (const r of [0.86, 0.98, 1.08]) s.add(torus(r, 0.002), { tone: 0.7, density: 5 - r * 3 }).at(C, [face, Math.PI / 2, 0]);
  s.add(sphere(0.05), { glow: true, density: 9 }).at([C[0] + 0.03, C[1], C[2] + 0.1]);
}
