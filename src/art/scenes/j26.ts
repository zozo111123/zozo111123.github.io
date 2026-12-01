// Mental health volunteers after the Oct 7 Gaza border crisis in Israel: silent warriors (2024)
// Quiet work by many hands. Loose squares of cloth, each a different weave, come together edge to edge
// into one blanket; one square among them is the warm one.
import { type Scene, type V, sheet, tube, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'camel';
  s.idea = {
    he: 'המאמר עוסק במתנדבות ובמתנדבי בריאות הנפש שהתייצבו לעזור אחרי השבעה באוקטובר, לוחמים שקטים שעבודתם כמעט אינה נראית. באיור: ריבועי בד נפרדים, כל אחד באריגה אחרת, שמתחברים לשמיכה אחת.',
    en: 'The paper is about the mental health volunteers who stepped in to help after October 7, silent warriors whose work is hardly seen. The picture: separate squares of cloth, each of a different weave, joining into one blanket.',
  };
  const ROT: V = [0.3, 0.8, 0], C: V = [0, -0.1, -0.2], NX = 6, NZ = 4, SZ = 0.52;
  const world = (x: number, z: number, h = 0): V => { const p = rotate([x, h, z], ROT); return [p[0] + C[0], p[1] + C[1], p[2] + C[2]]; };
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) {
    const x = (i - (NX - 1) / 2) * SZ, z = (j - (NZ - 1) / 2) * SZ, warm = i === 3 && j === 2, kind = (i * 2 + j * 3) % 4;
    // pose A: pushed outward from the middle and a little askew; pose B: in its place
    const k = 1.1 + 0.16 * s.rand(), a: V = world(x * k, z * k, 0.04 + 0.2 * s.rand()), b = world(x, z), ra: V = [ROT[0] + (s.rand() - 0.5) * 0.5, ROT[1] + (s.rand() - 0.5) * 0.3, (s.rand() - 0.5) * 0.3];
    const wave = (u: number, v: number) => 0.012 * Math.sin(u * 9 + i) * Math.cos(v * 8 + j);
    s.add(sheet(SZ - 0.02, SZ - 0.02, wave), warm ? { glow: true, density: 1.6, rough: 0.006 } : { tone: 0.12 + 0.2 * ((i + j * 2) % 4), shade: 0.8, density: 1, rough: 0.008 }).at(a, ra).then(b, ROT);
    // the weave: stripes one way, the other way, or a border
    const h = SZ / 2 - 0.03, lines: V[][] = kind === 3 ? [[[-h, 0.004, -h], [h, 0.004, -h], [h, 0.004, h], [-h, 0.004, h], [-h, 0.004, -h]]] : [-0.6, -0.2, 0.2, 0.6].map((t): V[] => kind === 0 ? [[t * h, 0.004, -h], [t * h, 0.004, h]] : kind === 1 ? [[-h, 0.004, t * h], [h, 0.004, t * h]] : [[-h, 0.004, t * h], [t * h, 0.004, -h]]);
    for (const l of lines) s.add(tube(l, 0.006), { tone: warm ? 0.05 : 0.8, density: 4 }).at(a, ra).then(b, ROT);
  }
  // a faint floor under the blanket
  s.add(sheet(3.8, 2.6), { tone: 0.75, rough: 0.012, density: 0.06 }).at(world(0, 0, -0.06), ROT);
}
