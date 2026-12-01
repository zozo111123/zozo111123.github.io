// Draws the dot sculptures (src/art/scenes/<id>.ts, built with src/art/kit.ts):
//  - a still picture on every paper card, painted once when the card scrolls into view;
//  - the same picture alive while the pointer is on the card (it glides between its two poses and turns);
//  - a full-screen "paper stage" on click: the sculpture large, with the paper's details and the idea
//    behind the picture. Moving to the next paper makes the same dots fly into the next sculpture.
import { Scene, type Cloud } from '../art/kit.ts';

const loaders = import.meta.glob('../art/scenes/*.ts');
const key = (id: string) => `../art/scenes/${id}.ts`;
type Built = { cloud: Cloud; idea: { he: string; en: string } };
const cache = new Map<string, Built>(); // small LRU: clouds are big
async function build(id: string, n: number): Promise<Built> {
  const k = `${id}:${n}`, hit = cache.get(k);
  if (hit) return hit;
  const mod = (await loaders[key(id)]()) as { default: (s: Scene) => void };
  const scene = new Scene(id);
  mod.default(scene);
  const made = { cloud: scene.build(n), idea: scene.idea };
  cache.set(k, made);
  if (cache.size > 10) cache.delete(cache.keys().next().value!);
  return made;
}

const GROUND: Record<string, number[]> = { paper: [244, 238, 226], camel: [217, 195, 165], green: [29, 61, 50] };
const VERT = `
attribute vec3 aFrom; attribute vec3 aA; attribute vec3 aB; attribute vec2 aMeta; attribute vec3 aSeed;
uniform vec2 uRes; uniform float uDpr; uniform float uTime; uniform float uMix; uniform float uLoop; uniform float uScale; uniform float uSize;
uniform vec2 uCenter; uniform vec2 uRot; uniform vec3 uMouse;
varying float vTone; varying float vAlpha; varying float vHot;
void main() {
  float t = clamp(uMix * 1.4 - aSeed.x * 0.4, 0.0, 1.0);
  float e = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  float l = clamp(uLoop * 1.25 - aSeed.y * 0.25, 0.0, 1.0); l = l * l * (3.0 - 2.0 * l);
  vec3 q = mix(aA, aB, l);
  float c = cos(uRot.x), s = sin(uRot.x); q = vec3(c * q.x + s * q.z, q.y, -s * q.x + c * q.z);
  c = cos(uRot.y); s = sin(uRot.y); q = vec3(q.x, c * q.y - s * q.z, s * q.y + c * q.z);
  vec3 p = mix(aFrom, q, e);
  float mid = sin(e * 3.14159265);
  p.xy += vec2(-p.y, p.x) * 0.22 * mid;
  p += vec3(sin(aSeed.y * 41.0 + uTime * 0.7), cos(aSeed.z * 37.0 + uTime * 0.6), sin(aSeed.x * 29.0 + uTime * 0.5)) * (0.0022 + mid * (0.05 + 0.3 * aSeed.z));
  float k = 4.2 / (4.2 - p.z);
  vec2 sp = uCenter + vec2(p.x, -p.y) * uScale * k;
  vec2 m = sp - uMouse.xy; float md = length(m);
  sp += (m / max(md, 1.0)) * smoothstep(110.0, 0.0, md) * uMouse.z * 26.0;
  float mark = step(1.5, aMeta.x);
  float pulse = pow(max(0.0, cos(6.2831853 * (uTime * 0.1 - aMeta.y))), 40.0);
  vHot = max(pulse * (1.0 - mark) * 0.35, mark * (0.7 + 0.3 * sin(uTime * 2.2 + aSeed.z * 6.2831853)));
  vTone = clamp(aMeta.x, 0.0, 1.0);
  vAlpha = mix(0.4, 1.0, smoothstep(-1.0, 0.5, p.z)) * mix(0.85, 0.45, vTone * (1.0 - mark));
  gl_Position = vec4(sp.x / uRes.x * 2.0 - 1.0, 1.0 - sp.y / uRes.y * 2.0, 0.0, 1.0);
  gl_PointSize = max(1.0, uSize * (0.7 + aSeed.z * 0.8) * (1.0 + mark * 0.5) * k * uDpr);
}`;
const FRAG = `
precision mediump float;
uniform float uDark;
varying float vTone; varying float vAlpha; varying float vHot;
void main() {
  float m = smoothstep(0.5, 0.28, length(gl_PointCoord - 0.5));
  vec3 onPaper = mix(vec3(0.075, 0.185, 0.15), vec3(0.33, 0.48, 0.41), smoothstep(0.0, 0.55, vTone));
  onPaper = mix(onPaper, vec3(0.74, 0.62, 0.49), smoothstep(0.5, 1.0, vTone));
  vec3 col = mix(onPaper, mix(vec3(0.96, 0.93, 0.87), vec3(0.85, 0.76, 0.65), vTone), uDark);
  col = mix(col, mix(vec3(0.71, 0.44, 0.31), vec3(0.93, 0.66, 0.5), uDark), clamp(vHot, 0.0, 1.0));
  float a = m * min(1.0, vAlpha * (1.0 + vHot * 0.8));
  gl_FragColor = vec4(col * a, a);
}`;
const quintic = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
type View = { w: number; h: number; dpr: number; time: number; mix: number; loop: number; yaw: number; pitch: number; scale: number; cx: number; cy: number; size: number; mouse?: number[]; clear?: number[] };

