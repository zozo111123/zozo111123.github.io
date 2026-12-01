// The papers as a 3D neural network (markup and data: src/components/PaperNet.astro).
// Every neuron is a paper, every layer a year, a link joins papers that share co-authors,
// size follows citations. Drag to turn it, hover or tap a neuron to read the paper, click to open it.
// Signals travel from older papers to newer ones along the links.

type N = { t: string; y: number; v: string; a: string; l: number; c: number; u: string; k: string; p: number[]; li: number };
type Data = { nodes: N[]; edges: number[][]; years: number[]; radii: number[]; lines: { label: string; color: string }[]; text: Record<string, string> };

export function startPaperNet(root: HTMLElement) {
  const data: Data = JSON.parse(root.querySelector('script[type="application/json"]')!.textContent!);
  const canvas = root.querySelector('canvas')!;
  const stage = canvas.parentElement!;
  const ctx = canvas.getContext('2d')!;
  const tip = root.querySelector<HTMLElement>('.pnet__tip')!;
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-line]')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const flip = document.documentElement.dir === 'rtl' ? -1 : 1; // time runs the way the language reads
  const { nodes, edges, years, radii, lines } = data;
  const L = years.length;
  const out: number[][] = nodes.map(() => []); // links leaving each paper towards newer ones
  edges.forEach((e, i) => out[e[0]].push(i));
  const touching: number[][] = nodes.map(() => []);
  edges.forEach((e, i) => { touching[e[0]].push(i); touching[e[1]].push(i); });

  let W = 1, H = 1, dpr = 1, scale = 1;
  let yaw = 0.62, pitch = 0.12, dragYaw = 0, dragPitch = 0, clock = 0, last = 0, born = -1;
  let hover = -1, pinned = -1, line = -1, visible = false, raf = 0;
  let down: { x: number; y: number; yaw: number; pitch: number; moved: boolean } | null = null;
  const sx = new Float32Array(nodes.length), sy = new Float32Array(nodes.length), sz = new Float32Array(nodes.length), sr = new Float32Array(nodes.length);
  const flash = new Float32Array(nodes.length);
  const pulses: { e: number; t: number; v: number }[] = [];
  let spawn = 0;

  function resize() {
    const r = stage.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scale = Math.min(W * 0.34, H * 0.47);
    kick();
  }

  // unit space -> screen. Returns [x, y, depth factor]
  function project(p: number[]): number[] {
    const a = yaw + dragYaw, b = pitch + dragPitch;
    let x = p[0] * flip * 1.25, y = p[1], z = p[2];
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    let q = ca * x + sa * z; z = -sa * x + ca * z; x = q;
    q = cb * y - sb * z; z = sb * y + cb * z; y = q;
    const k = 3.4 / (3.4 - z);
    return [W / 2 + x * scale * k, H * 0.47 - y * scale * k, k];
  }

  function draw(now: number) {
    const dt = last ? Math.min(50, now - last) : 16;
    last = now;
    if (born < 0) born = now;
    if (!still) { clock += dt; yaw = 0.62 + Math.sin(clock * 0.00022) * 0.42; }
    const grow = still ? L + 1 : ((now - born) / 2200) * (L + 1); // layers appear one after another, oldest first
    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i], q = project(n.p), appear = Math.min(1, Math.max(0, grow - n.li));
      sx[i] = q[0]; sy[i] = q[1]; sz[i] = q[2];
      sr[i] = (2.3 + Math.sqrt(Math.max(0, n.c)) * 0.46) * q[2] * Math.min(1.25, W / 900 + 0.35) * appear;
      flash[i] = Math.max(0, flash[i] - dt * 0.0022);
    }
    const focus = hover >= 0 ? hover : pinned;
    const lit = (i: number) => (line < 0 || nodes[i].l === line) && (focus < 0 || i === focus || touching[focus].some((e) => edges[e][0] === i || edges[e][1] === i));

    // links
    ctx.lineCap = 'round';
    edges.forEach((e, i) => {
      const a = e[0], b = e[1];
      if (sr[a] <= 0 || sr[b] <= 0) return;
      const mine = focus >= 0 && (a === focus || b === focus), on = lit(a) && lit(b);
      const depth = Math.min(1, ((sz[a] + sz[b]) / 2 - 0.72) * 2.2);
      ctx.strokeStyle = mine ? `rgba(181,113,79,${0.95})` : `rgba(29,61,50,${(on ? 0.08 + 0.2 * depth : 0.03).toFixed(3)})`;
      ctx.lineWidth = mine ? 1.6 : 0.5 + e[2] * 0.22;
      ctx.beginPath(); ctx.moveTo(sx[a], sy[a]); ctx.lineTo(sx[b], sy[b]); ctx.stroke();
      void i;
    });

    // signals: older paper -> newer paper
    if (!still) {
      spawn += dt;
      if (spawn > 150 && edges.length) {
        spawn = 0;
        const from = focus >= 0 && out[focus].length ? out[focus] : null;
        pulses.push({ e: from ? from[(Math.random() * from.length) | 0] : (Math.random() * edges.length) | 0, t: 0, v: 0.0009 + Math.random() * 0.0007 });
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i], e = edges[p.e];
        p.t += p.v * dt;
        if (p.t >= 1) {
          flash[e[1]] = 1;
          pulses.splice(i, 1);
          const nx = out[e[1]];
          if (nx.length && Math.random() < 0.6 && pulses.length < 90) pulses.push({ e: nx[(Math.random() * nx.length) | 0], t: 0, v: p.v });
          continue;
        }
        if (sr[e[0]] <= 0 || sr[e[1]] <= 0) continue;
        const x = sx[e[0]] + (sx[e[1]] - sx[e[0]]) * p.t, y = sy[e[0]] + (sy[e[1]] - sy[e[0]]) * p.t;
        ctx.fillStyle = 'rgba(181,113,79,0.95)';
        ctx.beginPath(); ctx.arc(x, y, 1.7, 0, 6.2832); ctx.fill();
      }
    }

    // year labels under each layer
    ctx.font = `600 ${W < 700 ? 10 : 12}px 'JetBrains Mono', ui-monospace, monospace`;
    ctx.textAlign = 'center';
    years.forEach((yr, li) => {
      const q = project([-1 + (2 * li) / (L - 1), -radii[li] - 0.13, 0]), a = Math.min(1, Math.max(0, grow - li));
      ctx.fillStyle = `rgba(74,67,59,${(0.85 * a).toFixed(2)})`;
      ctx.fillText(String(yr), q[0], q[1]);
    });

    // neurons, far ones first
    const order = [...nodes.keys()].sort((a, b) => sz[a] - sz[b]);
    for (const i of order) {
      if (sr[i] <= 0) continue;
      const n = nodes[i], on = lit(i), col = lines[n.l].color, depth = Math.min(1, Math.max(0.25, (sz[i] - 0.7) * 2.4));
      ctx.globalAlpha = on ? depth : 0.12;
      if (flash[i] > 0 || i === focus) {
        ctx.fillStyle = i === focus ? 'rgba(181,113,79,0.25)' : `rgba(181,113,79,${(flash[i] * 0.3).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(sx[i], sy[i], sr[i] + 5 + flash[i] * 5, 0, 6.2832); ctx.fill();
      }
      ctx.beginPath(); ctx.arc(sx[i], sy[i], sr[i], 0, 6.2832);
      if (n.k === 'preprint') { ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.stroke(); } // preprints are hollow: not yet published
      else { ctx.fillStyle = col; ctx.fill(); }
      if (i === focus) { ctx.strokeStyle = '#1a1714'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(sx[i], sy[i], sr[i] + 3, 0, 6.2832); ctx.stroke(); }
    }
    ctx.globalAlpha = 1;
  }

  function loop(now: number) {
    raf = 0;
    if (!visible || document.hidden) { last = 0; return; }
    draw(now);
    if (!still) raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }

  function pick(x: number, y: number) {
    let best = -1, bd = 1e9;
    for (let i = 0; i < nodes.length; i++) {
      if (line >= 0 && nodes[i].l !== line) continue;
      const d = Math.hypot(sx[i] - x, sy[i] - y) - sr[i];
      if (d < 10 && d < bd) { bd = d; best = i; }
    }
    return best;
  }
  function showTip(i: number) {
    if (i < 0) { tip.hidden = true; return; }
    const n = nodes[i];
    tip.querySelector('.pnet__tip-meta')!.textContent = [n.y, n.v, n.c >= 0 ? `${n.c} ${data.text.cites}` : '', n.k === 'preprint' ? data.text.preprint : ''].filter(Boolean).join(' · ');
    tip.querySelector('.pnet__tip-title')!.textContent = n.t;
    tip.querySelector('.pnet__tip-au')!.textContent = n.a;
    const a = tip.querySelector<HTMLAnchorElement>('a')!;
    a.hidden = !n.u; if (n.u) a.href = n.u;
    tip.style.setProperty('--c', lines[n.l].color);
    tip.hidden = false;
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    tip.style.left = `${Math.min(W - tw - 10, Math.max(10, sx[i] + 18))}px`;
    tip.style.top = `${Math.min(H - th - 10, Math.max(10, sy[i] + 18))}px`;
  }

  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (down) {
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (Math.hypot(dx, dy) > 5) down.moved = true;
      dragYaw = down.yaw + dx * 0.006 * flip; dragPitch = Math.min(0.7, Math.max(-0.5, down.pitch + dy * 0.004));
      kick();
      return;
    }
    if (e.pointerType === 'touch') return;
    const h = pick(x, y);
    if (h !== hover) { hover = h; canvas.style.cursor = h >= 0 ? 'pointer' : 'grab'; showTip(h >= 0 ? h : pinned); kick(); }
  });
  canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, yaw: dragYaw, pitch: dragPitch, moved: false }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointerup', (e) => {
    const was = down; down = null;
    if (!was || was.moved) return;
    const r = canvas.getBoundingClientRect(), h = pick(e.clientX - r.left, e.clientY - r.top);
    if (e.pointerType === 'mouse' && h >= 0 && nodes[h].u) { open(nodes[h].u, '_blank', 'noopener'); return; }
    pinned = h; showTip(h); kick(); // touch: first tap shows the card, the card holds the link
  });
  canvas.addEventListener('pointerleave', () => { if (hover >= 0) { hover = -1; showTip(pinned); kick(); } });
  for (const c of chips) {
    c.addEventListener('click', () => {
      const v = Number(c.dataset.line);
      line = line === v ? -1 : v;
      for (const o of chips) o.setAttribute('aria-pressed', String(Number(o.dataset.line) === line));
      pinned = -1; showTip(-1); kick();
    });
  }
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) kick(); }, { threshold: 0.05 }).observe(stage);
  document.addEventListener('visibilitychange', kick);
  canvas.style.cursor = 'grab';
  resize();
}
