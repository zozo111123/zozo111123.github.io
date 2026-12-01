// The "latent space": one fixed WebGL canvas behind the whole site. Tens of thousands of dots
// reassemble into a different form for every section (a stippled portrait, a globe, a neural
// network, sound waves...). Sections choose their form with data-shape="<name>" and optionally
// data-shape-at="end|start|center", data-shape-size="<0..2>", data-shape-el="<selector>".
// The pointer pushes the dots and turns the form in 3D. Dark bands flip the dots to light ink.
// Events: listens to "latent:temp" (detail 0..1.5) and "latent:audio" (detail 0..1);
// fires "latent:shape" (detail = shape name) for the HUD.
import { LAND } from './land';
import { Scene } from '../art/kit.ts';

const artLoaders = import.meta.glob('../art/scenes/*.ts');

type Fx = { wave: number; pulse: number; alpha: number; size: number };
type Shape = Fx & {
  pos: Float32Array; // N*3, unit space, y up, +z towards the viewer
  meta: Float32Array; // N*2: tone (0 dark .. 1 light, 2 = glowing marker, -1 = unseen), pulse phase
  yaw?: number; pitch?: number; roll?: number; // resting angles (rad)
  spin?: number; rollSpin?: number; sway?: number; // motion (rad/s, rad/s, rad)
  mouse?: number; // how far the pointer turns the form (rad)
};
type Spot = { el: HTMLElement; name: string; at: string; size: number; slot: HTMLElement | null };

const VERT = `
attribute vec3 aFrom; attribute vec3 aTo; attribute vec2 aMF; attribute vec2 aMT; attribute vec4 aSeed;
uniform vec2 uRes; uniform float uDpr; uniform float uTime; uniform float uMix;
uniform vec3 uF; uniform vec3 uB; uniform vec3 uRot; uniform vec4 uFx; uniform vec4 uFx0;
uniform vec3 uMouse; uniform float uTemp; uniform float uAudio;
varying float vTone; varying float vAlpha; varying float vHot;
vec3 rotate(vec3 p, vec3 r) {
  float c = cos(r.z), s = sin(r.z); p = vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z);
  c = cos(r.x); s = sin(r.x); p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  c = cos(r.y); s = sin(r.y); p = vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
  return p;
}
void main() {
  float t = clamp(uMix * 1.4 - aSeed.x * 0.4, 0.0, 1.0);
  float e = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  vec3 b = aTo;
  b.y += sin(b.x * 5.0 + uTime * 1.4 + b.z * 4.0) * (0.07 + uAudio * 0.24) * uFx.x * exp(-b.x * b.x * 1.1);
  b = rotate(b, uRot);
  vec3 pa = vec3(uF.xy, 0.0) + vec3(aFrom.x, -aFrom.y, aFrom.z) * uF.z;
  vec3 pb = vec3(uB.xy, 0.0) + vec3(b.x, -b.y, b.z) * uB.z;
  vec3 p = mix(pa, pb, e);
  vec2 c = mix(uF.xy, uB.xy, e);
  float mid = sin(e * 3.14159265);
  vec2 d = p.xy - c;
  p.xy += vec2(-d.y, d.x) * 0.3 * mid;
  vec3 n = vec3(sin(aSeed.y * 41.0 + uTime * 0.7), cos(aSeed.z * 37.0 + uTime * 0.6), sin(aSeed.w * 29.0 + uTime * 0.5));
  p += n * (0.35 + 4.0 * uTemp * uTemp + mid * (26.0 + 120.0 * aSeed.y));
  float persp = 1000.0 / (1000.0 - clamp(p.z, -600.0, 600.0));
  p.xy = c + (p.xy - c) * persp;
  vec2 m = p.xy - uMouse.xy; float md = length(m);
  p.xy += (m / max(md, 1.0)) * smoothstep(150.0, 0.0, md) * uMouse.z * (36.0 + 40.0 * uTemp);

  vec2 meta = mix(aMF, aMT, step(0.5, e));
  float mark = step(1.5, meta.x);
  float pulse = pow(max(0.0, cos(6.2831853 * (uTime * 0.11 * (1.0 + uTemp * 0.7) - meta.y))), 42.0) * mix(uFx0.y, uFx.y, e);
  vHot = max(pulse, mark * (0.55 + 0.45 * sin(uTime * 2.2 + aSeed.w * 6.2831853)));
  vTone = clamp(meta.x, 0.0, 1.0);
  float hide = step(meta.x, -0.5); // dots a form does not need rest unseen
  float depth = smoothstep(-1.0, 0.5, p.z / max(mix(uF.z, uB.z, e), 1.0));
  vAlpha = mix(uFx0.z, uFx.z, e) * mix(0.28, 1.0, depth) * mix(1.0, 0.5, vTone * (1.0 - mark)) * (1.0 - hide);
  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);
  gl_PointSize = max(1.0, mix(uFx0.w, uFx.w, e) * (0.75 + aSeed.z * 0.9) * (1.0 + vHot * 0.9 + mark * 0.6) * persp * uDpr);
}`;

