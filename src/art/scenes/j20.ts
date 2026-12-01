// Beyond the Surface: Teachers' Perceptions and Experiences in Cases of Non-Suicidal Self-Injury Among High School Students (2024)
// A classroom of identical desks. The teacher's chair has left its place at the front and is being
// pulled up beside one pupil's desk: nobody trained it for this, it simply comes closer.
import { type Scene, type V, box, cylinder, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'מחקר איכותני על מורות ומורים שמגלים פגיעה עצמית אצל תלמידים: הבהלה וחוסר האונים, המחסור בהכשרה ובתמיכה, והרצון לעזור וליצור קשר. באיור: כיתה של שולחנות זהים, וכיסא המורה שעוזב את מקומו ומתקרב אל שולחן אחד.',
    en: 'A qualitative study of teachers who discover self-injury among their students: the alarm and helplessness, the lack of training and support, and the wish to help and connect. The picture: a classroom of identical desks, and the teacher’s chair leaving its place to draw up beside one desk.',
  };
  // the classroom is built on a floor at y = 0 and then turned and tipped towards the viewer as one piece
  const YAW: V = [0.5, 0, 0], TIP: V = [0, 0.34, 0], K = 0.86, O: V = [-0.12, -0.58, 0];
  const glob = (p: V): V => rotate(rotate(p, YAW), TIP);
  const W = (p: V): V => { const q = glob(p); return [O[0] + q[0] * K, O[1] + q[1] * K, O[2] + q[2] * K]; };
  const turn = (yaw: number): V => { const X = glob(rotate([1, 0, 0], [yaw, 0, 0])), Y = glob([0, 1, 0]), Z = glob(rotate([0, 0, 1], [yaw, 0, 0])); return [Math.atan2(Z[0], Z[2]), -Math.asin(Z[1]), Math.atan2(X[1], Y[1])]; };
  type Mat = Parameters<Scene['add']>[1];
  // a piece of furniture: parts given in its own coordinates, standing at `a` (x, z, yaw) and in pose B at `b`
  const piece = (a: V, b: V) => (shape: Parameters<Scene['add']>[0], mat: Mat, p: V) => {
    const at = ([x, z, yaw]: V): [V, V] => { const q = rotate(p, [yaw, 0, 0]); return [W([x + q[0], q[1], z + q[2]]), turn(yaw)]; };
    const [pa, ra] = at(a), [pb, rb] = at(b);
    s.add(shape, mat).at(pa, ra, K).then(pb, rb);
  };
  const desk = (x: number, z: number, tone: number, dens: number) => {
    const put = piece([x, z, 0], [x, z, 0]);
    put(box(0.62, 0.035, 1.0), { tone, shade: 1, density: 2.2 * dens }, [0, 0.72, 0]);
    put(box(0.5, 0.11, 0.9), { tone: tone + 0.15, shade: 0.8, density: 0.7 * dens }, [0, 0.64, 0]); // the shelf under the top
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) put(cylinder(0.018, 0.7, false), { tone, density: 7 * dens }, [sx * 0.27, 0.35, sz * 0.45]);
    return put;
  };
  // a chair faces +x in its own coordinates: seat, two back posts with two rails, four legs
  const chair = (a: V, b: V, k: number, tone: number, dens: number) => {
    const put = piece(a, b), sh = 0.44 * k, top = 0.92 * k, w = 0.42 * k;
    put(box(w, 0.03, w), { tone, shade: 1.1, density: 2.4 * dens }, [0, sh, 0]);
    for (const sz of [-1, 1]) {
      put(cylinder(0.016 * k, top, false), { tone, density: 7 * dens }, [-w / 2, top / 2, (sz * w) / 2]);
      put(cylinder(0.016 * k, sh, false), { tone, density: 7 * dens }, [w / 2, sh / 2, (sz * w) / 2]);
    }
    for (const y of [0.72, 0.88]) put(box(0.03, 0.09 * k, w), { tone, shade: 1.1, density: 4 * dens }, [-w / 2, y * k, 0]);
  };
  // two pupils' desks in a row facing the front of the room (to the right); the far one paler
  for (const [z, mine] of [[-1.35, false], [0, true]] as [number, boolean][]) {
    desk(0, z, mine ? 0.14 : 0.5, mine ? 1 : 0.55);
    chair([-0.62, z, 0], [-0.62, z, 0], 1, mine ? 0.22 : 0.56, mine ? 1 : 0.55);
  }
  // on the middle desk, something small that asks to be noticed
  piece([0, 0, 0], [0, 0, 0])(box(0.1, 0.03, 0.15), { glow: true, density: 12 }, [0.02, 0.755, 0.12]);
  // the teacher's table at the front, and the larger dark chair that leaves it and draws up beside the pupil's desk
  const table = piece([1.75, -0.55, 0], [1.75, -0.55, 0]);
  table(box(0.6, 0.045, 1.5), { tone: 0.3, shade: 1, density: 1.3 }, [0, 0.8, 0]);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) table(cylinder(0.022, 0.78, false), { tone: 0.3, density: 5 }, [sx * 0.26, 0.39, sz * 0.7]);
  chair([2.3, -0.55, Math.PI], [0.62, 0.5, Math.PI * 0.86], 1.22, 0.06, 1.5);
}
