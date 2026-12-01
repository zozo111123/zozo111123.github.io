// Site-wide motion: reveals, counters, cursor, magnetic buttons, tilt, nav scramble,
// scroll progress, header state, mobile menu. Everything is skipped under reduced motion.

import { startLatent } from './latent';
import { startArt } from './artgl';
import { startNameDots } from './namedots';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine) and (hover: hover)').matches;
const root = document.documentElement;

// ---------- Reveal on scroll ----------
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduce || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  revealEls.forEach((el) => {
    el.style.setProperty('--d', `${Number(el.dataset.reveal || 0) * 90}ms`);
    io.observe(el);
  });
}

// ---------- Counters ----------
const counters = document.querySelectorAll<HTMLElement>('[data-count]');
const fmt = new Intl.NumberFormat('en-US');
function runCounter(el: HTMLElement) {
  const target = Number(el.dataset.count);
  if (reduce) {
    el.textContent = fmt.format(target);
    return;
  }
  const dur = 1700;
  let t0 = -1;
  const step = (now: number) => {
    if (t0 < 0) t0 = now;
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(2, -10 * p);
    el.textContent = fmt.format(Math.round(target * (p === 1 ? 1 : eased)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
if ('IntersectionObserver' in window) {
  const cio = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        runCounter(e.target as HTMLElement);
        cio.unobserve(e.target);
      }
    },
    { threshold: 0.4 },
  );
  counters.forEach((el) => cio.observe(el));
} else counters.forEach(runCounter);

// ---------- Scroll progress, header state, parallax ----------
const progress = document.querySelector<HTMLElement>('.progress');
const hudCtx = document.getElementById('hud-ctx');
const hdr = document.querySelector<HTMLElement>('.hdr');
const parallax = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
let lastY = scrollY;
let ticking = false;
function onScroll() {
  const y = scrollY;
  const max = root.scrollHeight - innerHeight;
  const done = max > 0 ? y / max : 0;
  progress?.style.setProperty('--p', String(done));
  if (hudCtx) hudCtx.textContent = `${Math.round(done * 100)}%`; // scroll position as "context window used"
  if (hdr) {
    hdr.classList.toggle('scrolled', y > 30);
    hdr.classList.toggle('hide', !reduce && y > 600 && y > lastY + 4 && !root.classList.contains('menu-open'));
    if (y < lastY - 4) hdr.classList.remove('hide');
  }
  if (!reduce) {
    for (const el of parallax) {
      const r = el.getBoundingClientRect();
      const off = (r.top + r.height / 2 - innerHeight / 2) * Number(el.dataset.parallax);
      el.style.translate = `0 ${off.toFixed(1)}px`;
    }
  }
  lastY = y;
  ticking = false;
}
addEventListener('scroll', () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(onScroll);
  }
}, { passive: true });
onScroll();

// ---------- Mobile menu ----------
const burger = document.querySelector<HTMLButtonElement>('.burger');
const closeBtn = document.querySelector<HTMLButtonElement>('.menu__close');
function setMenu(open: boolean) {
  root.classList.toggle('menu-open', open);
  burger?.setAttribute('aria-expanded', String(open));
  document.querySelector('.menu')?.setAttribute('aria-hidden', String(!open));
  if (open) closeBtn?.focus();
  else burger?.focus();
}
burger?.addEventListener('click', () => setMenu(true));
closeBtn?.addEventListener('click', () => setMenu(false));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && root.classList.contains('menu-open')) setMenu(false);
});

// ---------- Nav text scramble ----------
const HE = '×××××××××××××× ×¡×¢×¤×¦×§×¨×©×ª';
const EN = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=';
function scramble(el: HTMLElement) {
  const final = el.dataset.text ?? el.textContent ?? '';
  el.dataset.text = final;
  const pool = /[Ö-×¿]/.test(final) ? HE : EN;
  let frame = 0;
  const total = 14;
  const id = setInterval(() => {
    frame++;
    const keep = Math.floor((frame / total) * final.length);
    el.textContent = [...final]
      .map((c, i) => (i < keep || c === ' ' ? c : pool[Math.floor(Math.random() * pool.length)]))
      .join('');
    if (frame >= total) {
      clearInterval(id);
      el.textContent = final;
    }
  }, 32);
}
if (!reduce && finePointer) {
  document.querySelectorAll<HTMLElement>('[data-scramble]').forEach((el) => {
    el.addEventListener('mouseenter', () => scramble(el));
  });
}

