// "Every Day Is Like Hell": Civilian Abductees Released from Captivity in Gaza (2024)
// The picture stays with the return, not with the captivity. A family's cups stand together on one tray, warm.
// One cup stood apart and empty; in pose B it is brought back among the others and filled. One more cup is
// still turned over at the corner of the tray: the release does not end the waiting, or the grief.
import { type Scene, type Shape, type V, revolve, torus, disc, box, tube, sheet, path, rotate } from '../kit.ts';

export default function (s: Scene) {
  s.ground = 'paper';
  s.idea = {
    he: 'מחקר איכותני שהקשיב לראיונות הראשונים של אזרחים שנחטפו מבתיהם ושוחררו מהשבי, ותיאר אובדן שליטה, בידוד, פחד, אבל ואי ודאות לגבי יקיריהם. באיור: כוסות של משפחה על מגש אחד; כוס שעמדה בצד חוזרת אל האחרות ומתמלאת, וכוס אחת עדיין הפוכה ומחכה.',
    en: 'A qualitative study that listened to the first interviews of civilians abducted from their homes and released from captivity, describing loss of control, isolation, fear, grief and uncertainty about loved ones. The picture: a family\'s cups on one tray; a cup that stood apart comes back among the others and is filled, and one cup is still turned over, waiting.',
  };
  // everything stands on a table tipped towards the viewer, so the tray is seen from above
  const TIP: V = [0, 0.5, 0], O: V = [-0.3, -0.4, 0], K = 1.32;
  const P = (x: number, y: number, z: number): V => { const q = rotate([x, y, z], TIP); return [O[0] + q[0] * K, O[1] + q[1] * K, O[2] + q[2] * K]; };
  s.add(sheet(2.8, 1.9), { tone: 0.8, shade: 0.3, rough: 0.008, density: 0.05 }).at(P(0, -0.03, 0), TIP, K);
  // the tray: a wooden board with a raised rim; it runs off the frame on the left
  const TW = 1.8, TD = 1.0, TX = -0.12;
  s.add(box(TW, 0.03, TD), { tone: 0.62, shade: 0.9, density: 0.3 }).at(P(TX, 0, 0), TIP, K);
  for (const h of [0.02, 0.08]) s.add(tube([[-TW / 2, h, -TD / 2], [TW / 2, h, -TD / 2], [TW / 2, h, TD / 2], [-TW / 2, h, TD / 2], [-TW / 2, h, -TD / 2]], 0.01), { tone: 0.12, density: 3 }).at(P(TX, 0, 0), TIP, K);
  for (let i = -3; i <= 3; i++) s.add(tube([[-TW / 2, 0.018, i * 0.135], [TW / 2, 0.018, i * 0.135]], 0.002), { tone: 0.45, density: 2 }).at(P(TX, 0, 0), TIP, K); // the grain of the board

  // a cup: r wide, h tall, flare of the lip, handle pointing at angle ha; `down` turns it over
  const cup = (r: number, h: number, flare: number, ha: number, tone: number, down = false) => {
    const f = (y: number) => (down ? h - y : y), wall: [number, number][] = [[0, f(0.012)], [r * 0.72, f(0)], [r * 0.8, f(0.03)], [r * (0.9 + flare * 0.3), f(h * 0.5)], [r * (1 + flare), f(h)]];
    const hy = f(h * 0.52), c = Math.cos(ha), sn = Math.sin(ha), handle = tube(path((t) => { const a = -Math.PI / 2 + t * Math.PI, d = r * 0.92 + Math.cos(a) * r * 0.62; return [d * c, hy + Math.sin(a) * h * 0.3, d * sn] as V; }, 20), 0.018);
    return (a: V, b: V = a) => {
      const put = (sh: Shape, mat: Parameters<Scene['add']>[1], y = 0) => s.add(sh, mat).at(P(a[0], a[1] + y, a[2]), TIP, K).then(P(b[0], b[1] + y, b[2]), TIP);
      put(revolve(wall), { tone, shade: 1.2, density: 3.4 });
      put(handle, { tone, shade: 1, density: 4 });
      put(torus(r * (1 + flare), 0.008), { tone: 0.05, density: 7 }, f(h));
      put(torus(r * (0.9 + flare * 0.3) + 0.002, 0.012), { tone: 0.08, density: 5 }, f(h * 0.5)); // one painted band
      if (down) put(disc(r * 0.72), { tone: tone - 0.25, shade: 0.4, density: 7 }, h); // its foot, uppermost
      return put;
    };
  };
  // steam: two thin wavering threads above a warm cup (`grow`: none in pose A, full in pose B)
  const steam = (x: number, z: number, y: number, k: number, grow = false) => { for (const m of [-1, 1]) s.add(tube(path((t) => [m * 0.035 + 0.035 * Math.sin(t * 7 + m + k) * (0.4 + t), t * 0.42, 0] as V, 30), 0.003), { tone: 0.45, density: grow ? 17000 : 7 }).at(P(x, y + 0.03, z), TIP, grow ? 0.02 * K : K).then(P(x + 0.02 * m, y + 0.07, z), TIP, K); };
  const TOP = 0.02;
  // three cups in use, each of its own make, standing close; the tea in them is dark
  const set: [number, number, number, number, number, number, number][] = [[-0.74, -0.2, 0.17, 0.34, 0.05, 2.6, 0.4], [-0.4, 0.24, 0.12, 0.19, 0.2, 0.9, 0.6], [-0.14, -0.22, 0.19, 0.25, 0.25, 4.4, 0.5]]; // x, z, r, h, flare, handle angle, tone
  set.forEach(([x, z, r, h, fl, ha, tone], i) => {
    cup(r, h, fl, ha, tone)([x, TOP, z])(disc(r * (0.93 + fl)), { tone: 0.08, shade: 0.2, density: 5 }, h * 0.86);
    steam(x, z, h, i);
  });
  // the cup that was away: it stood empty off the tray, and comes back to the place kept for it; the clay
  // point of the picture is the warm tea that fills it
  const HOME: V = [0.2, TOP, 0.2], AWAY: V = [1.08, -0.02, 0.28];
  cup(0.16, 0.3, 0.12, 0.2, 0.2)(AWAY, HOME);
  s.add(disc(0.165), { glow: true, density: 900 }).at(P(AWAY[0], AWAY[1] + 0.26, AWAY[2]), TIP, 0.1 * K).then(P(HOME[0], HOME[1] + 0.26, HOME[2]), TIP, K);
  steam(HOME[0], HOME[2], 0.3, 5, true);
  // and one cup still turned over at the corner, waiting
  cup(0.15, 0.26, 0.1, 5.4, 0.5, true)([0.58, TOP, -0.28]);
}
