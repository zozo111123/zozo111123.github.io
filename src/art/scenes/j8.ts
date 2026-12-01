// "I Don't Know How You Feel and How I Feel About That": Mentalizing Impairments in Machado-Joseph Disease (2023)
// Two snow globes: yours and mine. Something small is alight inside each, but the globes never stop
// shaking, so the snow never settles, and neither inside can be read.
import { type Scene, type V, sphere, cone, cylinder, torus, dust, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'המחקר עוסק בקושי להבין מצבים נפשיים, של אחרים ושל עצמך, אצל אנשים עם מחלת מצ׳אדו ג׳וזף, מחלה ניוונית שפוגעת בתנועה. באיור: שני כדורי שלג שרועדים בלי הפסקה, והשלג שבתוכם מסתיר את מה שדולק בפנים.',
    en: 'The study concerns difficulty in understanding mental states, other people’s and one’s own, among people with Machado-Joseph disease, a degenerative illness that affects movement. The picture: two snow globes that never stop trembling, their snow hiding what is alight inside.',
  };
  const globe = (foot: V, r: number, a: number, b: number, glow: boolean, seedTurn: number) => {
    // the whole globe rocks about the middle of its foot
    const at = (h: number, roll: number): V => { const q = rotate([0, h, 0], [0, 0, roll]); return [foot[0] + q[0], foot[1] + q[1], foot[2] + q[2]]; };
    const part = (shape: ReturnType<typeof sphere>, h: number, mat: object) => s.add(shape, mat).at(at(h, a), [0, 0, a]).then(at(h, b), [0, 0, b]);
    part(cone(r * 0.78, r * 0.62, r * 0.36), r * 0.18, { tone: 0.5, shade: 1, density: 1.3 });
    part(torus(r * 0.63, r * 0.035), r * 0.37, { tone: 0.1, density: 3 });
    part(sphere(r), r * 1.18, { tone: 0.75, shade: 0.9, density: 0.42 });
    part(cylinder(r * 0.5, r * 0.04), r * 0.42, { tone: 0.3, density: 1.5 });
    // what is inside: one small light on a little mound
    part(cone(r * 0.3, r * 0.02, r * 0.22), r * 0.55, { tone: 0.55, density: 1.5 });
    part(sphere(r * 0.075), r * 0.8, glow ? { glow: true, density: 9 } : { tone: 0.0, density: 9 });
    // the snow: thick, and thrown the other way in pose B
    s.add(dust(r * 0.36, r * 0.36, r * 0.36), { tone: 0.1, density: 2.2 }).at(at(r * 1.15, a), [0, 0, a]).then(at(r * 1.22, b), [seedTurn, 1.3, b + 2.2], 1.08);
    s.add(dust(r * 0.3, r * 0.2, r * 0.3), { tone: 0.3, density: 1.4 }).at(at(r * 0.85, a), [0, 0, a]).then(at(r * 1.3, b), [-seedTurn, 0.8, b - 1.7]);
  };
  globe([-0.62, -0.88, 0.3], 0.68, -0.07, 0.08, true, 1.4);
  globe([0.85, -0.6, -0.5], 0.5, 0.09, -0.07, false, -1.1);
  // the shelf they stand on
  s.add(cylinder(2.6, 0.02), { tone: 0.8, density: 0.1 }).at([0.2, -0.9, -0.2]);
}
