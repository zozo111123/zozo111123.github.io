// Evaluation of cross-ethnic emotion recognition in multimodal LLMs using the Reading the Mind in the Eyes test (2026)
// The test shows nothing of a face but a narrow strip around the eyes, and there are three versions of it.
// Three strips of three different papers, each with the same pair of eye openings cut in it; one small point
// of attention rests in an eye of the first strip and, in pose B, in an eye of the last. It reads each alike.
import { type Scene, type Shape, type V, rect, tube, sphere, cylinder, arc, path, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר בדק אם מודלים רב־מודאליים מזהים רגשות מתוך צילומים של אזור העיניים בלבד, בשלוש גרסאות של המבחן עם פנים מקבוצות אתניות שונות, ומצא שאחד המודלים שמר על דיוק גבוה ועקבי בכולן. באיור: שלוש רצועות מנייר שונה, בכל אחת נחתך אותו זוג פתחים של עיניים, ונקודת מבט אחת שעוברת מהראשונה לאחרונה.',
    en: 'The study tested whether multimodal models recognise emotions from photographs of the eye region alone, in three versions of the test with faces from different ethnic groups, and found that one model kept high, consistent accuracy across all of them. The picture: three strips of different paper, each with the same pair of eye openings cut in it, and one point of attention that moves from the first to the last.',
  };
  const SW = 2.25, SH = 0.5, EX = 0.52, EW = 0.3, EH = 0.105;
  const lid = (x: number) => EH * (1 - (x / EW) ** 2); // half-height of an eye opening at x from its middle
  const open = (x: number, y: number) => [-EX, EX].some((c) => Math.abs(x - c) < EW && Math.abs(y) < lid(x - c));
  const base = rect(SW, SH), strip: Shape = { area: base.area, twoSided: true, sample(g) { let q = base.sample(g); while (open(q.p[0], q.p[1])) q = base.sample(g); return q; } };
  const papers = [
    { at: [-0.12, 0.6, -0.25] as V, rot: [0.3, 0, 0.05] as V, tone: 0.84, rough: 0.004, density: 0.7 },
    { at: [0.1, 0.0, 0.1] as V, rot: [-0.12, 0, -0.03] as V, tone: 0.5, rough: 0.012, density: 1.5 },
    { at: [-0.05, -0.6, 0.4] as V, rot: [0.2, 0, 0.04] as V, tone: 0.16, rough: 0.007, density: 2.4 },
  ];
  const on = (i: number, p: V): V => { const q = rotate(p, papers[i].rot), c = papers[i].at; return [c[0] + q[0], c[1] + q[1], c[2] + q[2]]; };
  papers.forEach((pp, i) => {
    const put = (sh: Shape, mat: Parameters<Scene['add']>[1], p: V = [0, 0, 0]) => s.add(sh, mat).at(on(i, p), pp.rot);
    put(strip, { tone: pp.tone, shade: 0.5, rough: pp.rough, density: pp.density });
    put(tube([[-SW / 2, -SH / 2, 0], [SW / 2, -SH / 2, 0], [SW / 2, SH / 2, 0], [-SW / 2, SH / 2, 0], [-SW / 2, -SH / 2, 0]], 0.003), { tone: Math.max(0.05, pp.tone - 0.4), density: 3, rough: pp.rough });
    for (const c of [-EX, EX]) {
      for (const sg of [1, -1]) put(tube(path((t) => [c + (2 * t - 1) * EW, sg * lid((2 * t - 1) * EW), 0.004], 30), 0.006), { tone: 0.05, density: 7 }); // the cut edge: upper and lower lid
      put(tube(arc(0.088, 0, Math.PI * 2, 36), 0.006), { tone: 0.25, density: 6 }, [c + 0.02, 0, -0.03]); // iris, a little behind the paper
      put(sphere(0.034), { tone: 0.05, density: 14 }, [c + 0.02, 0, -0.03]);
    }
    for (const c of [-1, 1]) put(cylinder(0.022, 0.012), { tone: 0.1, density: 10 }, [c * (SW / 2 - 0.07), SH / 2 - 0.07, 0.01]); // two pins hold it up
  });
  // the one point of attention: in an eye of the first strip, then in an eye of the last
  s.add(sphere(0.045), { glow: true, density: 30 }).at(on(0, [EX + 0.02, 0, 0.02])).then(on(2, [-EX + 0.02, 0, 0.02]));
}
