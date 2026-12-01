// The hero name in dots, laid exactly over the real Karantina letters (.nt). On load a cloud of dots
// builds the name and the solid letters fade in under it; after that a slow wave keeps peeling dots
// off the letters and flying them back, so the name is always being rebuilt. Dots part around the pointer.
export async function startNameDots() {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const host of document.querySelectorAll<HTMLElement>('.nt')) {
    const words = [...host.querySelectorAll<HTMLElement>('.nt__first, .nt__last')];
    const canvas = document.createElement('canvas');
    canvas.className = 'nt__dots'; canvas.setAttribute('aria-hidden', 'true');
    host.append(canvas);
    const ctx = canvas.getContext('2d')!;
    const PAD = 70;
    await document.fonts.ready;
    let W = 0, H = 0, dpr = 1, n = 0, raf = 0, t0 = 0, visible = true;
    let home = new Float32Array(0), pts = new Float32Array(0), ph = new Float32Array(0), word = new Uint8Array(0);
    let colors: string[] = [];
    const mouse = { x: -999, y: -999 };

    function layout() {
      const hr = host.getBoundingClientRect();
      W = Math.ceil(hr.width) + PAD * 2; H = Math.ceil(hr.height) + PAD * 2;
      dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
      const off = document.createElement('canvas'); off.width = W; off.height = H;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      const inside: number[][] = [];
      colors = [];
      words.forEach((w, wi) => {
        const cs = getComputedStyle(w), r = w.getBoundingClientRect();
        colors.push(cs.color);
        o.clearRect(0, 0, W, H);
        o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        o.textBaseline = 'alphabetic'; o.direction = 'rtl'; o.textAlign = 'right';
        o.direction = getComputedStyle(host).direction as CanvasDirection;
        o.textAlign = o.direction === 'rtl' ? 'right' : 'left';
        const m = o.measureText(w.textContent ?? '');
        const x = o.direction === 'rtl' ? r.right - hr.left + PAD : r.left - hr.left + PAD;
        // put the baseline where the browser put it: box top + ascent of the font box
        const y = r.top - hr.top + PAD + (r.height - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
        o.fillStyle = '#000'; o.fillText(w.textContent ?? '', x, y);
        const a = o.getImageData(0, 0, W, H).data, list: number[] = [];
        for (let p = 3, k = 0; p < a.length; p += 4, k++) if (a[p] > 120) list.push(k);
        inside[wi] = list;
      });
      const total = inside.reduce((s, l) => s + l.length, 0);
      n = Math.min(30000, Math.round(total / 2.2));
      home = new Float32Array(n * 2); pts = new Float32Array(n * 2); ph = new Float32Array(n); word = new Uint8Array(n);
      let i = 0;
      inside.forEach((list, wi) => {
        const share = wi === inside.length - 1 ? n - i : Math.round((n * list.length) / total);
        for (let j = 0; j < share; j++, i++) {
          const k = list[(Math.random() * list.length) | 0];
          home[i * 2] = (k % W) + Math.random(); home[i * 2 + 1] = ((k / W) | 0) + Math.random();
          word[i] = wi; ph[i] = Math.random();
          const ang = Math.random() * 6.2832, rad = 120 + Math.random() * W * 0.6;
          pts[i * 2] = still ? home[i * 2] : W / 2 + Math.cos(ang) * rad;
          pts[i * 2 + 1] = still ? home[i * 2 + 1] : H / 2 + Math.sin(ang) * rad * 0.5;
        }
      });
      t0 = 0;
      host.classList.remove('nt--built');
      if (still) host.classList.add('nt--built');
      kick();
    }

    function frame(now: number) {
      raf = 0;
      if (!t0) t0 = now;
      const t = (now - t0) / 1000;
      const build = still ? 1 : Math.min(1, t / 2.2);
      if (build >= 0.85) host.classList.add('nt--built');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      // the wave: a band that sweeps across the name every 7 s; dots inside it lift off and come back
      const dir = getComputedStyle(host).direction === 'rtl' ? -1 : 1;
      const sweep = ((t * 0.14) % 1.3) - 0.15;
      const pull = 0.04 + 0.1 * build;
      for (let wi = 0; wi < colors.length; wi++) {
        ctx.fillStyle = colors[wi];
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          if (word[i] !== wi) continue;
          let tx = home[i * 2], ty = home[i * 2 + 1];
          if (build >= 1 && !still) {
            const u = dir < 0 ? 1 - tx / W : tx / W;
            const d = u - sweep;
            if (d > -0.08 && d < 0.08 && ph[i] < 0.55) {
              const lift = Math.sin(((d + 0.08) / 0.16) * Math.PI);
              const a = ph[i] * 40 + t * 0.6;
              tx += Math.cos(a) * 26 * lift; ty += (Math.sin(a) * 18 - 22) * lift;
            }
            // a constant faint shimmer so the dots are never quite still
            tx += Math.sin(t * 1.3 + ph[i] * 31) * 0.5; ty += Math.cos(t * 1.1 + ph[i] * 17) * 0.5;
          }
          const dx = tx - mouse.x, dy = ty - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 4900) { const d = Math.sqrt(d2) || 1, f = (1 - d / 70) * 28; tx += (dx / d) * f; ty += (dy / d) * f; }
          const x = (pts[i * 2] += (tx - pts[i * 2]) * pull), y = (pts[i * 2 + 1] += (ty - pts[i * 2 + 1]) * pull);
          const r = ph[i] > 0.985 ? 1.6 : 0.9;
          ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.2832);
        }
        ctx.fill();
      }
      if (!still && visible) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    if (!still) {
      addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }).observe(host);
    }
    let lastW = 0;
    new ResizeObserver(() => { if (host.clientWidth !== lastW) { lastW = host.clientWidth; layout(); } }).observe(host);
  }
}
