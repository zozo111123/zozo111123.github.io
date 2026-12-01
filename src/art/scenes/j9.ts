// The overarching effects of vestibular deficit: Imbalance, anxiety, and spatial disorientation (2023)
// A carpenter's spirit level has lost its bubble: it drifts up like a small sun while the horizon tilts.
import { type Scene, box, cylinder, sphere, sheet, torus } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'פגיעה במערכת שיווי המשקל לא נגמרת בסחרחורת: היא מערערת גם את תחושת המרחב ואת השקט הנפשי. באיור: פלס שהבועה שלו ברחה, והאופק שמאחוריו נוטה.',
    en: 'A vestibular deficit does not end with dizziness: it also shakes the sense of space and peace of mind. The picture: a spirit level whose bubble has escaped, while the horizon behind it tilts.',
  };
  const tilt = 0.035;
  // the level: a long bar low in the frame, running off both sides
  s.add(box(3.5, 0.3, 0.26), { tone: 0.18, shade: 0.9 }).at([0, -0.45, 0.2], [0.05, 0, tilt]);
  s.add(box(3.5, 0.03, 0.27), { tone: 0.62 }).at([0, -0.285, 0.2], [0.05, 0, tilt]);
  // the glass vial, now empty, with its two marks
  s.add(cylinder(0.075, 0.62, true), { tone: 0.8, shade: 0.5, density: 2.2 }).at([0, -0.22, 0.22], [0.05, 0, tilt + Math.PI / 2]);
  for (const x of [-0.12, 0.12]) s.add(torus(0.078, 0.006), { tone: 0.05, density: 8 }).at([x, -0.22 + x * tilt, 0.22], [0.05, 0, tilt + Math.PI / 2]);
  // the bubble: free, rising and drifting
  s.add(sphere(0.085), { glow: true, density: 5 }).at([0.02, 0.2, 0.22]).then([0.3, 0.52, 0.1]);
  s.add(sphere(0.1), { tone: 0.75, density: 1.2 }).at([0.02, 0.2, 0.22]).then([0.3, 0.52, 0.1]);
  // two torn layers of horizon behind; they rock the other way, so nothing in the picture is level
  const hill = (k: number) => (x: number) => 0.05 * Math.sin(x * 2.3 + k) + 0.025 * Math.sin(x * 6.1 + k * 2);
  s.add(sheet(4, 0.7, hill(1)), { tone: 0.52, rough: 0.012 }).at([0, -0.08, -0.55], [0, 1.25, -0.06]).then([0, -0.1, -0.55], [0, 1.25, 0.05]);
  s.add(sheet(4, 0.7, hill(4)), { tone: 0.72, rough: 0.012, density: 0.7 }).at([0, 0.06, -0.8], [0, 1.25, -0.09]).then([0, 0.03, -0.8], [0, 1.25, 0.07]);
}
