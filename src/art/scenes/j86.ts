// The Hidden Vestibular Features of Machado-Joseph Disease (Spinocerebellar Ataxia 3) (2023)
// A tumbler toy stands up again because of a weight nobody sees. The small one behind stands true, its weight
// sitting in its cup. The large one stays leaning: inside it the weight has rolled out of its cup and along the
// bottom. In pose B it rocks back part of the way, and still does not come upright.
import { type Scene, type V, cylinder, disc, revolve, rotate, sphere, torus, tube, arc } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'המחקר מחפש פגיעה במערכת שיווי המשקל שמסתתרת מאחורי חוסר היציבות המוכר של מחלת מצ\'אדו-ג\'וזף. באיור: בובת נחום תקום קטנה שעומדת ישר, ולפניה בובה גדולה שאינה מתיישרת, כי המשקולת הנסתרת שבתוכה התגלגלה ממקומה.',
    en: 'The study looks for damage to the balance system that hides behind the familiar unsteadiness of Machado-Joseph disease. The picture: a small tumbler toy standing true, and in front of it a large one that does not right itself, because the hidden weight inside it has rolled out of its place.',
  };
  const R = 0.62, floor = -0.8, x0 = 0.12, YAW = 0.3;
  // a toy rolls on its round bottom: leaning by `lean` moves its centre sideways by r * lean
  type Put = (shape: Parameters<Scene['add']>[0], mat: Parameters<Scene['add']>[1], p: V) => void;
  const toy = (x: number, z: number, k: number, la: number, lb: number): Put => (shape, mat, p) => {
    const at = (lean: number): [V, V] => { const rot: V = [YAW, 0, -lean], r = rotate([p[0] * k, p[1] * k, p[2] * k], rot); return [[x + R * k * lean + r[0], floor + R * k + r[1], z + r[2]], rot]; };
    const [pa, ra] = at(la), [pb, rb] = at(lb);
    s.add(shape, mat).at(pa, ra, k).then(pb, rb);
  };
  // the classic shape: a big round belly, a neck and a round head with a knob; painted bands and a row of buttons
  const shell: [number, number][] = [[0, -0.62], [0.16, -0.6], [0.31, -0.54], [0.44, -0.44], [0.54, -0.3], [0.6, -0.15], [0.62, 0], [0.6, 0.16], [0.53, 0.33], [0.42, 0.47], [0.31, 0.56], [0.25, 0.62], [0.27, 0.68], [0.33, 0.78], [0.36, 0.9], [0.33, 1.02], [0.26, 1.11], [0.14, 1.17], [0.05, 1.19], [0.05, 1.23], [0.07, 1.27], [0, 1.3]];
  const paint = (put: Put, weight: V, own: boolean) => {
    put(revolve(shell), { tone: 0.5, shade: 1.2, density: own ? 0.75 : 0.9 }, [0, 0, 0]);
    for (const [r, y] of [[0.615, -0.08], [0.615, 0.08], [0.255, 0.62]]) put(torus(r, 0.007), { tone: 0.05, density: 6 }, [0, y, 0]);
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; put(sphere(0.02), { tone: 0.1, density: 9 }, [0.625 * Math.cos(a), 0, 0.625 * Math.sin(a)]); }
    for (const y of [0.22, 0.34, 0.45]) { const r = y < 0.3 ? 0.59 : y < 0.4 ? 0.535 : 0.45; put(sphere(0.03), { tone: 0.08, density: 8 }, [r * Math.sin(-YAW - 0.15), y, r * Math.cos(-YAW - 0.15)]); }
    // inside: the little cup at the very bottom where the weight belongs, and the weight itself
    put(revolve([[0, -0.58], [0.1, -0.56], [0.15, -0.5], [0.16, -0.42]]), { tone: 0.2, shade: 0.6, density: 5 }, [0, 0, 0]);
    put(sphere(0.115), own ? { glow: true, density: 6 } : { tone: 0.15, shade: 1, density: 5 }, weight);
  };
  paint(toy(x0, 0.15, 1, 0.5, 0.2), [0.36, -0.33, 0.03], true);
  paint(toy(-1.02, -0.75, 0.52, 0, 0.03), [0, -0.44, 0], false);
  // the track the weight has rolled along, from its cup up the inside of the belly
  toy(x0, 0.15, 1, 0.5, 0.2)(tube(arc(0.5, -Math.PI / 2 + 0.34, -Math.PI / 2 + 0.72, 12), 0.004), { tone: 0.15, density: 9 }, [0, 0, 0.03]);
  // the floor: a pale round mat under both toys, and its edge
  s.add(disc(1.5), { tone: 0.5, density: 0.07 }).at([-0.2, floor, -0.2]);
  s.add(torus(1.5, 0.004), { tone: 0.5, density: 3 }).at([-0.2, floor, -0.2]);
}
