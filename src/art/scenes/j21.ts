// Capacity of Generative AI to Interpret Human Emotions From Visual and Textual Data: Pilot Evaluation Study (2024)
// A person as a house front. Until now what was inside reached the reader only as letters through the slot;
// now the shutters open too, and the light inside can be seen directly. Two ways to read one inner room.
import { type Scene, type V, type Shape, rect, box, tube, mesh, sphere, extrude } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'green';
  s.idea = {
    he: 'המחקר בדק עד כמה מודלים של בינה מלאכותית יוצרת מפענחים רגשות משני ערוצים, טקסט כתוב ותמונות של אזור העיניים, והשווה בין שתי היכולות. באיור: חזית של בית, שמבפנים יוצאים ממנה מכתבים דרך פתח הדואר, ולצדם נפתחים התריסים ומגלים את האור שבפנים.',
    en: 'The study assessed how well generative AI models read emotions through two channels, written text and pictures of the eye region, and compared the two abilities. The picture: a house front; letters come out through the mail slot, and beside them the shutters open and show the light inside.',
  };
  const Y = 0.28, F: V = [Y, 0, 0], u: V = [Math.cos(Y), 0, -Math.sin(Y)], n: V = [Math.sin(Y), 0, Math.cos(Y)];
  const P = (t: number, y: number, out = 0): V => [t * u[0] + out * n[0], y, t * u[2] + out * n[2]];
  // the wall: plaster with a skirting line
  s.add(rect(4.2, 2.3), { tone: 0.55, shade: 0.4, density: 0.3, rough: 0.008 }).at(P(0, 0, -0.03), F);
  s.add(box(4.2, 0.05, 0.05), { tone: 0.3, density: 2 }).at(P(0, -0.86), F);
  // text: the mail slot with its flap, and three envelopes on their way out and down
  s.add(box(0.74, 0.2, 0.03), { tone: 0.15, shade: 0.8, density: 3 }).at(P(-0.95, 0.12), F);
  s.add(rect(0.6, 0.07), { tone: 0.95, shade: 0, density: 6 }).at(P(-0.95, 0.12, 0.02), F);
  const env = (a: V, ra: V, b: V, rb: V) => {
    const place = (sh: Shape, m: object) => s.add(sh, m).at(a, ra).then(b, rb);
    place(rect(0.5, 0.32), { tone: 0.2, shade: 0.9, density: 6 });
    place(tube([[-0.25, 0.16, 0.003], [0, -0.02, 0.003], [0.25, 0.16, 0.003]], 0.005), { tone: 0.9, density: 9 });
    place(tube([[-0.25, 0.16, 0], [0.25, 0.16, 0], [0.25, -0.16, 0], [-0.25, -0.16, 0], [-0.25, 0.16, 0]], 0.005), { tone: 0.1, density: 8 });
  };
  env(P(-0.95, 0.12, 0.12), [Y, 1.45, 0], P(-0.9, 0.05, 0.42), [Y, 1.2, 0.1]);
  env(P(-0.8, -0.3, 0.5), [Y + 0.3, 0.9, 0.5], P(-0.72, -0.62, 0.6), [Y + 0.5, 1.3, 0.8]);
  env(P(-1.2, -0.82, 0.55), [Y - 0.4, 1.5, 0.2], P(-1.2, -0.82, 0.55), [Y - 0.4, 1.5, 0.2]);
  // sight: a window with a frame, a cross bar and two louvred shutters hinged at its sides
  const WX = 0.75, WY = 0.1, WW = 0.4, WH = 0.55;
  s.add(tube([[-WW, WH, 0], [WW, WH, 0], [WW, -WH, 0], [-WW, -WH, 0], [-WW, WH, 0]], 0.025), { tone: 0.2, density: 4 }).at(P(WX, WY), F);
  s.add(tube([[0, WH, 0], [0, -WH, 0]], 0.012), { tone: 0.3, density: 5 }).at(P(WX, WY, -0.02), F);
  s.add(box(2 * WW + 0.2, 0.05, 0.14), { tone: 0.25, density: 2.5 }).at(P(WX, WY - WH - 0.04, 0.05), F);
  for (const side of [-1, 1]) {
    const hinge = P(WX + side * WW, WY, 0.03), ra: V = [Y, 0, 0], rb: V = [Y + side * (side < 0 ? 1.5 : 2.2), 0, 0], w = -side * WW;
    const leaf: Shape[] = [mesh([[[0, -WH, 0], [w, -WH, 0], [w, WH, 0]], [[0, -WH, 0], [w, WH, 0], [0, WH, 0]]])];
    for (let k = 0; k < 9; k++) leaf.push(tube([[0, -WH + 0.06 + k * 0.123, 0.004], [w, -WH + 0.06 + k * 0.123, 0.004]], 0.006));
    leaf.forEach((sh, k) => s.add(sh, k ? { tone: 0.85, density: 6 } : { tone: 0.25, shade: 0.9, density: 2.2 }).at(hinge, ra).then(hinge, rb));
  }
  // the light inside: hardly a spark while the shutters are closed, plain to see when they open
  s.add(sphere(0.17), { glow: true, density: 12 }).at(P(WX, WY - 0.05, -0.25), [0, 0, 0], 0.25).then(P(WX, WY - 0.05, -0.25), [0, 0, 0], 1);
  s.add(extrude([[-0.1, -0.5], [0.1, -0.5], [0.03, -0.13], [-0.03, -0.13]], 0.02), { tone: 0.5, density: 4 }).at(P(WX, WY - 0.05, -0.25), F);
}