const FRAG = `
precision mediump float;
uniform vec2 uBands[8]; uniform float uFDpr; uniform vec2 uFRes; // own names: a uniform shared with the vertex shader must have the same precision
varying float vTone; varying float vAlpha; varying float vHot;
void main() {
  float m = smoothstep(0.5, 0.3, length(gl_PointCoord - 0.5));
  float y = uFRes.y - gl_FragCoord.y / uFDpr;
  float dark = 0.0;
  for (int i = 0; i < 8; i++) dark += step(uBands[i].x, y) * step(y, uBands[i].y);
  dark = min(dark, 1.0);
  vec3 onPaper = mix(vec3(0.075, 0.185, 0.15), vec3(0.33, 0.48, 0.41), smoothstep(0.0, 0.55, vTone));
  onPaper = mix(onPaper, vec3(0.74, 0.62, 0.49), smoothstep(0.5, 1.0, vTone));
  vec3 onGreen = mix(vec3(0.96, 0.93, 0.87), vec3(0.85, 0.76, 0.65), vTone);
  vec3 col = mix(onPaper, onGreen, dark);
  col = mix(col, mix(vec3(0.71, 0.44, 0.31), vec3(0.93, 0.66, 0.5), dark), clamp(vHot, 0.0, 1.0));
  float a = m * min(1.0, vAlpha * (1.0 + vHot * 0.9));
  gl_FragColor = vec4(col * a, a);
}`;

const R = Math.random;
const TAU = Math.PI * 2;
const gauss = () => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(TAU * R());
const quintic = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function blank(n: number, fx: Partial<Shape>): Shape {
  return { pos: new Float32Array(n * 3), meta: new Float32Array(n * 2), wave: 0, pulse: 0.5, alpha: 0.5, size: 1.7, ...fx };
}
const put = (s: Shape, i: number, x: number, y: number, z: number, tone: number, phase = R()) => {
  s.pos[i * 3] = x; s.pos[i * 3 + 1] = y; s.pos[i * 3 + 2] = z;
  s.meta[i * 2] = tone; s.meta[i * 2 + 1] = phase;
};

