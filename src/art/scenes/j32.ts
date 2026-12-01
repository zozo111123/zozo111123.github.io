// Consequences of vestibular hypofunction in children with ADHD/DCD (2024)
// Consequences: a row of standing blocks, each larger than the one before. The first is tiny, the size of
// the balance organ in the inner ear. In pose B it has gone over and the ones after it are following.
import { type Scene, type V, box, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר עוסק בהשלכות של תפקוד חלש של מערכת שיווי המשקל אצל ילדים עם הפרעת קשב או עם קשיי קואורדינציה התפתחותיים. באיור: שורת אבני דומינו שהולכות וגדלות, והקטנה שבהן, בגודל של איבר שיווי המשקל, היא שמתחילה את השרשרת.',
    en: 'The study deals with the consequences of a weak balance system in children with ADHD or developmental coordination disorder. The picture: a row of dominoes that keep getting bigger, and the smallest one, the size of the balance organ, is the one that starts the chain.',
  };
  const floor = -0.78, yaw = -0.75, n = 7;
  const dir = rotate([1, 0, 0], [yaw, 0, 0]); // the row comes toward us as it goes right
  let d = 0; // distance along the row
  const fall = [1.13, 1.1, 1.06, 0.62, 0.16, 0, 0];
  for (let i = 0; i < n; i++) {
    const h = 0.2 * Math.pow(1.34, i), t = h * 0.15, w = h * 0.6;
    const place = (lean: number): [V, V] => { // the block pivots on its lower edge on the side it falls to
      const rot: V = [yaw, 0, -lean], c = rotate([-t / 2, h / 2, 0], rot), px = d + t / 2;
      return [[-0.85 + dir[0] * px + c[0], floor + c[1], -0.8 + dir[2] * px + c[2]], rot];
    };
    const [pa, ra] = place(0), [pb, rb] = place(fall[i]);
    s.add(box(t, h, w), i === 0 ? { glow: true, density: 14 } : { tone: 0.16 + 0.05 * i, shade: 1.1, density: 1.5 }).at(pa, ra).then(pb, rb);
    d += h * 0.62;
  }
  s.add(box(3.8, 0.01, 1.5), { tone: 0.6, shade: 0.5, density: 0.2 }).at([0.1, floor - 0.006, -0.1], [yaw, 0, 0]);
}
