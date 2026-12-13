/* Spring-mass-damper physics for the Home kinetic deck and mechanical switchboard.
   Zero idle animation: rAF runs strictly during user gestures and spring settling.
   Related: @src/components/home/ImpactStrip.astro @src/lib/impact-instruments.ts */

import { mountImpactInstruments } from './impact-instruments';

interface Spring { pos: number; vel: number; target: number }
const makeSpring = (v = 0): Spring => ({ pos: v, vel: 0, target: v });

function stepSpring(s: Spring, dt: number, k = 320, c = 25): boolean {
  s.vel += (-k * (s.pos - s.target) - c * s.vel) * dt;
  s.pos += s.vel * dt;
  if (Math.abs(s.pos - s.target) < 0.15 && Math.abs(s.vel) < 0.8) {
    s.pos = s.target; s.vel = 0; return false;
  }
  return true;
}

export function mountBentoPhysics(root: HTMLElement): void {
  if (root.dataset.ksBound) return;
  root.dataset.ksBound = '1';
  mountImpactInstruments(root);

  const pad = root.querySelector<HTMLElement>('[data-ks-pad]');
  const stack = root.querySelector<HTMLElement>('[data-ks-stack]');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-ks-tab]'));
  const plates = Array.from(root.querySelectorAll<HTMLElement>('[data-ks-plate]'));
  const total = plates.length;
  if (!pad || !stack || !total) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;
  let active = 0, raf = 0, lastT = 0;
  const sledX = makeSpring(), sledY = makeSpring(), dragX = makeSpring(), tiltX = makeSpring(), tiltY = makeSpring();

  const syncSled = (snap: boolean) => {
    const btn = tabs[active];
    if (!btn) return;
    pad.style.setProperty('--sled-w', `${btn.offsetWidth}px`);
    pad.style.setProperty('--sled-h', `${btn.offsetHeight}px`);
    sledX.target = btn.offsetLeft; sledY.target = btn.offsetTop;
    if (snap || reduced) {
      sledX.pos = sledX.target; sledY.pos = sledY.target; sledX.vel = sledY.vel = 0;
      pad.style.setProperty('--sled-x', `${sledX.pos}px`);
      pad.style.setProperty('--sled-y', `${sledY.pos}px`);
    }
    pad.classList.add('is-measured');
  };

  const startLoop = () => { if (!raf && !reduced) { lastT = 0; raf = requestAnimationFrame(tick); } };

  function tick(now: number) {
    const dt = lastT ? Math.min((now - lastT) / 1000, 0.032) : 0.016;
    lastT = now;
    const moving = [
      stepSpring(sledX, dt, 350, 26), stepSpring(sledY, dt, 350, 26),
      stepSpring(dragX, dt, 300, 23), stepSpring(tiltX, dt, 220, 22), stepSpring(tiltY, dt, 220, 22),
    ].some(Boolean);
    pad!.style.setProperty('--sled-x', `${sledX.pos.toFixed(1)}px`);
    pad!.style.setProperty('--sled-y', `${sledY.pos.toFixed(1)}px`);
    const front = plates[active];
    if (front) {
      front.style.setProperty('--drag-x', `${dragX.pos.toFixed(1)}px`);
      front.style.setProperty('--drag-rot', `${(dragX.pos * 0.035).toFixed(2)}deg`);
      front.style.setProperty('--tilt-x', `${tiltX.pos.toFixed(2)}deg`);
      front.style.setProperty('--tilt-y', `${tiltY.pos.toFixed(2)}deg`);
    }
    if (moving) raf = requestAnimationFrame(tick);
    else { front?.classList.remove('is-physics'); raf = 0; }
  }

  const select = (next: number, focusTab = false, impX = 0, impV = 0) => {
    const prev = plates[active];
    prev?.classList.remove('is-physics', 'is-dragging');
    ['--drag-x', '--drag-rot', '--tilt-x', '--tilt-y'].forEach((k) => prev?.style.removeProperty(k));
    active = ((next % total) + total) % total;
    tabs.forEach((t, i) => {
      const on = i === active;
      t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focusTab) t.focus();
    });
    plates.forEach((p, i) => {
      const d = (i - active + total) % total;
      p.style.setProperty('--depth', String(d)); p.style.setProperty('--lift', '0');
      p.style.zIndex = String(total - d); p.classList.toggle('is-active', d === 0); p.inert = d !== 0;
    });
    tiltX.pos = tiltX.target = tiltY.pos = tiltY.target = 0;
    dragX.pos = reduced ? 0 : impX; dragX.vel = reduced ? 0 : impV; dragX.target = 0;
    if (!reduced && (impX || impV)) plates[active].classList.add('is-physics');
    syncSled(false); startLoop();
  };

  tabs.forEach((t, i) => t.addEventListener('click', () => { if (i !== active) select(i, false, i > active ? 28 : -28); }));
  root.addEventListener('click', (e) => { if ((e.target as HTMLElement | null)?.closest('[data-ks-next]')) select(active + 1, false, 34); });
  pad.addEventListener('keydown', (e) => {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: total - 1 };
    if (map[e.key] !== undefined) { e.preventDefault(); select(map[e.key], true, 22); }
  });

  let down = false, axis: 'none' | 'x' | 'y' = 'none', sx = 0, sy = 0, lx = 0, lt = 0, vx = 0;
  stack.addEventListener('pointerdown', (e) => {
    if ((e.pointerType === 'mouse' && e.button !== 0) || (e.target as HTMLElement).closest('button, a')) return;
    down = true; axis = 'none'; sx = lx = e.clientX; sy = e.clientY; lt = performance.now(); vx = 0;
  });
  stack.addEventListener('pointermove', (e) => {
    if (canHover && !down && !reduced) {
      const r = stack.getBoundingClientRect();
      tiltY.target = ((e.clientX - r.left) / r.width - 0.5) * 4.2;
      tiltX.target = -((e.clientY - r.top) / r.height - 0.5) * 3.4;
      plates[active]?.classList.add('is-physics'); startLoop(); return;
    }
    if (!down) return;
    const dx = e.clientX - sx, dy = e.clientY - sy, now = performance.now();
    if (axis === 'none' && Math.hypot(dx, dy) > 8) {
      axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (axis === 'x') { stack.setPointerCapture(e.pointerId); plates[active]?.classList.add('is-dragging', 'is-physics'); }
    }
    if (axis !== 'x') return;
    vx = (e.clientX - lx) / Math.max(8, now - lt); lx = e.clientX; lt = now;
    const pull = dx * 0.86, lift = Math.min(1, Math.abs(pull) / 125).toFixed(3);
    dragX.pos = dragX.target = pull; dragX.vel = 0;
    plates[active]?.style.setProperty('--drag-x', `${pull.toFixed(1)}px`);
    plates[active]?.style.setProperty('--drag-rot', `${(pull * 0.035).toFixed(2)}deg`);
    plates.forEach((p, i) => { if (i !== active) p.style.setProperty('--lift', lift); });
  }, { passive: true });

  const endDrag = (e: PointerEvent, cancel: boolean) => {
    if (!down) return;
    down = false;
    if (stack.hasPointerCapture(e.pointerId)) stack.releasePointerCapture(e.pointerId);
    plates.forEach((p) => p.style.setProperty('--lift', '0'));
    plates[active]?.classList.remove('is-dragging');
    if (axis === 'x') {
      const dx = e.clientX - sx;
      if (!cancel && (Math.abs(dx) > 56 || Math.abs(vx) > 0.42)) {
        const dir = (Math.abs(vx) > 0.42 ? vx : dx) < 0 ? 1 : -1;
        select(active + dir, false, dir * 36, vx * 180);
      } else { dragX.target = 0; dragX.vel = vx * 260; startLoop(); }
    }
    axis = 'none';
  };
  stack.addEventListener('pointerup', (e) => endDrag(e, false));
  stack.addEventListener('pointercancel', (e) => endDrag(e, true));
  stack.addEventListener('pointerleave', () => { if (!down && canHover) { tiltX.target = tiltY.target = 0; startLoop(); } });

  syncSled(true);
  if ('ResizeObserver' in window) new ResizeObserver(() => syncSled(true)).observe(pad);
}
