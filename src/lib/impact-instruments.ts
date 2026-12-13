/* Delegated click handlers for tactile instruments inside each specimen plate.
   Related: @src/components/home/ImpactExhibits.astro @src/lib/bento-physics.ts */

export function mountImpactInstruments(root: HTMLElement): void {
  let copyTimer: number | undefined;

  root.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    const pkgBtn = target.closest<HTMLButtonElement>('[data-pkg-btn]');
    if (pkgBtn) {
      const box = pkgBtn.closest<HTMLElement>('[data-pkg-box]');
      if (!box) return;
      box.querySelectorAll<HTMLButtonElement>('[data-pkg-btn]').forEach((b) => {
        const on = b === pkgBtn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      const code = box.querySelector<HTMLElement>('[data-pkg-code]');
      const desc = box.querySelector<HTMLElement>('[data-pkg-desc]');
      if (code && pkgBtn.dataset.cmd) code.textContent = pkgBtn.dataset.cmd;
      if (desc && pkgBtn.dataset.desc) desc.textContent = pkgBtn.dataset.desc;
      return;
    }

    const copyBtn = target.closest<HTMLButtonElement>('[data-pkg-copy]');
    if (copyBtn) {
      const box = copyBtn.closest<HTMLElement>('[data-pkg-box]');
      const cmd = box?.querySelector<HTMLElement>('[data-pkg-code]')?.textContent;
      const label = copyBtn.querySelector<HTMLElement>('[data-copy-txt]');
      if (cmd && navigator.clipboard) {
        navigator.clipboard.writeText(cmd).then(() => {
          if (!label) return;
          label.textContent = 'Copiado';
          clearTimeout(copyTimer);
          copyTimer = window.setTimeout(() => { label.textContent = 'Copiar'; }, 1600);
        }).catch(() => {});
      }
      return;
    }

    const stopBtn = target.closest<HTMLButtonElement>('[data-stop-btn]');
    if (stopBtn) {
      const box = stopBtn.closest<HTMLElement>('[data-trk-box]');
      const idx = stopBtn.dataset.stopBtn;
      if (!box || !idx) return;
      box.style.setProperty('--stop-idx', idx);
      box.querySelectorAll<HTMLButtonElement>('[data-stop-btn]').forEach((b) => {
        const on = b.dataset.stopBtn === idx;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      box.querySelectorAll<HTMLElement>('[data-stop-panel]').forEach((p) => {
        p.classList.toggle('is-on', p.dataset.stopPanel === idx);
      });
    }
  });
}
