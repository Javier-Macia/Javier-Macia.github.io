/* Portrait adapter: mounts reusable 3D spin physics and drives the dizzy easter egg.
   Related: @src/lib/spin-3d.ts @src/components/home/HeroPortrait.astro */

import { mountSpin3D } from './spin-3d';

export function mountPortraitPhysics(stage: HTMLElement): void {
  if (stage.dataset.bound) return;
  stage.dataset.bound = '1';
  const card = stage.querySelector<HTMLElement>('.tilt-card');
  if (!card) return;

  let hits = 0;
  let streakTimer: number | undefined;
  let dizzyTimer: number | undefined;

  const triggerDizzy = () => {
    hits = 0;
    stage.classList.add('is-dizzy');
    clearTimeout(dizzyTimer);
    dizzyTimer = window.setTimeout(() => { stage.classList.remove('is-dizzy'); }, 3800);
  };

  mountSpin3D(card, {
    stage,
    interactive: Boolean(stage.dataset.interactive),
    onHit: () => {
      hits += 1;
      clearTimeout(streakTimer);
      streakTimer = window.setTimeout(() => { hits = 0; }, 2500);
      if (hits >= 10) triggerDizzy();
    },
    onShake: triggerDizzy,
  });
}
