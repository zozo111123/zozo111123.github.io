// The externalization of internal experiences in psychotherapy through generative artificial intelligence:
// a theoretical, clinical, and ethical analysis (2025)
// A nesting doll. What was carried inside is taken out and stood on the table, where it can be looked at
// and spoken with. The big doll opens; the small one that lived in it steps out and they face each other.
import { type Scene, type V, TAU, revolve, torus, tube, sheet, path } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המאמר בוחן כיצד בינה מלאכותית יוצרת יכולה לסייע בטיפול בהחצנה של חוויות פנימיות, בתמונה או בשיחה, כשהמטפל האנושי נשאר במרכז. באיור: בובת בבושקה נפתחת, והבובה הקטנה שהייתה בתוכה יוצאת ונעמדת בחוץ, מולה.',
    en: 'The paper examines how generative AI can help externalize inner experiences in psychotherapy, as an image or a dialogue, with the human therapist remaining essential. The picture: a nesting doll opens, and the small doll that was inside it steps out and stands outside, facing it.',
  };

  // the turned-wood outline of the doll (radius, height), one unit tall, split at the waist
  const PR: [number, number][] = [[0, 0], [0.25, 0], [0.3, 0.035], [0.335, 0.16], [0.345, 0.29], [0.33, 0.42], [0.29, 0.54], [0.225, 0.63], [0.2, 0.675], [0.214, 0.75], [0.215, 0.83], [0.185, 0.91], [0.12, 0.97], [0, 1]];
  const SPLIT = 0.42;
  const rad = (y: number) => { const i = Math.max(1, PR.findIndex((p) => p[1] >= y)), [r0, y0] = PR[i - 1], [r1, y1] = PR[i]; return r0 + ((r1 - r0) * (y - y0)) / (y1 - y0 || 1); };
  const lower = revolve(PR.filter((p) => p[1] <= SPLIT)), upper = revolve(PR.filter((p) => p[1] >= SPLIT).map(([r, y]) => [r, y - SPLIT]));
  // an oval drawn on the curved wood: the kerchief opening where a face would be (left empty), and the apron below
  const oval = (cy: number, half: number, tall: number, drop = 0) => tube(path((t) => { const a = Math.PI / 2 + half * Math.cos(t * TAU), y = cy + tall * Math.sin(t * TAU), r = rad(y) * 1.012; return [r * Math.cos(a), y - drop, r * Math.sin(a)] as V; }, 48), 0.006);

  const hoop = (y: number, drop = 0) => tube(path((t) => [rad(y) * 1.012 * Math.cos(t * TAU), y - drop, rad(y) * 1.012 * Math.sin(t * TAU)] as V, 48), 0.006); // a painted ring around the doll at height y

  const FLOOR = -0.8, K = 1.52, BIG: V = [-0.55, FLOOR, -0.1], FACING: V = [0.55, 0, 0];
  // the lower half stays on the table
  s.add(lower, { tone: 0.34, shade: 1.15, density: 1 }).at(BIG, FACING, K);
  s.add(oval(0.2, 0.5, 0.14), { tone: 0.08, density: 4 }).at(BIG, FACING, K);
  for (const y of [0.04, 0.075]) s.add(torus(rad(y) * 1.01, 0.005), { tone: 0.1, density: 3 }).at([BIG[0], BIG[1] + y * K, BIG[2]], FACING, K);
  s.add(torus(rad(SPLIT), 0.008), { tone: 0.72, density: 3 }).at([BIG[0], BIG[1] + SPLIT * K, BIG[2]], FACING, K);
  // the upper half lifts off like a lid and leans back
  const seat: V = [BIG[0], BIG[1] + SPLIT * K, BIG[2]], lifted: V = [BIG[0] - 0.16, seat[1] + 0.34, BIG[2]], lean: V = [0.55, 0, 0.3];
  const lid = (sh: Parameters<Scene['add']>[0], mat: Parameters<Scene['add']>[1]) => s.add(sh, mat).at(seat, FACING, K).then(lifted, lean);
  lid(upper, { tone: 0.3, shade: 1.15, density: 1.1 });
  lid(oval(0.8, 0.46, 0.105, SPLIT), { tone: 0.08, density: 4 });
  lid(hoop(0.655, SPLIT), { tone: 0.1, density: 3 });
  lid(torus(rad(SPLIT), 0.008), { tone: 0.08, density: 3 });

  // the small one: inside the big doll at first (the dots let us see through the wood), then out on the table, turned to face it
  const k = 0.47, inA: V = [BIG[0], FLOOR + 0.02, BIG[2]], outB: V = [0.78, FLOOR, 0.42], rotA: V = [0.55, 0, 0], rotB: V = [-1.9, 0, 0];
  const small = (sh: Parameters<Scene['add']>[0], mat: Parameters<Scene['add']>[1]) => s.add(sh, mat).at(inA, rotA, k).then(outB, rotB);
  small(revolve(PR), { glow: true, density: 7 });
  small(oval(0.8, 0.46, 0.105), { tone: 0.08, density: 14 });
  small(hoop(SPLIT), { tone: 0.1, density: 10 });
  small(hoop(0.655), { tone: 0.1, density: 10 });

  // the table
  s.add(sheet(3.8, 1.8, (x, z) => 0.006 * Math.sin(x * 5 + z * 4)), { tone: 0.82, rough: 0.008, density: 0.2 }).at([0, FLOOR - 0.005, 0]);
}
