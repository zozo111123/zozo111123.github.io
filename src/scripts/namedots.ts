// The name set in a classic serif and drawn entirely with dots (canvas.namedots, data-text="line|line").
// The letters are sampled from the real font, so the forms stay classic; the dots gather from a loose
// cloud on load and part around the pointer.
export async function startNameDots() {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const canvas of document.querySelectorAll<HTMLCanvasElement>('canvas.namedots')) {
    const lines = (canvas.dataset.text ?? '').split('|'), ctx = canvas.getContext('2d')!;
    const font = (px: number) => `900 ${px}px 'Frank Ruhl Libre', 'Fraunces', serif`;
    await document.fonts.load(font(100), lines.join(''));
    const css = getComputedStyle(canvas), ink = css.getPropertyValue('--nd-ink').trim() || '#1d3d32', hot = css.getPropertyValue('--nd-hot').trim() || '#b5714f';
    let W = 0, H = 0, dpr = 1, pts = new Float32Array(0), home = new Float32Array(0), kind = new Uint8Array(0), raf = 0, t0 = 0;
    const mouse = { x: -999, y: -999 };

    function layout() {
      W = canvas.clientWidth; dpr = Math.min(2, devicePixelRatio || 1);
      const probe = document.createElement('canvas').getContext('2d')!;
      probe.font = font(100);
      const widest = Math.max(...lines.map((l) => probe.measureText(l).width));
      const size = Math.min((W / widest) * 100 * 0.98, 280), lh = size * 0.92;
      H = Math.ceil(lh * lines.length + size * 0.18);
      canvas.style.height = `${H}px`;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      // draw the text once, off screen, and keep the pixels that are inside the letters
      const off = document.createElement('canvas'); off.width = W; off.height = H;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      o.font = font(size); o.textBaseline = 'alphabetic'; o.direction = getComputedStyle(canvas).direction as CanvasDirection; o.textAlign = 'start';
      const x0 = o.direction === 'rtl' ? W : 0;
      lines.forEach((l, i) => o.fillText(l, x0, lh * (i + 1) - size * 0.08));
      const a = o.getImageData(0, 0, W, H).data, inside: number[] = [];
      for (let p = 3, k = 0; p < a.length; p += 4, k++) if (a[p] > 110) inside.push(k);
      const n = Math.min(26000, Math.round(inside.length / 2.6));
      home = new Float32Array(n * 2); pts = new Float32Array(n * 2); kind = new Uint8Array(n);
      for (let i = 0; i < n; i++) {
        const k = inside[(Math.random() * inside.length) | 0];
        home[i * 2] = (k % W) + Math.random(); home[i * 2 + 1] = ((k / W) | 0) + Math.random();
        pts[i * 2] = still ? home[i * 2] : home[i * 2] + (Math.random() - 0.5) * W * 0.5; pts[i * 2 + 1] = still ? home[i * 2 + 1] : home[i * 2 + 1] + (Math.random() - 0.5) * H * 1.4;
        kind[i] = Math.random() < 0.018 ? 1 : 0;
      }
      t0 = 0; kick();
    }
    function frame(now: number) {
      raf = 0;
      if (!t0) t0 = now;
      const ease = still ? 1 : Math.min(1, (now - t0) / 1800), pull = 0.03 + 0.12 * ease;
      let moving = false;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (let pass = 0; pass < 2; pass++) {
        ctx.fillStyle = pass ? hot : ink;
        ctx.beginPath();
        for (let i = 0; i < kind.length; i++) {
          if (kind[i] !== pass) continue;
          let x = pts[i * 2], y = pts[i * 2 + 1];
          if (pass === 0 || true) {
            let tx = home[i * 2], ty = home[i * 2 + 1];
            const dx = tx - mouse.x, dy = ty - mouse.y, d2 = dx * dx + dy * dy;
            if (d2 < 3600) { const d = Math.sqrt(d2) || 1, f = (1 - d / 60) * 22; tx += (dx / d) * f; ty += (dy / d) * f; }
            x += (tx - x) * pull; y += (ty - y) * pull;
            if (Math.abs(tx - x) + Math.abs(ty - y) > 0.3) moving = true;
            pts[i * 2] = x; pts[i * 2 + 1] = y;
          }
          const r = pass ? 1.5 : 0.85;
          ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.2832);
        }
        ctx.fill();
      }
      if (moving || ease < 1) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    if (!still) {
      addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; if (mouse.x > -80 && mouse.y > -80 && mouse.x < W + 80 && mouse.y < H + 80) kick(); }, { passive: true });
    }
    let lastW = 0;
    new ResizeObserver(() => { if (canvas.clientWidth !== lastW) { lastW = canvas.clientWidth; layout(); } }).observe(canvas);
  }
}
