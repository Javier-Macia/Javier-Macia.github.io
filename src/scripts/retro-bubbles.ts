/* Interactive pixel bubble pop, flood and auto-clear controller for /blog/. */
import { createPopPlayer } from './bubble-audio';

export function initRetroBubbles(): void {
  const box = document.getElementById('r-bubbles');
  const moreBtn = document.getElementById('r-more-bubbles') as HTMLButtonElement | null;
  if (!box || !moreBtn) return;

  const template = box.querySelector('.r-bubble');
  const playPop = createPopPlayer('/assets/audio/bubble-pop.mp3');
  let pops = 0;
  let stage = 0;
  let flood = false;
  let clearing = false;
  let idleTimer: ReturnType<typeof setTimeout> | undefined;

  const resetState = () => {
    flood = false;
    clearing = false;
    pops = 0;
    stage = 0;
    moreBtn.hidden = true;
    moreBtn.textContent = '¿Más burbujas?';
  };

  const resetIdle = () => {
    if (!flood || clearing) return;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(clearExtra, 6000);
  };

  const clearExtra = () => {
    clearing = true;
    moreBtn.hidden = true;
    const extras = Array.from(box.querySelectorAll('.r-bubble--extra'));
    if (!extras.length) {
      resetState();
      return;
    }
    extras.forEach((el, idx) => {
      setTimeout(() => {
        if (!el.classList.contains('is-popped')) {
          playPop();
          el.classList.add('is-popped');
        }
        setTimeout(() => el.remove(), 300);
        if (idx === extras.length - 1) {
          setTimeout(resetState, 320);
        }
      }, idx * 55);
    });
  };

  const bindBubble = (b: Element) => {
    b.addEventListener('click', () => {
      if (b.classList.contains('is-popped')) return;
      playPop();
      b.classList.add('is-popped');
      if (!b.classList.contains('r-bubble--extra')) {
        setTimeout(() => b.classList.remove('is-popped'), 4000);
      }
      if (flood) {
        resetIdle();
        if (stage === 1) {
          pops += 1;
          if (pops >= 10) {
            moreBtn.textContent = '¿AÚN MÁS BURBUJAS?';
            moreBtn.hidden = false;
          }
        }
      } else {
        pops += 1;
        if (pops >= 5) moreBtn.hidden = false;
      }
    });
  };

  box.querySelectorAll('.r-bubble').forEach(bindBubble);

  moreBtn.addEventListener('click', () => {
    if (!template || clearing || stage >= 2) return;
    moreBtn.hidden = true;
    clearTimeout(idleTimer);
    flood = true;
    clearing = false;
    stage += 1;
    pops = 0;

    const count = stage === 1 ? 24 : 36;
    const specs = Array.from({ length: count }, () => ({
      size: 20 + Math.floor(Math.random() * 24),
      top: 6 + Math.floor(Math.random() * 82),
      side: Math.random() < 0.5 ? 'left' : 'right',
      offset: 1 + Math.floor(Math.random() * 13),
    })).sort((a, b) => b.top - a.top);

    specs.forEach((s, idx) => {
      setTimeout(() => {
        if (clearing) return;
        const clone = template.cloneNode(true) as HTMLElement;
        clone.classList.remove('is-popped');
        clone.classList.add('r-bubble--extra', 'r-bubble--entering');
        clone.setAttribute(
          'style',
          `width:${s.size}px;height:${s.size}px;top:${s.top}%;${s.side}:${s.offset}%`
        );
        bindBubble(clone);
        box.appendChild(clone);
        playPop();
        if (idx === specs.length - 1) resetIdle();
      }, idx * 55);
    });
  });
}

initRetroBubbles();