// ---------- Forms ----------
const makers: Record<string, (n: number) => Shape | Promise<Shape>> = {
  // Nothing visible: for sections that have their own canvas (the paper network)
  rest(n) {
    const s = blank(n, { alpha: 0, pulse: 0, size: 1 });
    for (let i = 0; i < n; i++) put(s, i, gauss() * 0.7, gauss() * 0.5, 0, -1);
    return s;
  },
  // Pure noise: where every page starts, before the first form resolves
  noise(n) {
    const s = blank(n, { alpha: 0.5, pulse: 0.4, size: 1.6 });
    for (let i = 0; i < n; i++) put(s, i, (R() * 2 - 1) * 1.25, (R() * 2 - 1) * 1.25, (R() - 0.5) * 0.5, R());
    return s;
  },
  // Ambient layer for text-heavy sections: a sparse constellation of nodes and links.
  // Most dots rest unseen, so the page stays clean and readable.
  cloud(n) {
    const s = blank(n, { alpha: 0.36, pulse: 1.2, size: 1.45, sway: 0.08, mouse: 0.08 });
    const K = 58, X = 0.92, Y = 0.64;
    const ns = Array.from({ length: K }, () => [(R() * 2 - 1) * X, (R() * 2 - 1) * Y, (R() - 0.5) * 0.5]);
    const links: number[][] = [];
    ns.forEach((a, i) => {
      const near = ns.map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), j]).sort((x, y) => x[0] - y[0]).slice(1, 3);
      for (const [, j] of near) if (!links.some((l) => l[0] === j && l[1] === i)) links.push([i, j, R()]);
    });
    for (let i = 0; i < n; i++) {
      const u = R();
      if (u < 0.66) { put(s, i, (R() * 2 - 1) * X, (R() * 2 - 1) * Y, (R() - 0.5) * 0.5, -1); continue; }
      if (u < 0.73) { const c = ns[(R() * K) | 0]; put(s, i, c[0] + gauss() * 0.007, c[1] + gauss() * 0.007, c[2] + gauss() * 0.007, 0.05); continue; }
      const l = links[(R() * links.length) | 0], a = ns[l[0]], b = ns[l[1]], t = R();
      put(s, i, lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), 0.45, l[2] + t * 0.12);
    }
    return s;
  },
  // The owner's photo as a stipple engraving: more dots where the photo is darker
  async portrait(n) {
    const img = new Image();
    img.src = document.documentElement.dataset.portrait || '/images/portrait.jpg';
    await img.decode();
    const W = 280, H = Math.round((W * img.naturalHeight) / img.naturalWidth);
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const cx = cv.getContext('2d', { willReadFrequently: true })!;
    cx.drawImage(img, 0, 0, W, H);
    const px = cx.getImageData(0, 0, W, H).data;
    const lum = new Float32Array(W * H), cum = new Float32Array(W * H);
    let sum = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const k = y * W + x;
      const l = (0.299 * px[k * 4] + 0.587 * px[k * 4 + 1] + 0.114 * px[k * 4 + 2]) / 255;
      lum[k] = l;
      const r = Math.hypot((x / W - 0.5) * 2, (y / H - 0.5) * 2);
      const vign = Math.min(1, Math.max(0, (1.04 - r) / 0.3));
      sum += Math.pow(Math.min(1, Math.max(0, (0.93 - l) / 0.8)), 1.55) * vign + 0.003 * vign;
      cum[k] = sum;
    }
    const s = blank(n, { alpha: 0.95, pulse: 0.3, size: 1.75, mouse: 0.42, sway: 0.05 });
    for (let i = 0; i < n; i++) {
      const u = R() * sum;
      let lo = 0, hi = W * H - 1;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (cum[mid] < u) lo = mid + 1; else hi = mid; }
      const x = (lo % W) + R(), y = ((lo / W) | 0) + R(), l = lum[lo];
      const nx = (x / W - 0.5) * 2, ny = -(y / H - 0.5) * 2 * (H / W);
      put(s, i, nx, ny, (l - 0.5) * 0.2 + (1 - Math.min(1, nx * nx + ny * ny)) * 0.16, Math.min(1, Math.max(0, l * 1.2 - 0.06)));
    }
    return s;
  },
  // Ring of dots that orbits the portrait slot while the real photo shows through
  halo(n) {
    const s = blank(n, { alpha: 0.75, pulse: 0.55, size: 1.7, rollSpin: 0.22, mouse: 0.25 });
    for (let i = 0; i < n; i++) {
      const a = R() * TAU, r = R() < 0.78 ? 1.2 + gauss() * 0.045 : 1.3 + R() * 0.7;
      put(s, i, Math.cos(a) * r, Math.sin(a) * r, gauss() * 0.05, R() * 0.8, a / TAU);
    }
    return s;
  },
  // Dotted Earth with glowing markers where the talks were given
  globe(n) {
    const bin = atob(LAND), L = bin.length / 3;
    const xyz = (lon: number, lat: number, r = 1) => {
      const a = (lon * Math.PI) / 180, b = (lat * Math.PI) / 180;
      return [Math.cos(b) * Math.sin(a) * r, Math.sin(b) * r, Math.cos(b) * Math.cos(a) * r];
    };
    const cities = [[34.99, 32.79], [35.21, 31.77], [34.78, 32.08], [-0.13, 51.5], [7.59, 47.56], [19.04, 47.5], [-58.38, -34.6], [2.17, 41.39], [-74, 40.71], [6.64, 49.75], [2.35, 48.86], [12.5, 41.9], [14.42, 50.09], [-9.14, 38.72], [24.1, 56.95], [18.07, 59.33], [-99.13, 19.43], [-97.74, 30.27], [-106.65, 35.08]];
    const s = blank(n, { alpha: 0.5, pulse: 0.5, size: 1.7, spin: 0.07, yaw: -0.5, pitch: 0.34, mouse: 0.5 });
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const u = R();
      if (u < 0.3) { put(s, i, gauss(), gauss(), gauss(), -1); continue; }
      if (u < 0.322) {
        const c = cities[(R() * cities.length) | 0];
        const p = xyz(c[0] + gauss() * 0.3, c[1] + gauss() * 0.3, 1.012);
        put(s, i, p[0], p[1], p[2], 2);
      } else if (u < 0.8) {
        const k = ((R() * L) | 0) * 3;
        const lon = (((bin.charCodeAt(k) << 8) | bin.charCodeAt(k + 1)) / 65535) * 360 - 180;
        const lat = (bin.charCodeAt(k + 2) / 255) * 180 - 90;
        const p = xyz(lon + gauss() * 0.45, lat + gauss() * 0.45);
        put(s, i, p[0], p[1], p[2], 0.08 + R() * 0.3);
      } else {
        const j = (R() * 5200) | 0, y = 1 - (2 * (j + 0.5)) / 5200, r = Math.sqrt(1 - y * y);
        put(s, i, Math.cos(j * golden) * r, y, Math.sin(j * golden) * r, 0.92);
      }
    }
    return s;
  },
  // A small neural network: layers of nodes, signals travel along the links
  network(n) {
    const s = blank(n, { alpha: 0.46, pulse: 0.9, size: 1.45, sway: 0.32, pitch: 0.1, mouse: 0.5 });
    const counts = [4, 6, 8, 6, 3];
    const nodes = counts.map((c, l) => Array.from({ length: c }, (_, k) => [-0.95 + l * 0.475, c === 1 ? 0 : -0.78 + (k * 1.56) / (c - 1), gauss() * 0.16]));
    const edges: number[][][] = [];
    for (let l = 0; l < nodes.length - 1; l++) for (const a of nodes[l]) for (const b of nodes[l + 1]) edges.push([a, b, [R()]]);
    const flat = nodes.flat();
    for (let i = 0; i < n; i++) {
      const u = R();
      if (u < 0.2) { put(s, i, gauss() * 0.6, gauss() * 0.5, gauss() * 0.2, -1); continue; }
      if (u < 0.42) {
        const p = flat[(R() * flat.length) | 0];
        put(s, i, p[0] + gauss() * 0.024, p[1] + gauss() * 0.024, p[2] + gauss() * 0.024, 0.04);
      } else {
        const [a, b, o] = edges[(R() * edges.length) | 0], t = R();
        put(s, i, lerp(a[0], b[0], t) + gauss() * 0.004, lerp(a[1], b[1], t) + gauss() * 0.004, lerp(a[2], b[2], t), 0.5, o[0] + t * 0.12);
      }
    }
    return s;
  },
  // Ridgelines of sound; they move on their own and jump when a song plays
  wave(n) {
    const rows = 24;
    const s = blank(n, { wave: 1, alpha: 0.42, pulse: 0.25, size: 1.4, pitch: 0.42, sway: 0.12, mouse: 0.25 });
    for (let i = 0; i < n; i++) {
      if (R() < 0.3) { put(s, i, gauss(), gauss() * 0.5, gauss() * 0.3, -1); continue; }
      const r = (R() * rows) | 0;
      put(s, i, (R() * 2 - 1) * 1.55, -0.72 + (r * 1.44) / (rows - 1), (r / (rows - 1) - 0.5) * 0.9, 0.1 + (r / rows) * 0.55);
    }
    return s;
  },
  // Spiral galaxy; every glowing marker stands for a paper
  galaxy(n) {
    const s = blank(n, { alpha: 0.56, pulse: 0.6, size: 1.6, spin: 0.05, pitch: 1.02, roll: 0.3, mouse: 0.3 });
    const stars = Array.from({ length: 104 }, () => { const r = 0.12 + Math.pow(R(), 0.7) * 0.85; return [r, ((R() * 3) | 0) * (TAU / 3) + r * 4.4 + gauss() * 0.12]; });
    for (let i = 0; i < n; i++) {
      const u = R();
      if (u < 0.2) { put(s, i, gauss() * 0.5, gauss() * 0.1, gauss() * 0.5, -1); continue; }
      if (u < 0.222) { const st = stars[(R() * stars.length) | 0]; put(s, i, Math.cos(st[1]) * st[0] + gauss() * 0.006, gauss() * 0.006, Math.sin(st[1]) * st[0] + gauss() * 0.006, 2); continue; }
      if (u < 0.32) { put(s, i, gauss() * 0.09, gauss() * 0.06, gauss() * 0.09, 0.85); continue; }
      const r = Math.pow(R(), 0.62), a = ((R() * 3) | 0) * (TAU / 3) + r * 4.4 + gauss() * 0.26 * (1.15 - r);
      put(s, i, Math.cos(a) * r, gauss() * 0.03 * (1.2 - r), Math.sin(a) * r, 0.08 + R() * 0.5);
    }
    return s;
  },
  // Broadcast: rings that light up from the centre outwards
  rings(n) {
    const s = blank(n, { alpha: 0.5, pulse: 1.7, size: 1.6, pitch: 1.0, roll: 0.22, sway: 0.2, mouse: 0.3 });
    for (let i = 0; i < n; i++) {
      if (R() < 0.02) { put(s, i, gauss() * 0.02, gauss() * 0.02, gauss() * 0.02, 2); continue; }
      const k = (R() * 9) | 0, r = 0.14 + k * 0.105 + gauss() * 0.004, a = R() * TAU;
      put(s, i, Math.cos(a) * r, gauss() * 0.004, Math.sin(a) * r, 0.08 + k * 0.07, (k * 0.22) % 1);
    }
    return s;
  },
  // A lattice of weights
  lattice(n) {
    const G = 6, s = blank(n, { alpha: 0.46, pulse: 1.1, size: 1.45, spin: 0.09, pitch: 0.5, roll: 0.12, mouse: 0.4 });
    const g = () => -0.8 + (((R() * G) | 0) * 1.6) / (G - 1);
    for (let i = 0; i < n; i++) {
      if (R() < 0.22) { put(s, i, g() + gauss() * 0.012, g() + gauss() * 0.012, g() + gauss() * 0.012, 0.04); continue; }
      const p = [g(), g(), g()], ax = (R() * 3) | 0, t = R();
      const o = (p[(ax + 1) % 3] * 7.3 + p[(ax + 2) % 3] * 3.1 + ax * 0.37 + 9) % 1;
      p[ax] = -0.8 + t * 1.6;
      put(s, i, p[0], p[1], p[2], 0.42, o + t * 0.12);
    }
    return s;
  },
  // The site's twelve-ray star
  star(n) {
    const s = blank(n, { alpha: 0.5, pulse: 0.7, size: 1.7, rollSpin: 0.045, mouse: 0.2 });
    for (let i = 0; i < n; i++) {
      const a = R() * TAU, edge = 0.34 + 0.66 * Math.pow(Math.abs(Math.cos(a * 6)), 2.6), r = Math.sqrt(R()) * edge;
      put(s, i, Math.cos(a) * r, Math.sin(a) * r, gauss() * 0.03, 0.25 + R() * 0.6, r * 0.5);
    }
    return s;
  },
};

