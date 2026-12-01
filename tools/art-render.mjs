// Preview a paper's dot sculpture without a browser.
// Usage (from the project root):  node tools/art-render.mjs j16 [j9 ...]
// Writes tools/out/<id>.png: pose A on the left, pose B on the right, drawn the way the site draws it
// (same camera, same ink colours). Needs Node 24+ (it runs the TypeScript scene files directly).
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const ids = process.argv.slice(2);
if (!ids.length) { console.error('usage: node tools/art-render.mjs <paper id> [more ids]'); process.exit(1); }
const { Scene } = await import(pathToFileURL(resolve('src/art/kit.ts')).href);
mkdirSync('tools/out', { recursive: true });

const W = 760, H = 475, GAP = 12, N = 150000;
const GROUND = { paper: [244, 238, 226], camel: [217, 195, 165], green: [29, 61, 50] };
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function ink(tone, dark) {
  if (tone > 1.5) return dark ? [237, 168, 128] : [181, 113, 79]; // glow
  if (dark) return mix([245, 237, 222], [217, 194, 166], tone);
  return mix(mix([19, 47, 38], [84, 122, 105], smooth(0, 0.55, tone)), [189, 158, 125], smooth(0.5, 1, tone));
}
function crc32(buf) {
  let c, crc = ~0;
  for (let n = 0; n < buf.length; n++) { c = (crc ^ buf[n]) & 255; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crc = (crc >>> 8) ^ c; }
  return ~crc >>> 0;
}
function png(w, h, rgb) {
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) rgb.copy(raw, y * (w * 3 + 1) + 1, y * w * 3, (y + 1) * w * 3);
  const chunk = (type, data) => { const td = Buffer.concat([Buffer.from(type), data]), len = Buffer.alloc(4), crc = Buffer.alloc(4); len.writeUInt32BE(data.length); crc.writeUInt32BE(crc32(td)); return Buffer.concat([len, td, crc]); };
  const head = Buffer.alloc(13); head.writeUInt32BE(w, 0); head.writeUInt32BE(h, 4); head[8] = 8; head[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

for (const id of ids) {
  const mod = await import(pathToFileURL(resolve(`src/art/scenes/${id}.ts`)).href);
  const scene = new Scene(id);
  mod.default(scene);
  if (!scene.idea.he || !scene.idea.en) throw new Error(`${id}: fill s.idea.he and s.idea.en`);
  const cloud = scene.build(N), bg = GROUND[scene.ground];
  const FW = W * 2 + GAP, acc = new Float32Array(FW * H * 4), out = Buffer.alloc(FW * H * 3);
  const yaw = 0.2, pitch = 0.1, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), S = W / 3.5;
  let outside = 0;
  [cloud.a, cloud.b].forEach((pos, pose) => {
    for (let i = 0; i < N; i++) {
      let x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
      if (pose === 0 && (Math.abs(x) > 1.6 || Math.abs(y) > 1)) outside++;
      let q = cy * x + sy * z; z = -sy * x + cy * z; x = q;
      q = cp * y - sp * z; z = sp * y + cp * z; y = q;
      const k = 4.2 / (4.2 - z), px = W / 2 + x * S * k, py = H / 2 - y * S * k;
      const tone = cloud.meta[i * 2], col = ink(tone, cloud.dark);
      const alpha = (tone > 1.5 ? 0.9 : 0.75 * (1 - 0.5 * tone)) * (0.4 + 0.6 * smooth(-1, 0.5, z));
      const x0 = Math.floor(px - 0.5), y0 = Math.floor(py - 0.5), fx = px - 0.5 - x0, fy = py - 0.5 - y0;
      for (const [dx, dy, wgt] of [[0, 0, (1 - fx) * (1 - fy)], [1, 0, fx * (1 - fy)], [0, 1, (1 - fx) * fy], [1, 1, fx * fy]]) {
        const xx = x0 + dx, yy = y0 + dy;
        if (xx < 0 || xx >= W || yy < 0 || yy >= H) continue;
        const o = (yy * FW + xx + pose * (W + GAP)) * 4, a = alpha * wgt * 1.6;
        acc[o] += col[0] * a; acc[o + 1] += col[1] * a; acc[o + 2] += col[2] * a; acc[o + 3] += a;
      }
    }
  });
  for (let p = 0; p < FW * H; p++) {
    const a = acc[p * 4 + 3], cover = 1 - Math.exp(-a), inGap = p % FW >= W && p % FW < W + GAP;
    for (let c = 0; c < 3; c++) out[p * 3 + c] = inGap ? 255 : Math.round(bg[c] * (1 - cover) + (a > 0 ? acc[p * 4 + c] / a : 0) * cover);
  }
  writeFileSync(`tools/out/${id}.png`, png(FW, H, out));
  console.log(`${id}: ${scene.ground} ground, ${(100 * outside / N).toFixed(1)}% of dots outside the frame -> tools/out/${id}.png\n  he: ${scene.idea.he}\n  en: ${scene.idea.en}`);
}
