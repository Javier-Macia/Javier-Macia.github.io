/* Zero-lag DOM cursor with centered circular shadow, mode animations and click particles.
   Related: @src/components/CustomCursor.astro */

type CursorMode =
  | 'default' | 'pointer' | 'text' | 'grab'
  | 'not-allowed' | 'wait' | 'help' | 'crosshair' | 'move' | 'zoom-in' | 'zoom-out';

function resolveMode(target: EventTarget | null): CursorMode {
  const el = target instanceof Element ? target : null;
  if (!el) return 'default';
  const explicit = el.closest<HTMLElement>('[data-cursor]');
  if (explicit?.dataset.cursor) return explicit.dataset.cursor as CursorMode;
  if (el.closest(':disabled, [aria-disabled="true"]')) return 'not-allowed';
  if (el.closest('[aria-busy="true"]')) return 'wait';
  if (el.closest('.hit-btn')) return 'grab';
  if (el.closest('abbr[title]')) return 'help';
  if (el.closest('input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]), textarea, [contenteditable="true"]')) return 'text';
  if (el.closest('a[href], button, [role="button"], summary, label[for], select, input[type="checkbox"], input[type="radio"], input[type="submit"], input[type="button"], input[type="reset"], .cert-slide:not(.is-active) .badge-slot')) return 'pointer';
  return 'default';
}

export function mountCustomCursor(root: HTMLElement): void {
  if (root.dataset.bound) return;
  root.dataset.bound = '1';

  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduced) { root.remove(); return; }

  document.documentElement.classList.add('has-custom-cursor');

  const sparks = root.querySelector<HTMLElement>('[data-cursor-sparks]');
  let burstRaf = 0;
  let visible = false;
  let mode: CursorMode = 'default';

  const setMode = (target: EventTarget | null) => {
    const next = resolveMode(target);
    if (next === mode) return;
    mode = next;
    root.dataset.mode = next;
  };

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    root.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    if (!visible) { visible = true; root.classList.add('is-on'); }
  }, { passive: true });

  document.addEventListener('pointerover', (e) => setMode(e.target), { passive: true });

  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    root.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    setMode(e.target);
    root.classList.add('is-down');
    if (sparks) {
      if (burstRaf) cancelAnimationFrame(burstRaf);
      sparks.classList.remove('is-burst');
      burstRaf = requestAnimationFrame(() => { burstRaf = 0; sparks.classList.add('is-burst'); });
    }
  }, { passive: true });

  const release = () => root.classList.remove('is-down');
  window.addEventListener('pointerup', release, { passive: true });
  window.addEventListener('pointercancel', release, { passive: true });
  window.addEventListener('blur', release);

  document.documentElement.addEventListener('pointerleave', (e) => {
    if (e.relatedTarget === null) { visible = false; root.classList.remove('is-on'); }
  });
}
