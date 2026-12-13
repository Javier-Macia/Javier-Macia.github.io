/* 3D Bento certification showcase: spotlight viewer + all-visible 3D badge grid.
   Auto-cycles every 3.8s with an explicit Pause/Resume toggle and progress bar.
   Related: @src/components/home/CertCarousel3D.astro @src/components/home/CertSpotlight.astro */

import { mountSpin3D } from './spin-3d';

const CYCLE_MS = 3800;

export function mountCertCarousel(root: HTMLElement): void {
  if (root.dataset.carouselBound) return;
  root.dataset.carouselBound = '1';

  const spotlight = root.querySelector<HTMLElement>('[data-cert-spotlight]');
  const bar = root.querySelector<HTMLElement>('[data-cert-bar]');
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-cert-panel]'));
  const tiles = Array.from(root.querySelectorAll<HTMLElement>('[data-cert-tile]'));
  const counter = root.querySelector<HTMLElement>('[data-cert-counter]');
  const toggleBtn = root.querySelector<HTMLButtonElement>('[data-cert-toggle]');
  const prevBtn = root.querySelector<HTMLButtonElement>('[data-cert-prev]');
  const nextBtn = root.querySelector<HTMLButtonElement>('[data-cert-next]');
  const labelEl = toggleBtn?.querySelector<HTMLElement>('[data-toggle-label]');
  if (!panels.length) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const n = panels.length;
  let index = 0, paused = false, holding = false, inView = true, timer: number | undefined, mountedIdx = -1;
  let stopSpot: (() => void) | null = null, stopTile: (() => void) | null = null;

  const mountBadge = (el: HTMLElement | undefined) => {
    const stage = el?.querySelector<HTMLElement>('[data-tilt-badge]');
    const card = stage?.querySelector<HTMLElement>('.tilt-card');
    return stage && card ? mountSpin3D(card, { stage, interactive: true, introSpin: false }) : null;
  };

  const canRun = () => !paused && !holding && inView && !document.hidden;
  const resetBar = (active: boolean) => {
    if (!bar) return;
    bar.classList.remove('is-ticking');
    if (active) { void bar.offsetWidth; bar.classList.add('is-ticking'); }
  };
  const clearTimers = () => { clearTimeout(timer); timer = undefined; resetBar(false); };
  const formatIndex = (i: number) => `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;

  const render = (nextIdx: number, spinSpotlight = false) => {
    index = ((nextIdx % n) + n) % n;
    panels.forEach((p, i) => {
      const active = i === index;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-hidden', active ? 'false' : 'true');
      p.inert = !active;
    });
    if (spotlight) spotlight.dataset.glow = panels[index]?.dataset.theme ?? 'silver';
    if (counter) counter.textContent = formatIndex(index);
    tiles.forEach((t, i) => {
      const active = i === index;
      t.classList.toggle('is-active', active);
      t.querySelector<HTMLButtonElement>('[data-cert-select]')?.setAttribute('aria-pressed', String(active));
    });
    if (index !== mountedIdx) {
      stopSpot?.(); stopTile?.();
      stopSpot = mountBadge(panels[index]); stopTile = mountBadge(tiles[index]);
      mountedIdx = index;
    }
    if (spinSpotlight && !reduce) {
      panels[index]?.querySelector<HTMLElement>('.tilt-card')?.dispatchEvent(new CustomEvent('spin:360'));
    }
  };

  const scheduleCycle = () => {
    clearTimers();
    if (!canRun()) return;
    resetBar(true);
    timer = window.setTimeout(() => { render(index + 1, true); scheduleCycle(); }, CYCLE_MS);
  };

  const select = (i: number) => { render(i, i !== index); scheduleCycle(); };
  const syncToggle = () => {
    toggleBtn?.setAttribute('aria-pressed', String(paused));
    if (spotlight) spotlight.dataset.paused = String(paused);
    if (labelEl) labelEl.textContent = paused ? 'Reanudar' : 'Pausar';
  };

  toggleBtn?.addEventListener('click', () => {
    paused = !paused; syncToggle();
    if (paused) clearTimers(); else scheduleCycle();
  });
  prevBtn?.addEventListener('click', () => select(index - 1));
  nextBtn?.addEventListener('click', () => select(index + 1));
  tiles.forEach((tile, i) => {
    tile.querySelector<HTMLButtonElement>('[data-cert-select]')?.addEventListener('click', () => select(i));
    tile.querySelector('.cb-badge')?.addEventListener('click', () => select(i));
  });

  root.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement | null)?.closest('.tilt-card')) { holding = true; clearTimers(); }
  });
  const endHold = () => { if (holding) { holding = false; scheduleCycle(); } };
  window.addEventListener('pointerup', endHold, { passive: true });
  window.addEventListener('pointercancel', endHold, { passive: true });

  if (!reduce) {
    const bindLight = (el: HTMLElement | null) => {
      if (!el) return;
      let rect: DOMRect | null = null, raf = 0, mx = 0, my = 0;
      el.addEventListener('pointerenter', () => { rect = el.getBoundingClientRect(); }, { passive: true });
      el.addEventListener('pointermove', (e) => {
        if (!rect) rect = el.getBoundingClientRect();
        mx = e.clientX - rect.left; my = e.clientY - rect.top;
        if (!raf) raf = requestAnimationFrame(() => {
          raf = 0; el.style.setProperty('--mx', `${mx.toFixed(1)}px`); el.style.setProperty('--my', `${my.toFixed(1)}px`);
        });
      }, { passive: true });
      el.addEventListener('pointerleave', () => { rect = null; }, { passive: true });
    };
    bindLight(spotlight);
    tiles.forEach(bindLight);
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      inView = entries.some((e) => e.isIntersecting);
      if (inView) scheduleCycle(); else clearTimers();
    }, { threshold: 0.05 }).observe(root);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimers(); else scheduleCycle(); });

  syncToggle();
  render(0, false);
  scheduleCycle();
}