// A paper's dot sculpture (src/art/scenes/<id>.ts) as a form for the background
async function artShape(id: string, n: number): Promise<Shape> {
  const load = artLoaders[`../art/scenes/${id}.ts`];
  if (!load) return makers.cloud(n) as Shape;
  const mod = (await load()) as { default: (s: Scene) => void };
  const scene = new Scene(id);
  mod.default(scene);
  const c = scene.build(n);
  return { pos: c.a.map((v) => v * 0.6), meta: c.meta, wave: 0, pulse: 0.3, alpha: 0.92, size: 1.6, yaw: 0.2, pitch: 0.1, sway: 0.22, mouse: 0.5 };
}

export function startLatent(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, powerPreference: 'high-performance' });
  if (!gl) return false;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rtl = document.documentElement.dir === 'rtl';
  const small = Math.min(innerWidth, innerHeight) < 700;
  const N = small ? 18000 : (navigator.hardwareConcurrency || 4) >= 8 ? 64000 : 40000;

  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error('latent shader: ' + gl.getShaderInfoLog(sh));
    return sh;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('latent program: ' + gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  const U = (name: string) => gl.getUniformLocation(prog, name);
  const u = { res: U('uRes'), dpr: U('uDpr'), time: U('uTime'), mix: U('uMix'), F: U('uF'), B: U('uB'), rot: U('uRot'), fx: U('uFx'), fx0: U('uFx0'), mouse: U('uMouse'), temp: U('uTemp'), audio: U('uAudio'), bands: U('uBands[0]'), fres: U('uFRes'), fdpr: U('uFDpr') };
  const buffer = (name: string, size: number, data: Float32Array, usage: number) => {
    const b = gl.createBuffer()!, loc = gl.getAttribLocation(prog, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, usage);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    return b;
  };
  const upload = (b: WebGLBuffer, data: Float32Array) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data); };
  const seed = new Float32Array(N * 4).map(() => R());
  buffer('aSeed', 4, seed, gl.STATIC_DRAW);
  let from = new Float32Array(N * 3), metaFrom = new Float32Array(N * 2);
  const bFrom = buffer('aFrom', 3, from, gl.DYNAMIC_DRAW), bTo = buffer('aTo', 3, from, gl.DYNAMIC_DRAW);
  const bMF = buffer('aMF', 2, metaFrom, gl.DYNAMIC_DRAW), bMT = buffer('aMT', 2, metaFrom, gl.DYNAMIC_DRAW);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  // ---------- State ----------
  let vw = 1, vh = 1, dpr = 1;
  const cache = new Map<string, Shape>();
  const fxOf = (s: Shape): number[] => [s.wave, s.pulse, s.alpha, s.size];
  let to: Shape, name = 'noise', wanted = 'noise', token = 0;
  let F = [0, 0, 1], B = [0, 0, 1], rot = [0, 0, 0], fx0 = [0, 0.4, 0, 1.6], fx = fx0;
  let mix = 1, t0 = 0, dur = 1;
  let spot: Spot | null = null, hover: Spot | null = null;
  let temp = Number(document.documentElement.dataset.temp ?? 0.7), audio = 0, audioTarget = 0;
  const mouse = { x: -999, y: -999, nx: 0, ny: 0, on: 0, target: 0, sx: 0, sy: 0 };
  let clock = 0, last = 0, raf = 0, dirty = true;

  const spots: Spot[] = [...document.querySelectorAll<HTMLElement>('[data-shape]')].map((el) => ({
    el, name: el.dataset.shape!, at: el.dataset.shapeAt || 'end', size: Number(el.dataset.shapeSize || 0.8),
    slot: el.dataset.shapeEl ? el.querySelector<HTMLElement>(el.dataset.shapeEl) : null,
  }));
  const bands = [...document.querySelectorAll<HTMLElement>('.band--green, .ftr')];
  const bandData = new Float32Array(16);

  function frameOf(sp: Spot | null): number[] {
    if (sp?.slot) { const r = sp.slot.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width / 2]; }
    const at = sp?.at ?? 'center', size = sp?.size ?? 1.7, narrow = vw < 820;
    const side = at === 'center' || narrow ? 0.5 : (at === 'end') !== rtl ? 0.79 : 0.21;
    return [vw * side, vh * (narrow ? 0.46 : 0.52), size * Math.min(vw, vh * 1.1) * 0.5];
  }
  function angles(s: Shape): number[] {
    const m = s.mouse ?? 0;
    return [(s.yaw ?? 0) + (s.spin ?? 0) * clock + Math.sin(clock * 0.31) * (s.sway ?? 0) + mouse.sx * m, (s.pitch ?? 0) + mouse.sy * m * 0.6, (s.roll ?? 0) + (s.rollSpin ?? 0) * clock];
  }

  // Freeze where every dot is right now, so the next form can start from there
  function bake() {
    const eg = quintic(mix), nF = [lerp(F[0], B[0], eg), lerp(F[1], B[1], eg), lerp(F[2], B[2], eg)];
    const [ya, pi, ro] = rot, cy = Math.cos(ya), sy = Math.sin(ya), cp = Math.cos(pi), sp = Math.sin(pi), cr = Math.cos(ro), sr = Math.sin(ro);
    const out = new Float32Array(N * 3), mo = new Float32Array(N * 2), tp = to.pos, tm = to.meta;
    for (let i = 0; i < N; i++) {
      const t = Math.min(1, Math.max(0, mix * 1.4 - seed[i * 4] * 0.4)), e = quintic(t), k = i * 3;
      let x = tp[k], y = tp[k + 1], z = tp[k + 2], q = cr * x - sr * y;
      y = sr * x + cr * y; x = q;
      q = cy * x + sy * z; z = -sy * x + cy * z; x = q;
      q = cp * y - sp * z; z = sp * y + cp * z; y = q;
      const px = lerp(F[0] + from[k] * F[2], B[0] + x * B[2], e), py = lerp(F[1] - from[k + 1] * F[2], B[1] - y * B[2], e), pz = lerp(from[k + 2] * F[2], z * B[2], e);
      out[k] = (px - nF[0]) / nF[2]; out[k + 1] = -(py - nF[1]) / nF[2]; out[k + 2] = pz / nF[2];
      const src = e >= 0.5 ? tm : metaFrom;
      mo[i * 2] = src[i * 2]; mo[i * 2 + 1] = src[i * 2 + 1];
    }
    from = out; metaFrom = mo; F = nF;
    fx0 = fx0.map((v, i) => lerp(v, fx[i], eg));
    upload(bFrom, from); upload(bMF, metaFrom);
  }

  async function go(next: string, ms = 1900) {
    if (next === wanted) return;
    wanted = next;
    const my = ++token;
    let s = cache.get(next);
    if (!s) { s = await (next.startsWith('art:') ? artShape(next.slice(4), N) : makers[next](N)); cache.set(next, s); }
    if (my !== token) return; // a newer request won while this one was loading
    bake();
    to = s; name = next; fx = fxOf(s);
    upload(bTo, s.pos); upload(bMT, s.meta);
    mix = still ? 1 : 0; t0 = -1; dur = ms;
    dirty = true;
    dispatchEvent(new CustomEvent('latent:shape', { detail: next }));
    kick();
  }

  function pick() {
    let best: Spot | null = spots[0] ?? null;
    for (const s of spots) if (s.el.getBoundingClientRect().top <= vh * 0.58) best = s;
    spot = best;
    const active = hover ?? spot;
    void go(active ? active.name : 'rest');
  }

  function resize() {
    dpr = Math.min(2, devicePixelRatio || 1);
    vw = document.documentElement.clientWidth; vh = innerHeight;
    canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    dirty = true;
  }

  function draw(now: number) {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    if (!still) clock += dt;
    if (t0 < 0) t0 = now; // a morph starts on the first frame after go()
    mix = still ? 1 : Math.min(1, (now - t0) / dur);
    mouse.on += (mouse.target - mouse.on) * 0.08;
    mouse.sx += (mouse.nx - mouse.sx) * 0.06; mouse.sy += (mouse.ny - mouse.sy) * 0.06;
    audio += (audioTarget - audio) * 0.25;
    B = frameOf(hover ?? spot);
    rot = angles(to);
    let nb = 0;
    bandData.fill(-1);
    for (const el of bands) {
      const r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh && nb < 8) { bandData[nb * 2] = r.top; bandData[nb * 2 + 1] = r.bottom; nb++; }
    }
    gl.uniform2f(u.res, vw, vh); gl.uniform1f(u.dpr, dpr); gl.uniform2f(u.fres, vw, vh); gl.uniform1f(u.fdpr, dpr); gl.uniform1f(u.time, clock); gl.uniform1f(u.mix, mix);
    gl.uniform3f(u.F, F[0], F[1], F[2]); gl.uniform3f(u.B, B[0], B[1], B[2]); gl.uniform3f(u.rot, rot[0], rot[1], rot[2]);
    gl.uniform4f(u.fx, fx[0], fx[1], fx[2], fx[3]); gl.uniform4f(u.fx0, fx0[0], fx0[1], fx0[2], fx0[3]);
    gl.uniform3f(u.mouse, mouse.x, mouse.y, still ? 0 : mouse.on); gl.uniform1f(u.temp, still ? 0 : temp); gl.uniform1f(u.audio, audio);
    gl.uniform2fv(u.bands, bandData);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, N);
  }

  function loop(now: number) {
    raf = 0;
    if (document.hidden) return;
    draw(now);
    if (!still || dirty) { dirty = false; if (!still) raf = requestAnimationFrame(loop); }
  }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }

  // ---------- Boot: start as noise, then resolve into the first form ----------
  resize();
  to = makers.noise(N) as Shape;
  cache.set('noise', to);
  fx = fxOf(to); fx0 = fx;
  B = F = [vw / 2, vh / 2, Math.max(vw, vh) * 0.62];
  from = to.pos.slice(); metaFrom = to.meta.slice();
  upload(bFrom, from); upload(bTo, to.pos); upload(bMF, metaFrom); upload(bMT, to.meta);
  {
    let best: Spot | null = spots[0] ?? null;
    for (const s of spots) if (s.el.getBoundingClientRect().top <= vh * 0.58) best = s;
    spot = best;
    void go(spot ? spot.name : 'rest', 2600);
  }
  kick();

  addEventListener('resize', () => { resize(); pick(); kick(); });
  addEventListener('scroll', () => { pick(); if (still) { dirty = true; kick(); } }, { passive: true });
  document.addEventListener('visibilitychange', () => { last = 0; kick(); });
  if (!still) {
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.target = 1;
      mouse.nx = e.clientX / vw - 0.5; mouse.ny = e.clientY / vh - 0.5;
    }, { passive: true });
    document.addEventListener('pointerleave', () => { mouse.target = 0; });
  }
  addEventListener('latent:temp', (e) => { temp = Number((e as CustomEvent).detail); });
  addEventListener('latent:audio', (e) => { audioTarget = Number((e as CustomEvent).detail); });

  // A slot marked data-shape-hover="<name>" swaps the form while the pointer is on it (portrait -> halo)
  for (const s of spots) {
    const alt = s.slot?.dataset.shapeHover;
    if (!alt || !s.slot) continue;
    const on = () => { hover = { ...s, name: alt }; s.slot!.classList.add('is-open'); pick(); };
    const off = () => { hover = null; s.slot!.classList.remove('is-open'); pick(); };
    s.slot.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') on(); });
    s.slot.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') off(); });
    s.slot.addEventListener('click', () => (hover ? off() : on()));
  }
  return true;
}
