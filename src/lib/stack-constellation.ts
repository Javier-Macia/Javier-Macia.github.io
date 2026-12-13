/* Interactive CV ecosystem lens and skill circuit controller for StackList.
   Related: @src/components/home/StackList.astro @src/lib/stack-data.ts @src/lib/stack-router.ts */

import { ECOSYSTEMS, TECH_INFO, getTechLinks } from './stack-data';
import { drawStackBus } from './stack-router';

export function mountStackConstellation(root: HTMLElement): void {
  if (root.dataset.constellationBound) return;
  root.dataset.constellationBound = '1';

  const svg = root.querySelector<SVGSVGElement>('[data-wires]');
  const titleEl = root.querySelector<HTMLElement>('[data-ro-title]');
  const subEl = root.querySelector<HTMLElement>('[data-ro-sub]');
  const peersEl = root.querySelector<HTMLElement>('[data-ro-peers]');
  const chips = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-tech]'));
  const lenses = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-lens]'));
  if (!svg || !titleEl || !subEl || !peersEl || !chips.length) return;

  let pinnedTech: string | null = null;
  let activeLens: string | null = null;
  let currentHub: string | null = null;
  let currentTargets: string[] = [];

  const renderState = (hub: string | null, targets: string[], title: string, sub: string) => {
    currentHub = hub;
    currentTargets = targets;
    const set = new Set(targets);

    chips.forEach((c) => {
      const n = c.dataset.tech ?? '';
      const isHub = n === hub;
      const isLinked = !isHub && set.has(n);
      c.classList.toggle('is-active', isHub);
      c.classList.toggle('is-linked', isLinked);
      c.classList.toggle('is-dim', Boolean(hub && !isHub && !isLinked));
      c.setAttribute('aria-pressed', String(isHub));
    });

    lenses.forEach((b) => {
      const id = b.dataset.lens ?? '';
      const on = id ? activeLens === id : !activeLens && !pinnedTech;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });

    titleEl.textContent = title;
    subEl.textContent = sub;
    peersEl.replaceChildren();
    targets.filter((t) => t !== hub).forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ro-pill';
      btn.textContent = t;
      btn.dataset.hop = t;
      peersEl.appendChild(btn);
    });

    drawStackBus(svg, chips, hub, targets);
  };

  const showIdle = () => renderState(null, [], titleEl.dataset.idleTitle ?? '', subEl.dataset.idleSub ?? '');
  const showTech = (name: string) => {
    const info = TECH_INFO[name];
    renderState(name, getTechLinks(name), `${name} · ${info?.role ?? ''}`, info ? `En mi CV: ${info.cv}` : '');
  };
  const showLens = (id: string) => {
    const lens = ECOSYSTEMS.find((l) => l.id === id);
    if (!lens) return showIdle();
    renderState(lens.hub, lens.nodes, `Ecosistema ${lens.label}`, lens.summary);
  };

  const restorePinned = () => {
    if (pinnedTech) showTech(pinnedTech);
    else if (activeLens) showLens(activeLens);
    else showIdle();
  };

  chips.forEach((c) => {
    const name = c.dataset.tech ?? '';
    c.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && !pinnedTech && !activeLens) showTech(name);
    });
    c.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && !pinnedTech && !activeLens) showIdle();
    });
    c.addEventListener('click', () => {
      activeLens = null;
      pinnedTech = pinnedTech === name ? null : name;
      restorePinned();
    });
  });

  lenses.forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.lens ?? '';
    pinnedTech = null;
    activeLens = !id || activeLens === id ? null : id;
    restorePinned();
  }));

  peersEl.addEventListener('click', (e) => {
    const hop = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-hop]')?.dataset.hop;
    if (hop) { activeLens = null; pinnedTech = hop; showTech(hop); }
  });

  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (pinnedTech || activeLens)) { pinnedTech = activeLens = null; showIdle(); }
  });
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => { if (currentHub) drawStackBus(svg, chips, currentHub, currentTargets); }).observe(root);
  }
}