// ---------- Custom cursor, magnetic, tilt (desktop pointers only) ----------
if (!reduce && finePointer) {
  root.classList.add('has-cursor');
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  cursor.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cursor);
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  addEventListener('pointerdown', () => cursor.classList.add('down'));
  addEventListener('pointerup', () => cursor.classList.remove('down'));
  const hot = 'a, button, input, [data-cursor]';
  document.addEventListener('pointerover', (e) => {
    if ((e.target as Element).closest?.(hot)) cursor.classList.add('big');
  });
  document.addEventListener('pointerout', (e) => {
    if ((e.target as Element).closest?.(hot)) cursor.classList.remove('big');
  });
  document.addEventListener('mouseleave', () => (cursor.style.opacity = '0'));
  document.addEventListener('mouseenter', () => (cursor.style.opacity = ''));
  const loop = () => {
    cx += (mx - cx) * 0.2;
    cy += (my - cy) * 0.2;
    cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.28;
      const y = (e.clientY - r.top - r.height / 2) * 0.38;
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => (el.style.translate = ''));
  });

  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    const max = Number(el.dataset.tilt || 8);
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', `${(px * max).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-py * max).toFixed(2)}deg`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--rx', '0deg');
    });
  });

  // Hero photo follows the mouse a little
  const follow = document.querySelector<HTMLElement>('[data-follow]');
  if (follow) {
    addEventListener('pointermove', (e) => {
      const x = (e.clientX / innerWidth - 0.5) * 18;
      const y = (e.clientY / innerHeight - 0.5) * 14;
      follow.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    }, { passive: true });
  }
}

// ---------- Latent space (src/scripts/latent.ts), its HUD and the temperature dial ----------
// Temperature works like an LLM's: 0 = still and exact, 0.7 = alive, 1.5 = hallucinating.
const TEMPS = [0, 0.7, 1.5];
const tempBtn = document.getElementById('hud-temp');
// Storage can be blocked (private mode, strict settings); the dial must still work for the visit.
const saved = (() => { try { return localStorage.getItem('temp'); } catch { return null; } })();
let temp = TEMPS.includes(Number(saved)) && saved !== null ? Number(saved) : 0.7;
function setTemp(v: number) {
  temp = v;
  root.dataset.temp = String(v);
  if (tempBtn) tempBtn.querySelector('b')!.textContent = v.toFixed(1);
  try { localStorage.setItem('temp', String(v)); } catch { /* see above */ }
  dispatchEvent(new CustomEvent('latent:temp', { detail: v }));
}
setTemp(temp);
tempBtn?.addEventListener('click', () => setTemp(TEMPS[(TEMPS.indexOf(temp) + 1) % TEMPS.length]));
addEventListener('latent:shape', (e) => {
  const el = document.getElementById('hud-shape');
  if (el) el.textContent = String((e as CustomEvent).detail);
});
const latent = document.getElementById('latent') as HTMLCanvasElement | null;
if (latent && startLatent(latent)) root.classList.add('latent-on'); // without WebGL the hero keeps its photo

// ---------- Pictures resolve from noise in steps, like a diffusion model ----------
const difs = document.querySelectorAll<HTMLImageElement>('img.dif');
if (reduce || !('IntersectionObserver' in window)) difs.forEach((el) => el.classList.add('in'));
else {
  const dio = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const img = e.target as HTMLImageElement;
      dio.unobserve(img);
      if (img.complete) img.classList.add('in');
      else img.addEventListener('load', () => img.classList.add('in'), { once: true });
    }
  }, { rootMargin: '0px 0px -6% 0px' });
  difs.forEach((el) => dio.observe(el));
}

// ---------- Paragraphs arrive token by token ----------
if (!reduce && 'IntersectionObserver' in window) {
  const sio = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('stream-in'); sio.unobserve(e.target); }
  }, { threshold: 0.2 });
  document.querySelectorAll<HTMLElement>('[data-stream], .phead .lead').forEach((el) => {
    const words = (el.textContent ?? '').trim().split(/\s+/);
    el.textContent = '';
    words.forEach((w, i) => {
      const tok = document.createElement('span');
      tok.className = 'tok';
      tok.style.setProperty('--i', String(i));
      tok.textContent = w;
      el.append(tok, ' ');
    });
    sio.observe(el);
  });
}

// ---------- Dot sculptures on paper cards and the full-screen paper stage (src/scripts/artgl.ts) ----------
startArt();

// ---------- The name, set in a classic serif and drawn with dots ----------
void startNameDots();
