// Identifying depression and its determinants upon initiating treatment: ChatGPT versus primary care
// physicians (2023)
// For mild depression the model kept prescribing something that does not come in a packet: a conversation.
// On the doctor's clipboard the prescription sheet is cut and creased like a pop-up card; it lifts off the
// board and stands up as a chair. The round stamp on the form turns out to be its cushion.
import { type Scene, type Shape, type V, box, rect, extrude, disc, cylinder, tube, rotate } from '../kit.ts';

const local = (sh: Shape, off: V, rot: V = [0, 0, 0]): Shape => ({ area: sh.area, twoSided: sh.twoSided, sample(g) { const q = sh.sample(g), p = rotate(q.p, rot); return { p: [p[0] + off[0], p[1] + off[1], p[2] + off[2]], n: rotate(q.n, rot) }; } });

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'המחקר השווה את המלצות הטיפול של ChatGPT בדיכאון להמלצות של רופאי משפחה, ומצא שבדיכאון קל המודל המליץ כמעט תמיד על פסיכותרפיה, ואילו הרופאים המליצו עליה לעיתים רחוקות. באיור: דף המרשם שעל לוח הכתיבה של הרופא מתקפל ונעמד ככיסא לשיחה.',
    en: 'The study compared ChatGPT\'s treatment recommendations for depression with those of primary care physicians: for mild depression the model almost always recommended psychotherapy, while the physicians rarely did. The picture: the prescription sheet on a doctor\'s clipboard folds up and stands as a chair to sit and talk in.',
  };

  // the clipboard lies tipped back; board coordinates: x across, y up the board, z out of it
  const K = 1.22, C: V = [-0.06, -0.2, 0], YAW = 0.36, TIP = -1.0, R: V = [YAW, TIP, 0];
  const on = (x: number, y: number, z = 0): V => { const p = rotate([x * K, y * K, z * K], R); return [C[0] + p[0], C[1] + p[1], C[2] + p[2]]; };
  const put = (sh: Shape, mat: Parameters<Scene['add']>[1], x: number, y: number, z: number, rot: V = R) => s.add(sh, mat).at(on(x, y, z), rot, K);
  const BW = 0.68, BH = 0.93;
  put(tube([[-BW, -BH, 0], [BW, -BH, 0], [BW, BH, 0], [-BW, BH, 0], [-BW, -BH, 0]], 0.014), { tone: 0.2, shade: 1, density: 1.6 }, 0, 0, -0.012); // the edge of the board
  put(rect(BW * 2, BH * 2), { tone: 0.45, shade: 0.4, density: 0.16 }, 0, 0, -0.014);
  put(rect(1.2, 1.62), { tone: 0.86, shade: 0.3, rough: 0.006, density: 0.55 }, 0, -0.06, 0.003);
  put(tube([[-0.6, -0.81, 0], [0.6, -0.81, 0], [0.6, 0.81, 0], [-0.6, 0.81, 0], [-0.6, -0.81, 0]], 0.003), { tone: 0.5, density: 1.6 }, 0, -0.06, 0.004);
  put(rect(1.2, 1.62), { tone: 0.8, shade: 0.3, rough: 0.006, density: 0.2 }, 0.02, -0.075, 0, [YAW, TIP, 0.014]); // a second sheet underneath, slightly askew
  // the spring clip at the top of the board
  put(box(0.56, 0.17, 0.035), { tone: 0.14, shade: 1, density: 2.4 }, 0, 0.8, 0.03);
  put(local(cylinder(0.035, 0.6), [0, 0, 0], [0, 0, Math.PI / 2]), { tone: 0.2, shade: 1.1, density: 2.2 }, 0, 0.89, 0.05);
  put(tube([[-0.12, 0, 0], [-0.12, 0.1, 0.05], [0.12, 0.1, 0.05], [0.12, 0, 0]], 0.012), { tone: 0.1, density: 3 }, 0, 0.9, 0.06);
  // the printed head of the form, and nothing written under it
  put(tube([[-0.5, 0.56, 0], [0.5, 0.56, 0]], 0.004), { tone: 0.4, density: 3 }, 0, 0, 0.006);
  put(tube([[-0.5, 0.62, 0], [-0.1, 0.62, 0]], 0.008), { tone: 0.3, density: 3 }, 0, 0, 0.006);

  // the chair, cut from the sheet. Each panel is hinged on its lower edge (y = 0) and turns up by a quarter turn.
  const W = 0.56, LEG = 0.36, SEAT = 0.46, BACK = 0.58, Y0 = -0.78, T = 0.008, UP = Math.PI / 2;
  const legs = extrude([[-W / 2, 0], [-W / 2 + 0.07, 0], [-W / 2 + 0.07, LEG - 0.07], [W / 2 - 0.07, LEG - 0.07], [W / 2 - 0.07, 0], [W / 2, 0], [W / 2, LEG], [-W / 2, LEG]], T);
  const back = extrude([[-W / 2, 0], [-W / 2 + 0.07, 0], [-W / 2 + 0.07, BACK - 0.13], [-0.055, BACK - 0.13], [-0.055, 0], [0.055, 0], [0.055, BACK - 0.13], [W / 2 - 0.07, BACK - 0.13], [W / 2 - 0.07, 0], [W / 2, 0], [W / 2, BACK], [-W / 2, BACK]], T);
  const seat = extrude([[-W / 2, 0], [W / 2, 0], [W / 2, SEAT], [-W / 2, SEAT]], T);
  const fold = (sh: Shape, mat: Parameters<Scene['add']>[1], flat: V, stood: V, turn: number) => s.add(sh, mat).at(on(...flat), R, K).then(on(...stood), [YAW, TIP + turn, 0]);
  const paper = { tone: 0.36, shade: 1.25, rough: 0.003, density: 2.6 };
  fold(legs, paper, [0, Y0, 0.01], [0, Y0, 0.01], UP);                                 // front legs
  fold(legs, { ...paper, tone: 0.3 }, [0, Y0 + SEAT, 0.008], [0, Y0 + SEAT, 0.01], UP); // back legs
  fold(seat, { ...paper, tone: 0.5 }, [0, Y0 + LEG, 0.012], [0, Y0, LEG], 0);         // the seat rises level
  fold(back, { ...paper, tone: 0.28 }, [0, Y0 + LEG + SEAT, 0.01], [0, Y0 + SEAT, LEG], UP); // the backrest
  // the stamp on the form: in pose B it is the cushion on the seat
  fold(local(disc(0.15), [0, 0, 0], [0, Math.PI / 2, 0]), { glow: true, density: 7 }, [0, Y0 + LEG + SEAT / 2, 0.02], [0, Y0 + SEAT / 2, LEG + 0.015], 0);
}