class Painter {
  gl: WebGLRenderingContext; N: number; canvas: HTMLCanvasElement;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private buf: Record<string, WebGLBuffer> = {};
  private from: Float32Array; private a: Float32Array; private b: Float32Array; private seed: Float32Array;
  private dark = 0; private last = { mix: 1, loop: 0, yaw: 0, pitch: 0 };
  constructor(canvas: HTMLCanvasElement, n: number) {
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false })!;
    if (!gl) throw new Error('artgl: no WebGL');
    this.gl = gl; this.N = n; this.canvas = canvas;
    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error('artgl shader: ' + gl.getShaderInfoLog(sh));
      gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('artgl program: ' + gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    for (const name of ['uRes', 'uDpr', 'uTime', 'uMix', 'uLoop', 'uScale', 'uSize', 'uCenter', 'uRot', 'uMouse', 'uDark']) this.u[name] = gl.getUniformLocation(prog, name);
    this.seed = new Float32Array(n * 3).map(() => Math.random());
    // every painter starts as a wide cloud of noise; the first sculpture condenses out of it
    this.from = new Float32Array(n * 3).map((_, i) => (Math.random() * 2 - 1) * (i % 3 === 0 ? 2.4 : i % 3 === 1 ? 1.5 : 1));
    this.a = this.from.slice(); this.b = this.from.slice();
    for (const [name, size, data] of [['aFrom', 3, this.from], ['aA', 3, this.a], ['aB', 3, this.b], ['aMeta', 2, new Float32Array(n * 2)], ['aSeed', 3, this.seed]] as const) {
      const b = gl.createBuffer()!, loc = gl.getAttribLocation(prog, name);
      gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      this.buf[name] = b;
    }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  private put(name: string, data: Float32Array) { this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.buf[name]); this.gl.bufferSubData(this.gl.ARRAY_BUFFER, 0, data); }
  /** Show a new sculpture. With morph, the dots start from wherever they are now. */
  load(cloud: Cloud, morph: boolean) {
    if (cloud.n !== this.N) throw new Error(`artgl: cloud has ${cloud.n} dots, painter has ${this.N}`);
    if (morph) {
      const { mix, loop, yaw, pitch } = this.last, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), out = new Float32Array(this.N * 3);
      for (let i = 0; i < this.N; i++) {
        const k = i * 3, e = quintic(Math.min(1, Math.max(0, mix * 1.4 - this.seed[k] * 0.4)));
        let l = Math.min(1, Math.max(0, loop * 1.25 - this.seed[k + 1] * 0.25)); l = l * l * (3 - 2 * l);
        let x = this.a[k] + (this.b[k] - this.a[k]) * l, y = this.a[k + 1] + (this.b[k + 1] - this.a[k + 1]) * l, z = this.a[k + 2] + (this.b[k + 2] - this.a[k + 2]) * l, q = cy * x + sy * z;
        z = -sy * x + cy * z; x = q; q = cp * y - sp * z; z = sp * y + cp * z; y = q;
        out[k] = this.from[k] + (x - this.from[k]) * e; out[k + 1] = this.from[k + 1] + (y - this.from[k + 1]) * e; out[k + 2] = this.from[k + 2] + (z - this.from[k + 2]) * e;
      }
      this.from = out; this.put('aFrom', out);
    }
    this.a = cloud.a; this.b = cloud.b; this.dark = cloud.dark ? 1 : 0;
    this.put('aA', cloud.a); this.put('aB', cloud.b); this.put('aMeta', cloud.meta);
  }
  draw(v: View) {
    const gl = this.gl, c = this.canvas, pw = Math.round(v.w * v.dpr), ph = Math.round(v.h * v.dpr);
    if (c.width !== pw || c.height !== ph) { c.width = pw; c.height = ph; }
    gl.viewport(0, 0, pw, ph);
    const cl = v.clear;
    gl.clearColor(cl ? cl[0] / 255 : 0, cl ? cl[1] / 255 : 0, cl ? cl[2] / 255 : 0, cl ? 1 : 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(this.u.uRes, v.w, v.h); gl.uniform1f(this.u.uDpr, v.dpr); gl.uniform1f(this.u.uTime, v.time);
    gl.uniform1f(this.u.uMix, v.mix); gl.uniform1f(this.u.uLoop, v.loop); gl.uniform1f(this.u.uScale, v.scale); gl.uniform1f(this.u.uSize, v.size);
    gl.uniform2f(this.u.uCenter, v.cx, v.cy); gl.uniform2f(this.u.uRot, v.yaw, v.pitch);
    const m = v.mouse ?? [-999, -999, 0];
    gl.uniform3f(this.u.uMouse, m[0], m[1], m[2]); gl.uniform1f(this.u.uDark, this.dark);
    gl.drawArrays(gl.POINTS, 0, this.N);
    this.last = { mix: v.mix, loop: v.loop, yaw: v.yaw, pitch: v.pitch };
  }
}
// pose loop: hold A, glide to B, hold B, glide back
const loopAt = (sec: number) => { const p = (sec % 9) / 9; return p < 0.28 ? 0 : p < 0.5 ? (p - 0.28) / 0.22 : p < 0.78 ? 1 : 1 - (p - 0.78) / 0.22; };

