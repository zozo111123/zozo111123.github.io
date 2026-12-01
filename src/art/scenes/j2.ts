// College students with ADHD and their reasons for becoming teachers despite negative childhood experiences (2020)
// A boomerang. It was thrown away from a small pupil's chair, flew a long restless curve, and is on
// its way back to the same room: this time it will land on the teacher's table.
import { type Scene, type V, extrude, sphere, box, cylinder, disc, TAU } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'מחקר איכותני על סטודנטים להוראה עם הפרעת קשב, ששואל מדוע בחרו לחזור כמורים אל מערכת שבה חוו ילדות קשה, ומצא בעיקר מניעים של רצון לעזור לאחרים. באיור: בומרנג שנזרק מכיסא קטן של תלמיד, עושה סיבוב ארוך, וחוזר לנחות על שולחן המורה.',
    en: 'A qualitative study of education students with ADHD, asking why they chose to return as teachers to a system in which they had a hard childhood, and finding mainly a wish to help others. The picture: a boomerang thrown from a small pupil’s chair, flying a long curve and coming back to land on the teacher’s table.',
  };
  const floor = -0.82;
  const legs = (c: V, w: number, d: number, h: number) => { for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) s.add(cylinder(0.013, h, false), { tone: 0.12, density: 7 }).at([c[0] + (sx * w) / 2, floor + h / 2, c[2] + (sz * d) / 2], [0.3, 0, 0]); };
  // the small pupil's chair it left (far, at the left)
  const ch: V = [-1.12, 0, -0.5];
  s.add(box(0.22, 0.02, 0.22), { tone: 0.3, shade: 1, density: 3 }).at([ch[0], floor + 0.22, ch[2]], [0.3, 0, 0]);
  s.add(box(0.22, 0.24, 0.02), { tone: 0.3, shade: 1, density: 3 }).at([ch[0] - 0.03, floor + 0.36, ch[2] - 0.1], [0.3, 0, 0]);
  legs(ch, 0.19, 0.19, 0.22);
  // the teacher's table it is coming back to (near, at the right), with the spot where it will land
  const tb: V = [0.95, 0, 0.45];
  s.add(box(0.95, 0.045, 0.55), { tone: 0.16, shade: 1.1, density: 1.8 }).at([tb[0], floor + 0.52, tb[2]], [0.3, 0, 0]);
  legs(tb, 0.82, 0.44, 0.5);
  s.add(disc(0.09), { glow: true, density: 10 }).at([tb[0] - 0.1, floor + 0.548, tb[2]]);
  // the flight: out from the chair, a wide loop high over the room, and down to the table
  const fly = (t: number): V => {
    const a = TAU * (0.62 - 0.86 * t);
    return [-0.1 + 1.25 * Math.cos(a) + 0.35 * t, 0.2 + 0.6 * Math.sin(a) + 0.12 * Math.sin(TAU * 3 * t) * (1 - t), -0.5 + 0.95 * t + 0.5 * Math.sin(Math.PI * t)];
  };
  for (let i = 1; i < 60; i++) s.add(sphere(0.011), { tone: 0.2, density: 9 }).at(fly(i / 64));
  // the boomerang itself, big and close, turning as it comes
  const wing: [number, number][] = [[-0.5, -0.12], [-0.18, 0.16], [0, 0.26], [0.18, 0.16], [0.5, -0.12], [0.43, -0.22], [0, 0.07], [-0.43, -0.22]];
  s.add(extrude(wing, 0.04), { tone: 0.24, shade: 1.1, density: 2.2 }).at(fly(0.52), [0.5, 0.5, 0.4], 0.95).then(fly(0.8), [0.3, 0.35, 2.3], 0.95);
  s.add(extrude([[-0.3, -0.02], [-0.22, 0.05], [-0.34, 0.06], [-0.43, -0.03]], 0.045), { tone: 0.75, density: 3 }).at(fly(0.52), [0.5, 0.5, 0.4], 0.95).then(fly(0.8), [0.3, 0.35, 2.3], 0.95);
  s.add(extrude([[0.3, -0.02], [0.22, 0.05], [0.34, 0.06], [0.43, -0.03]], 0.045), { tone: 0.75, density: 3 }).at(fly(0.52), [0.5, 0.5, 0.4], 0.95).then(fly(0.8), [0.3, 0.35, 2.3], 0.95);
}
