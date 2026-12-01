// Multi-Agent Framework for Adaptive Social-Emotional Learning in Children's Digital Communication (2026)
// Stop, think, act: a child-sized practice traffic light with its middle lamp lit. A folded paper plane,
// the message, waits in front of it and only then flies on.
import { type Scene, type V, box, cylinder, sphere, cone, mesh, sheet, disc } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'לילו היא מערכת שיחה מרובת סוכנים שבה ילדים בני שמונה עד אחת עשרה מתרגלים תקשורת דיגיטלית בטוחה ואמפתית בסביבה מוגנת, לפי העיקרון עצור, חשוב, פעל. באיור: רמזור תרגול קטן שהאור האמצעי שלו דולק, ומטוס נייר, ההודעה, שמחכה לפניו ורק אחר כך ממשיך לעוף.',
    en: 'Lilo is a multi-agent chat system where children aged eight to eleven practise safe, empathetic digital communication in a protected space, following Stop, Think, Act. The picture: a small practice traffic light with its middle lamp lit, and a paper plane, the message, that waits before it and only then flies on.',
  };
  const X = 0.35, YAW = -0.45, R: V = [YAW, 0, 0];
  // the light: a housing on a short pole and a heavy toy base
  s.add(box(0.5, 1.2, 0.3), { tone: 0.25, shade: 1, density: 1.3 }).at([X, 0.28, 0], R);
  s.add(cylinder(0.05, 0.6), { tone: 0.4, shade: 1, density: 3 }).at([X, -0.6, 0]);
  s.add(cone(0.34, 0.12, 0.12), { tone: 0.3, shade: 1, density: 2 }).at([X, -0.9, 0]);
  const f: V = [Math.sin(YAW), 0, Math.cos(YAW)];
  [0.66, 0.28, -0.1].forEach((y, i) => {
    const p: V = [X + f[0] * 0.16, y, f[2] * 0.16];
    s.add(sphere(0.13), i === 1 ? { glow: true, density: 6 } : { tone: 0.75, shade: 0.9, density: 1.2 }).at(p, R, i === 1 ? 1 : 0.92);
    s.add(cylinder(0.17, 0.16, false), { tone: 0.1, shade: 1, density: 1.6 }).at([p[0] + f[0] * 0.07, y + 0.03, p[2] + f[2] * 0.07], [YAW, Math.PI / 2, 0]);
  });
  // the message: a paper dart, held back at the line in pose A, released and climbing in pose B
  const dart: V[][] = [[[0.45, 0, 0], [-0.4, 0.02, 0.3], [-0.3, 0, 0]], [[0.45, 0, 0], [-0.4, 0.02, -0.3], [-0.3, 0, 0]], [[0.45, 0, 0], [-0.3, 0, 0], [-0.34, -0.16, 0]]];
  s.add(mesh(dart), { tone: 0.15, shade: 1, density: 4.5 }).at([-0.95, -0.2, 0.5], [0.25, 0.2, 0.06]).then([1.15, 0.5, 0.35], [0.15, 0.25, 0.42]);
  // the floor of the practice yard and its stop line
  s.add(sheet(4, 1.8), { tone: 0.7, rough: 0.01, density: 0.1 }).at([0, -0.96, 0]);
  for (let i = 0; i < 6; i++) s.add(box(0.07, 0.01, 0.16), { tone: 0.2, density: 5 }).at([-0.32 - i * 0.03, -0.95, 0.85 - i * 0.3], [0.1, 0, 0]);
  s.add(disc(0.5), { tone: 0.5, density: 0.3 }).at([X, -0.955, 0]);
}