export function startArt() {
  const cards = [...document.querySelectorAll<HTMLCanvasElement>('canvas[data-art]')].filter((c) => key(c.dataset.art!) in loaders);
  if (!cards.length) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const he = document.documentElement.lang === 'he';
  const dprOf = () => Math.min(2, devicePixelRatio || 1);
  const CARD_N = 30000;
  let thumb: Painter;
  try { thumb = new Painter(document.createElement('canvas'), CARD_N); } catch { return; } // no WebGL: the cards keep their drawn fallback
  let loaded = '';

  async function paint(c: HTMLCanvasElement, sec: number, live: boolean, mouse?: number[]) {
    const id = c.dataset.art!, { cloud } = await build(id, CARD_N), r = c.getBoundingClientRect(), dpr = dprOf();
    if (!r.width) return;
    if (loaded !== id) { thumb.load(cloud, false); loaded = id; }
    thumb.draw({ w: r.width, h: r.height, dpr, time: sec, mix: 1, loop: live ? loopAt(sec + 2.6) : 0, yaw: 0.2 + (mouse ? mouse[0] * 0.5 : 0), pitch: 0.1 + (mouse ? mouse[1] * 0.3 : 0), scale: r.width / 3.45, cx: r.width / 2, cy: r.height * 0.33, size: 1.25, clear: GROUND[cloud.ground] });
    if (c.width !== thumb.canvas.width || c.height !== thumb.canvas.height) { c.width = thumb.canvas.width; c.height = thumb.canvas.height; }
    c.getContext('2d')!.drawImage(thumb.canvas, 0, 0);
    c.classList.add('is-painted');
  }
  // paint each card once, as it comes into view (one at a time: they share one renderer)
  let chain = Promise.resolve();
  const io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) { io.unobserve(e.target); chain = chain.then(() => paint(e.target as HTMLCanvasElement, 0, false)); }
  }, { rootMargin: '300px 0px' });
  cards.forEach((c) => io.observe(c));

  // alive under the pointer
  let hot: HTMLCanvasElement | null = null, raf = 0, t0 = 0;
  const m = [0, 0];
  const tick = (now: number) => {
    raf = 0;
    if (!hot) return;
    if (!t0) t0 = now;
    void paint(hot, (now - t0) / 1000, true, m).then(() => { if (hot && !raf) raf = requestAnimationFrame(tick); });
  };
  if (!still) for (const c of cards) {
    const card = c.closest<HTMLElement>('.pcard')!;
    card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch') return; hot = c; t0 = 0; if (!raf) raf = requestAnimationFrame(tick); });
    card.addEventListener('pointermove', (e) => { const r = card.getBoundingClientRect(); m[0] = (e.clientX - r.left) / r.width - 0.5; m[1] = (e.clientY - r.top) / r.height - 0.5; });
    card.addEventListener('pointerleave', () => { if (hot === c) { hot = null; chain = chain.then(() => paint(c, 0, false)); } });
  }

  // ---------- the paper stage ----------
  const TXT = he ? { read: 'לקריאת המאמר', idea: 'הרעיון באיור', dots: 'נקודות, מצוירות בקוד', close: 'סגירה', next: 'המאמר הבא', prev: 'המאמר הקודם' } : { read: 'Read the paper', idea: 'The idea in the picture', dots: 'dots, drawn in code', close: 'Close', next: 'Next paper', prev: 'Previous paper' };
  const dlg = document.createElement('dialog');
  dlg.className = 'pstage';
  dlg.innerHTML = `<canvas aria-hidden="true"></canvas>
    <button class="pstage__x pill" type="button">${TXT.close} ✕</button>
    <button class="pstage__nav pstage__nav--prev" type="button" aria-label="${TXT.prev}">${he ? '→' : '←'}</button>
    <button class="pstage__nav pstage__nav--next" type="button" aria-label="${TXT.next}">${he ? '←' : '→'}</button>
    <div class="pstage__panel"><p class="pstage__meta" dir="auto"></p><h2 class="pstage__title" dir="auto"></h2><p class="pstage__au" dir="auto"></p>
      <p class="pstage__idea"><b>${TXT.idea}</b><span></span></p>
      <div class="pstage__row"><a class="btn btn--solid" target="_blank" rel="noopener">${TXT.read} <span class="arr" aria-hidden="true">↗</span></a><span class="pstage__dots" dir="ltr"></span></div></div>`;
  document.body.append(dlg);
  const cv = dlg.querySelector('canvas')!, q = <T extends Element>(s: string) => dlg.querySelector<T>(s)!;
  const N = Math.min(innerWidth, innerHeight) < 700 ? 70000 : (navigator.hardwareConcurrency || 4) >= 8 ? 220000 : 110000;
  let stage: Painter | null = null, at = -1, sraf = 0, s0 = 0, mixT = 0, first = true;
  const sm = { x: -999, y: -999, nx: 0, ny: 0, sx: 0, sy: 0, on: 0 };
  const list = () => cards.filter((c) => !c.closest<HTMLElement>('.pub')!.hidden);

  async function show(i: number) {
    const all = list();
    at = (i + all.length) % all.length;
    const c = all[at], d = c.closest<HTMLElement>('.pcard')!.dataset;
    if (!stage) stage = new Painter(cv, N);
    const { cloud, idea } = await build(c.dataset.art!, N);
    dlg.dataset.ground = cloud.ground;
    q('.pstage__meta').textContent = d.meta ?? '';
    q('.pstage__title').textContent = d.title ?? '';
    q('.pstage__au').textContent = d.authors ?? '';
    q('.pstage__idea span').textContent = he ? idea.he : idea.en;
    q('.pstage__dots').textContent = `${N.toLocaleString('en-US')} ${TXT.dots}`;
    const a = q<HTMLAnchorElement>('.pstage__row a');
    a.hidden = !d.link; if (d.link) a.href = d.link;
    stage.load(cloud, true);
    mixT = -1; first = false;
    history.replaceState(null, '', `#paper=${c.dataset.art}`);
    if (!sraf) sraf = requestAnimationFrame(frame);
  }
  function frame(now: number) {
    sraf = 0;
    if (!dlg.open || !stage) return;
    if (!s0) s0 = now;
    if (mixT < 0) mixT = now;
    const r = dlg.getBoundingClientRect(), sec = (now - s0) / 1000, wide = r.width > 900;
    sm.sx += (sm.nx - sm.sx) * 0.06; sm.sy += (sm.ny - sm.sy) * 0.06;
    stage.draw({ w: r.width, h: r.height, dpr: dprOf(), time: sec, mix: still ? 1 : Math.min(1, (now - mixT) / 1700), loop: still ? 0 : loopAt(sec), yaw: 0.2 + sm.sx * 0.9, pitch: 0.1 + sm.sy * 0.45, scale: Math.min(r.width / (wide ? 4.6 : 3.5), r.height / (wide ? 2.5 : 3.6)), cx: r.width * (wide ? (he ? 0.6 : 0.4) : 0.5), cy: r.height * (wide ? 0.47 : 0.3), size: wide ? 1.5 : 1.2, mouse: [sm.x, sm.y, sm.on] });
    sraf = requestAnimationFrame(frame);
  }
  dlg.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; sm.x = e.clientX; sm.y = e.clientY; sm.on = 1; sm.nx = e.clientX / innerWidth - 0.5; sm.ny = e.clientY / innerHeight - 0.5; });
  q('.pstage__x').addEventListener('click', () => dlg.close());
  q('.pstage__nav--next').addEventListener('click', () => void show(at + 1));
  q('.pstage__nav--prev').addEventListener('click', () => void show(at - 1));
  dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') void show(at + (he ? 1 : -1)); if (e.key === 'ArrowRight') void show(at + (he ? -1 : 1)); });
  dlg.addEventListener('close', () => { history.replaceState(null, '', location.pathname + location.search); document.documentElement.classList.remove('stage-open'); });
  const open = (c: HTMLCanvasElement) => { if (!dlg.open) { dlg.showModal(); document.documentElement.classList.add('stage-open'); } void show(list().indexOf(c)); };
  for (const c of cards) c.closest<HTMLElement>('.pcard')!.addEventListener('click', (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey || (e.target as Element).closest('.pcard__go')) return; e.preventDefault(); open(c); });
  const want = location.hash.match(/^#paper=([\w-]+)$/)?.[1], target = want && cards.find((c) => c.dataset.art === want);
  if (target) open(target);
  void first;
}
