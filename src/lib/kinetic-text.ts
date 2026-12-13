/* Variable-font proximity wave and tap ripple for KineticName.
   Uses only the wght axis (200-800) shipped in Fonts.astro.
   Related: @src/components/home/KineticName.astro */

interface GlyphState {
  el: HTMLElement;
  cx: number;
  w: number;
  target: number;
}

const BASE_WEIGHT = 800;
const MIN_WEIGHT = 320;
const RADIUS_PX = 130;

export function mountKineticName(root: HTMLElement): void {
  if (root.dataset.bound) return;
  root.dataset.bound = '1';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const glyphs: GlyphState[] = Array.from(root.querySelectorAll<HTMLElement>('.k-glyph')).map((el) => ({
    el,
    cx: 0,
    w: BASE_WEIGHT,
    target: BASE_WEIGHT,
  }));
  if (!glyphs.length) return;

  let raf = 0;
  let measured = false;

  const ensureMeasured = () => {
    if (measured) return;
    measured = true;
    for (const g of glyphs) {
      const r = g.el.getBoundingClientRect();
      g.cx = r.left + r.width * 0.5;
    }
  };

  if ('ResizeObserver' in window) {
    new ResizeObserver(() => { measured = false; }).observe(root);
  } else {
    window.addEventListener('resize', () => { measured = false; }, { passive: true });
  }

  const tick = () => {
    raf = 0;
    let moving = false;
    for (const g of glyphs) {
      if (Math.abs(g.target - g.w) <= 1.5) {
        if (g.w === g.target) continue;
        g.w = g.target;
      } else {
        g.w += (g.target - g.w) * 0.22;
        moving = true;
      }
      const ratio = (BASE_WEIGHT - g.w) / (BASE_WEIGHT - MIN_WEIGHT);
      g.el.style.fontVariationSettings = `'wght' ${Math.round(g.w)}`;
      g.el.style.transform = ratio > 0.01 ? `translateY(${(-ratio * 5).toFixed(2)}px)` : '';
      g.el.style.color = ratio > 0.15 ? 'var(--accent-ink)' : '';
    }
    if (moving) raf = requestAnimationFrame(tick);
  };

  const schedule = () => { if (!raf) raf = requestAnimationFrame(tick); };

  const applyWaveAt = (clientX: number) => {
    ensureMeasured();
    for (const g of glyphs) {
      const dist = Math.abs(clientX - g.cx);
      const falloff = Math.max(0, 1 - dist / RADIUS_PX);
      const smooth = falloff * falloff * (3 - 2 * falloff);
      g.target = BASE_WEIGHT - smooth * (BASE_WEIGHT - MIN_WEIGHT);
    }
    schedule();
  };

  const reset = () => {
    for (const g of glyphs) g.target = BASE_WEIGHT;
    schedule();
  };

  const playRipple = (originIndex = 0) => {
    glyphs.forEach((g, i) => {
      const delay = Math.abs(i - originIndex) * 32;
      window.setTimeout(() => {
        g.target = MIN_WEIGHT;
        schedule();
        window.setTimeout(() => {
          g.target = BASE_WEIGHT;
          schedule();
        }, 170);
      }, delay);
    });
  };

  root.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') applyWaveAt(e.clientX);
  }, { passive: true });
  root.addEventListener('pointerleave', reset, { passive: true });
  root.addEventListener('pointerdown', (e) => {
    ensureMeasured();
    let closest = 0;
    let best = Infinity;
    glyphs.forEach((g, i) => {
      const d = Math.abs(e.clientX - g.cx);
      if (d < best) { best = d; closest = i; }
    });
    playRipple(closest);
  }, { passive: true });

  window.setTimeout(() => playRipple(0), 650);
}
