// Dot-sculpture kit. Every paper's picture is a small 3D scene described in code
// (src/art/scenes/<paper id>.ts) and drawn with tens to hundreds of thousands of dots, like an engraving.
// A scene is built from solid shapes; the kit scatters dots over their surfaces, shades them with one
// light (darker where the surface turns away, and denser there too) and returns two poses of the same
// dots, A and B, so the picture can move: the renderer glides A -> B -> A in a loop.
//
// Stage: x from -1.6 (left) to 1.6 (right), y from -1 (bottom) to 1 (top), z from -1 (far) to 1 (near).
// Keep the important things inside x -1.35..1.35, y -0.85..0.85. Pure maths only: no DOM, no Math.random
// (use the scene's own s.rand() so the picture is the same on every visit).
//
// Scene file:
//   import { type Scene, cylinder, sphere, tube } from '../kit.ts';   // keep the .ts: the preview tool runs scenes in plain Node
//   export default function (s: Scene) {
//     s.ground = 'paper';                               // 'paper' (cream), 'camel' or 'green' (dark; dots turn light)
//     s.idea = { he: '...', en: '...' };                // one or two plain sentences: the paper's point, and what the picture shows
//     s.add(cylinder(0.4, 0.9), { tone: 0.3 }).at([-1, 0, 0], [0, 0, 0.2]).then([-1, 0.1, 0]);
//   }
// .at(position, [yaw, pitch, roll] in radians, scale) places a shape (pose A and B);
// .then(position, rotation?, scale?) gives pose B only, so the shape moves between the two.
// Material: tone 0 (darkest ink) .. 1 (lightest), shade 0..1 (how much the light changes the tone),
// glow true (a clay-coloured, softly pulsing accent: use it for ONE small thing), density (relative
// number of dots, default 1), rough (surface roughness in stage units, e.g. 0.01 for torn paper).

export type V = [number, number, number];
export type Rng = () => number;
export type Sample = { p: V; n: V };
export interface Shape { area: number; sample(r: Rng): Sample; twoSided?: boolean }
export interface Mat { tone?: number; shade?: number; glow?: boolean; density?: number; rough?: number }
type Pose = { move: V; rot: V; scale: number };
type Part = { shape: Shape; mat: Mat; a: Pose; b: Pose };
export type Cloud = { n: number; a: Float32Array; b: Float32Array; meta: Float32Array; dark: boolean; ground: string };

