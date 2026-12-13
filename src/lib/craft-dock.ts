/* Proximity magnification and active-section tracking for CraftDock.
   Related: @src/components/home/CraftDock.astro */

export function mountCraftDock(dock: HTMLElement): void {
  if (dock.dataset.bound) return;
  dock.dataset.bound = '1';

  const items = Array.from(dock.querySelectorAll<HTMLElement>('.dock-item'));
  const sectionIds = items
    .map((el) => el.getAttribute('href')?.replace('#', ''))
    .filter((id): id is string => Boolean(id));

  if ('IntersectionObserver' in window && sectionIds.length) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          items.forEach((el) => {
            el.classList.toggle('is-current', el.getAttribute('href') === `#${e.target.id}`);
          });
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );
    sectionIds.forEach((id) => {
      const target = document.getElementById(id);
      if (target) io.observe(target);
    });
  }

  if (!window.matchMedia('(hover: hover)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let centers: number[] = [];
  let raf = 0;
  let pointerX = 0;

  const measure = () => {
    centers = items.map((el) => {
      const r = el.getBoundingClientRect();
      return r.left + r.width / 2;
    });
  };

  const paint = () => {
    raf = 0;
    items.forEach((el, i) => {
      const dist = Math.abs(pointerX - centers[i]);
      const falloff = Math.max(0, 1 - dist / 95);
      const scale = 1 + falloff * 0.26;
      const lift = -falloff * 5;
      el.style.transform = falloff > 0.02 ? `translateY(${lift.toFixed(1)}px) scale(${scale.toFixed(3)})` : '';
    });
  };

  const reset = () => {
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    centers = [];
    items.forEach((el) => { el.style.transform = ''; });
  };

  dock.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') measure();
  }, { passive: true });

  dock.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (!centers.length) measure();
    pointerX = e.clientX;
    if (!raf) raf = requestAnimationFrame(paint);
  }, { passive: true });

  dock.addEventListener('pointerleave', reset, { passive: true });
  window.addEventListener('resize', () => { centers = []; }, { passive: true });
}
