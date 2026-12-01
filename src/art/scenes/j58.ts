// An Innovative Simulator for Practicing Ethical Dilemmas on the Boundaries of Confidentiality in Social Work (2026)
// Confidentiality is a zipper: closed below, open above, and the whole dilemma is where the slider stops.
// In pose B the slider runs further down and more teeth let go of each other. A place to practise the stop.
import { type Mat, type Scene, type Shape, type V, box, extrude, rect, rotate, torus } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר מציג סימולטור לתרגול דילמות אתיות על גבולות הסודיות בעבודה סוציאלית: מתי שומרים על הסוד ומתי חובה לפתוח אותו. באיור: רוכסן שנעצר באמצע הדרך, והשאלה כולה היא היכן המחליק עוצר.',
    en: 'The paper presents a simulator for practising ethical dilemmas on the boundaries of confidentiality in social work: when a secret is kept and when it must be opened. The picture: a zipper stopped midway, where the whole question is where the slider stops.',
  };
  // the zipper lies in one plane (h across, v along), and that plane leans across the frame
  const tilt: V = [-0.4, 0.3, -0.55], O: V = [0.0, -0.05, 0];
  const Z = (h: number, v: number, z = 0): V => { const r = rotate([h, v, z], tilt); return [O[0] + r[0], O[1] + r[1], O[2] + r[2]]; };
  const turn = (roll: number): V => [tilt[0], tilt[1], tilt[2] + roll];

  // above the slider each row swings away from the centre line; returns [sideways, along, angle] after an arc length q
  const open = (q: number): [number, number, number] => { let h = 0, v = 0, a = 0; for (let t = 0; t < q; t += 0.01) { a = 0.6 * (1 - Math.exp(-(t + 0.005) / 0.4)); h += Math.sin(a) * 0.01; v += Math.cos(a) * 0.01; } return [h, v, a]; };
  // where one tooth sits for a given slider position: side = -1 (left row) or 1 (right row), rest = its place when closed
  const tooth = (side: number, rest: number, slider: number): [number, number, number] => {
    const q = rest - (slider - 0.06);
    if (q <= 0) return [side * 0.045, rest, 0];
    const [h, v, a] = open(q);
    return [side * (0.045 + h), slider - 0.06 + v, -side * a];
  };
  const sA = 0.38, sB = -0.42; // the slider in pose A and in pose B
  for (const side of [-1, 1]) for (let i = 0; i < 31; i++) {
    const rest = -1.5 + i * 0.1 + (side > 0 ? 0.05 : 0), a = tooth(side, rest, sA), b = tooth(side, rest, sB);
    const out = (p: [number, number, number], d: number): V => Z(p[0] + side * d * Math.cos(p[2]), p[1] + side * d * Math.sin(p[2]));
    s.add(box(0.13, 0.052, 0.05), { tone: 0.2, shade: 1, density: 2.6 }).at(Z(a[0], a[1], 0.01), turn(a[2])).then(Z(b[0], b[1], 0.01), turn(b[2]));
    s.add(rect(0.36, 0.104), { tone: 0.6, shade: 0.9, density: 0.9, rough: 0.004 }).at(out(a, 0.22), turn(a[2])).then(out(b, 0.22), turn(b[2])); // the cloth tape
    s.add(box(0.012, 0.06, 0.004), { tone: 0.12, density: 5 }).at(out(a, 0.3), turn(a[2])).then(out(b, 0.3), turn(b[2])); // a stitch
  }

  // the slider and its pull tab
  const slide = (shape: Shape, mat: Mat, h: number, v: number, z: number) => s.add(shape, mat).at(Z(h, sA + v, z), turn(0)).then(Z(h, sB + v, z), turn(0));
  slide(extrude([[-0.21, 0.2], [0.21, 0.2], [0.12, -0.18], [-0.12, -0.18]], 0.1), { tone: 0.1, shade: 1.1, density: 3 }, 0, 0, 0.02);
  slide(box(0.07, 0.2, 0.03), { tone: 0.3, shade: 1, density: 4 }, 0, 0, 0.085);
  s.add(torus(0.05, 0.012), { tone: 0.08, density: 6 }).at(Z(0, sA - 0.14, 0.1), [tilt[0], tilt[1] + Math.PI / 2, tilt[2]]).then(Z(0, sB - 0.14, 0.1));
  slide(extrude([[-0.06, 0.15], [0.06, 0.15], [0.075, -0.12], [0.04, -0.17], [-0.04, -0.17], [-0.075, -0.12]], 0.02), { glow: true, density: 9 }, 0, -0.33, 0.11);
}