export const TAU = Math.PI * 2;
const norm = (v: V): V => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const gauss = (r: Rng) => Math.sqrt(-2 * Math.log(1 - r() * 0.999999)) * Math.cos(TAU * r());
/** Rotate by roll (around z), then pitch (around x), then yaw (around y). */
export function rotate(p: V, [yaw, pitch, roll]: V): V {
  let [x, y, z] = p, c = Math.cos(roll), s = Math.sin(roll), q = c * x - s * y;
  y = s * x + c * y; x = q;
  c = Math.cos(pitch); s = Math.sin(pitch); q = c * y - s * z; z = s * y + c * z; y = q;
  c = Math.cos(yaw); s = Math.sin(yaw); q = c * x + s * z; z = -s * x + c * z; x = q;
  return [x, y, z];
}
export function rng(seed: string): Rng {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = (h ^ (h >>> 16)) >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---------------- Shapes (all centred on the origin, "up" is +y) ----------------
export function sphere(r = 1): Shape {
  return { area: 4 * Math.PI * r * r, sample(g) { const y = 2 * g() - 1, a = TAU * g(), s = Math.sqrt(1 - y * y), d: V = [s * Math.cos(a), y, s * Math.sin(a)]; return { p: [d[0] * r, d[1] * r, d[2] * r], n: d }; } };
}
export function ellipsoid(rx: number, ry: number, rz: number): Shape {
  const sp = sphere(1), e = 1.6;
  return { area: 4 * Math.PI * Math.pow((Math.pow(rx * ry, e) + Math.pow(rx * rz, e) + Math.pow(ry * rz, e)) / 3, 1 / e), sample(g) { const d = sp.sample(g).n; return { p: [d[0] * rx, d[1] * ry, d[2] * rz], n: norm([d[0] / rx, d[1] / ry, d[2] / rz]) }; } };
}
/** Cylinder standing on the y axis. caps = closed ends. */
export function cylinder(r: number, h: number, caps = true): Shape {
  const side = TAU * r * h, cap = caps ? Math.PI * r * r : 0;
  return { area: side + 2 * cap, sample(g) {
    const a = TAU * g();
    if (g() * (side + 2 * cap) < side) return { p: [r * Math.cos(a), (g() - 0.5) * h, r * Math.sin(a)], n: [Math.cos(a), 0, Math.sin(a)] };
    const q = r * Math.sqrt(g()), top = g() < 0.5 ? 1 : -1;
    return { p: [q * Math.cos(a), (top * h) / 2, q * Math.sin(a)], n: [0, top, 0] };
  } };
}
/** Cone or cut cone on the y axis: radius r0 at the bottom, r1 at the top. */
export function cone(r0: number, r1: number, h: number): Shape {
  const slant = Math.hypot(h, r0 - r1);
  return { area: Math.PI * (r0 + r1) * slant, twoSided: true, sample(g) {
    const u = g(), t = Math.abs(r1 - r0) < 1e-6 ? u : (Math.sqrt(r0 * r0 + u * (r1 * r1 - r0 * r0)) - r0) / (r1 - r0), r = r0 + (r1 - r0) * t, a = TAU * g();
    return { p: [r * Math.cos(a), (t - 0.5) * h, r * Math.sin(a)], n: norm([Math.cos(a) * h, r0 - r1, Math.sin(a) * h]) };
  } };
}
export function box(w: number, h: number, d: number): Shape {
  const A = [w * h, w * h, w * d, w * d, h * d, h * d], total = A.reduce((x, y) => x + y, 0);
  return { area: total, sample(g) {
    let k = g() * total, f = 0;
    while (f < 5 && k > A[f]) k -= A[f++];
    const u = g() - 0.5, v = g() - 0.5, s = f % 2 ? -1 : 1;
    if (f < 2) return { p: [u * w, v * h, (s * d) / 2], n: [0, 0, s] };
    if (f < 4) return { p: [u * w, (s * h) / 2, v * d], n: [0, s, 0] };
    return { p: [(s * w) / 2, u * h, v * d], n: [s, 0, 0] };
  } };
}
/** Flat disc lying in the xz plane (facing up). ring(r0, r1) has a hole. */
export function ring(r0: number, r1: number): Shape {
  return { area: Math.PI * (r1 * r1 - r0 * r0), twoSided: true, sample(g) { const q = Math.sqrt(r0 * r0 + g() * (r1 * r1 - r0 * r0)), a = TAU * g(); return { p: [q * Math.cos(a), 0, q * Math.sin(a)], n: [0, 1, 0] }; } };
}
export const disc = (r: number) => ring(0, r);
/** Flat rectangle standing in the xy plane (facing the viewer). */
export function rect(w: number, h: number): Shape {
  return { area: w * h, twoSided: true, sample(g) { return { p: [(g() - 0.5) * w, (g() - 0.5) * h, 0], n: [0, 0, 1] }; } };
}
/** Doughnut around the y axis: R = ring radius, r = thickness radius. */
export function torus(R: number, r: number): Shape {
  return { area: 4 * Math.PI * Math.PI * R * r, sample(g) {
    let v = 0;
    do v = TAU * g(); while (g() > (R + r * Math.cos(v)) / (R + r));
    const u = TAU * g(), q = R + r * Math.cos(v);
    return { p: [q * Math.cos(u), r * Math.sin(v), q * Math.sin(u)], n: [Math.cos(v) * Math.cos(u), Math.sin(v), Math.cos(v) * Math.sin(u)] };
  } };
}
/** Round tube along a path of points (strings, wires, bars, stems). */
export function tube(pts: V[], r: number): Shape {
  const len = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1], p[2] - pts[i][2])), total = len.reduce((x, y) => x + y, 0);
  return { area: Math.max(TAU * r, 0.02) * total, sample(g) {
    let k = g() * total, i = 0;
    while (i < len.length - 1 && k > len[i]) k -= len[i++];
    const a = pts[i], b = pts[i + 1], t = len[i] ? k / len[i] : 0, d = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
    const u = norm(cross(d, Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), v = cross(d, u), ang = TAU * g(), n: V = [u[0] * Math.cos(ang) + v[0] * Math.sin(ang), u[1] * Math.cos(ang) + v[1] * Math.sin(ang), u[2] * Math.cos(ang) + v[2] * Math.sin(ang)];
    return { p: [a[0] + (b[0] - a[0]) * t + n[0] * r, a[1] + (b[1] - a[1]) * t + n[1] * r, a[2] + (b[2] - a[2]) * t + n[2] * r], n };
  } };
}
/** Surface of revolution around the y axis from a profile of [radius, y] points (vases, bells, bottles, domes, cups). */
export function revolve(profile: [number, number][]): Shape {
  const seg = profile.slice(1).map((q, i) => { const p = profile[i], slant = Math.hypot(q[0] - p[0], q[1] - p[1]); return { p, q, area: Math.PI * (p[0] + q[0]) * slant }; });
  const total = seg.reduce((x, s) => x + s.area, 0);
  return { area: total, twoSided: true, sample(g) {
    let k = g() * total, i = 0;
    while (i < seg.length - 1 && k > seg[i].area) k -= seg[i++].area;
    const { p, q } = seg[i], u = g(), t = Math.abs(q[0] - p[0]) < 1e-6 ? u : (Math.sqrt(p[0] * p[0] + u * (q[0] * q[0] - p[0] * p[0])) - p[0]) / (q[0] - p[0]), r = p[0] + (q[0] - p[0]) * t, a = TAU * g();
    return { p: [r * Math.cos(a), p[1] + (q[1] - p[1]) * t, r * Math.sin(a)], n: norm([Math.cos(a) * (q[1] - p[1]), p[0] - q[0], Math.sin(a) * (q[1] - p[1])]) };
  } };
}
/** A flat outline (polygon of [x, y] points, any shape, not self-crossing) given thickness along z: silhouettes, leaves, keys, houses. */
export function extrude(poly: [number, number][], depth: number): Shape {
  const n = poly.length, edges = poly.map((p, i) => { const q = poly[(i + 1) % n]; return { p, q, len: Math.hypot(q[0] - p[0], q[1] - p[1]) }; });
  const signed = poly.reduce((s, p, i) => { const q = poly[(i + 1) % n]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2, face = Math.abs(signed), wall = edges.reduce((s, e) => s + e.len, 0) * depth;
  const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const inside = (x: number, y: number) => { let c = false; for (let i = 0, j = n - 1; i < n; j = i++) { const a = poly[i], b = poly[j]; if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  return { area: 2 * face + wall, twoSided: true, sample(g) {
    if (g() * (2 * face + wall) < 2 * face) {
      let x = 0, y = 0, tries = 0;
      do { x = x0 + g() * (x1 - x0); y = y0 + g() * (y1 - y0); } while (!inside(x, y) && ++tries < 60);
      const s = g() < 0.5 ? 1 : -1;
      return { p: [x, y, (s * depth) / 2], n: [0, 0, s] };
    }
    let k = g() * (wall / depth), i = 0;
    while (i < n - 1 && k > edges[i].len) k -= edges[i++].len;
    const e = edges[i], t = e.len ? k / e.len : 0, sgn = signed > 0 ? 1 : -1;
    return { p: [e.p[0] + (e.q[0] - e.p[0]) * t, e.p[1] + (e.q[1] - e.p[1]) * t, (g() - 0.5) * depth], n: norm([(e.q[1] - e.p[1]) * sgn, -(e.q[0] - e.p[0]) * sgn, 0]) };
  } };
}
/** A sheet lying in the xz plane, w wide and d deep; height(x, z) lifts it into hills, waves or folds. */
export function sheet(w: number, d: number, height: (x: number, z: number) => number = () => 0): Shape {
  return { area: w * d, twoSided: true, sample(g) {
    const x = (g() - 0.5) * w, z = (g() - 0.5) * d, e = 0.01, y = height(x, z);
    return { p: [x, y, z], n: norm([-(height(x + e, z) - y) / e, 1, -(height(x, z + e) - y) / e]) };
  } };
}
/** A soft cloud of loose dots (dust, mist, a swarm): sizes are the spread along each axis. */
export function dust(rx: number, ry: number, rz: number): Shape {
  const sp = sphere(1);
  return { area: 4 * (rx * ry + rx * rz + ry * rz), sample(g) { return { p: [gauss(g) * rx, gauss(g) * ry, gauss(g) * rz], n: sp.sample(g).n }; } };
}

/** Any solid made of flat triangles (crystals, pyramids, origami, paper planes, roofs). Each triangle is three points. */
export function mesh(tris: V[][]): Shape {
  const f = tris.map(([p, q, r]) => { const n = cross([q[0] - p[0], q[1] - p[1], q[2] - p[2]], [r[0] - p[0], r[1] - p[1], r[2] - p[2]]); return { p, q, r, n: norm(n), area: Math.hypot(n[0], n[1], n[2]) / 2 }; });
  const total = f.reduce((x, t) => x + t.area, 0);
  return { area: total, twoSided: true, sample(g) {
    let k = g() * total, i = 0;
    while (i < f.length - 1 && k > f[i].area) k -= f[i++].area;
    let u = g(), v = g();
    if (u + v > 1) { u = 1 - u; v = 1 - v; }
    const { p, q, r, n } = f[i];
    return { p: [p[0] + (q[0] - p[0]) * u + (r[0] - p[0]) * v, p[1] + (q[1] - p[1]) * u + (r[1] - p[1]) * v, p[2] + (q[2] - p[2]) * u + (r[2] - p[2]) * v], n };
  } };
}
/** Twenty-faced gem of radius r. */
export function icosahedron(r = 1): Shape {
  const t = (1 + Math.sqrt(5)) / 2, k = r / Math.hypot(1, t);
  const v: V[] = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map((p) => [p[0] * k, p[1] * k, p[2] * k] as V);
  const idx = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  return mesh(idx.map((f) => f.map((i) => v[i])));
}

// ---------------- Path helpers (for tube) ----------------
/** Points of an arc of radius r around the z axis (in the xy plane), from angle a0 to a1 (radians). */
export const arc = (r: number, a0: number, a1: number, steps = 40): V[] => Array.from({ length: steps + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / steps; return [r * Math.cos(a), r * Math.sin(a), 0] as V; });
/** Points of a cubic Bezier curve. */
export const bezier = (p0: V, p1: V, p2: V, p3: V, steps = 32): V[] => Array.from({ length: steps + 1 }, (_, i) => { const t = i / steps, u = 1 - t; return [0, 1, 2].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]) as V; });
/** A string hanging between two points; sag = how far its middle drops. */
export const hang = (a: V, b: V, sag: number, steps = 32): V[] => Array.from({ length: steps + 1 }, (_, i) => { const t = i / steps; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t] as V; });
/** Any path from a function of t in 0..1. */
export const path = (f: (t: number) => V, steps = 48): V[] => Array.from({ length: steps + 1 }, (_, i) => f(i / steps));

// ---------------- Scene ----------------
class Placed {
  private part: Part;
  constructor(part: Part) { this.part = part; }
  /** Place the shape: position, [yaw, pitch, roll] in radians, scale. Sets both poses. */
  at(move: V, rot: V = [0, 0, 0], scale = 1) { this.part.a = { move, rot, scale }; this.part.b = { move, rot, scale }; return this; }
  /** Where the shape is in pose B (the picture glides A -> B -> A). Omitted values stay as in pose A. */
  then(move: V, rot?: V, scale?: number) { this.part.b = { move, rot: rot ?? this.part.a.rot, scale: scale ?? this.part.a.scale }; return this; }
}
const LIGHT = norm([-0.5, 0.75, 0.6]);
export class Scene {
  ground: 'paper' | 'camel' | 'green' = 'paper';
  idea = { he: '', en: '' };
  private parts: Part[] = [];
  /** Seeded random numbers for layout decisions inside a scene file (never Math.random). */
  rand: Rng;
  id: string;
  constructor(id: string) { this.id = id; this.rand = rng(id + ':layout'); }
  add(shape: Shape, mat: Mat = {}) {
    const part: Part = { shape, mat, a: { move: [0, 0, 0], rot: [0, 0, 0], scale: 1 }, b: { move: [0, 0, 0], rot: [0, 0, 0], scale: 1 } };
    this.parts.push(part);
    return new Placed(part);
  }
  /** Scatter n dots over all shapes. Deterministic for a given scene id. */
  build(n: number): Cloud {
    if (!this.parts.length) throw new Error(`scene ${this.id}: no shapes`);
    const dark = this.ground === 'green';
    const w = this.parts.map((p) => p.shape.area * p.a.scale * p.a.scale * (p.mat.density ?? 1)), total = w.reduce((x, y) => x + y, 0);
    const a = new Float32Array(n * 3), b = new Float32Array(n * 3), meta = new Float32Array(n * 2);
    let i = 0;
    this.parts.forEach((part, pi) => {
      const g = rng(`${this.id}:${pi}`), count = pi === this.parts.length - 1 ? n - i : Math.min(n - i, Math.round((n * w[pi]) / total));
      const tone0 = part.mat.tone ?? 0.3, shade = part.mat.shade ?? 0.7, rough = part.mat.rough ?? 0;
      for (let k = 0; k < count; k++, i++) {
        let s = part.shape.sample(g), t = tone0;
        for (let tries = 0; tries < 8; tries++) {
          const nw = rotate(s.n, part.a.rot), d = nw[0] * LIGHT[0] + nw[1] * LIGHT[1] + nw[2] * LIGHT[2];
          const lit = part.shape.twoSided ? 0.35 + 0.65 * Math.abs(d) : 0.5 + 0.5 * d;
          t = Math.min(1, Math.max(0, tone0 + (lit - 0.55) * shade));
          if (g() < (dark ? 0.35 + 0.65 * t : 1 - 0.62 * t)) break; // engraving: more ink where it is darker (on green: where it is lighter)
          s = part.shape.sample(g);
        }
        const off = rough ? gauss(g) * rough : 0, lp: V = [s.p[0] + s.n[0] * off, s.p[1] + s.n[1] * off, s.p[2] + s.n[2] * off];
        const pa = rotate([lp[0] * part.a.scale, lp[1] * part.a.scale, lp[2] * part.a.scale], part.a.rot), pb = rotate([lp[0] * part.b.scale, lp[1] * part.b.scale, lp[2] * part.b.scale], part.b.rot);
        a[i * 3] = pa[0] + part.a.move[0]; a[i * 3 + 1] = pa[1] + part.a.move[1]; a[i * 3 + 2] = pa[2] + part.a.move[2];
        b[i * 3] = pb[0] + part.b.move[0]; b[i * 3 + 1] = pb[1] + part.b.move[1]; b[i * 3 + 2] = pb[2] + part.b.move[2];
        meta[i * 2] = part.mat.glow ? 2 : t; meta[i * 2 + 1] = g();
      }
    });
    return { n, a, b, meta, dark, ground: this.ground };
  }
}
