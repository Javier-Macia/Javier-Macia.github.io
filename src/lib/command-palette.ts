/* Global command palette controller (stays in regular DOM stacking below CustomCursor).
   Related: @src/components/CommandPalette.astro @src/components/CustomCursor.astro */

export function mountCommandPalette(overlay: HTMLElement): void {
  if (overlay.dataset.bound) return;
  overlay.dataset.bound = '1';

  const input = overlay.querySelector<HTMLInputElement>('[data-cmdk-input]');
  const items = Array.from(overlay.querySelectorAll<HTMLElement>('[data-cmdk-item]'));
  const empty = overlay.querySelector<HTMLElement>('[data-cmdk-empty]');
  let activeIdx = 0;
  let prevFocus: HTMLElement | null = null;

  const visibleItems = () => items.filter((el) => !el.hidden);

  const syncActive = (idx: number) => {
    const list = visibleItems();
    if (!list.length) { activeIdx = -1; return; }
    activeIdx = (idx + list.length) % list.length;
    list.forEach((el, i) => el.classList.toggle('is-selected', i === activeIdx));
    list[activeIdx]?.scrollIntoView({ block: 'nearest' });
  };

  const filter = (query: string) => {
    const q = query.trim().toLowerCase();
    let shown = 0;
    for (const el of items) {
      const hay = (el.dataset.search ?? el.textContent ?? '').toLowerCase();
      const match = !q || hay.includes(q);
      el.hidden = !match;
      if (match) shown++;
    }
    if (empty) empty.hidden = shown > 0;
    syncActive(0);
  };

  const open = () => {
    if (!overlay.hidden) return;
    prevFocus = document.activeElement as HTMLElement | null;
    if (input) input.value = '';
    filter('');
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    input?.focus();
  };

  const close = () => {
    if (overlay.hidden) return;
    overlay.hidden = true;
    document.body.style.overflow = '';
    prevFocus?.focus?.();
  };

  const runItem = (el: HTMLElement) => {
    const action = el.dataset.action;
    if (action === 'theme') { document.getElementById('theme')?.click(); close(); return; }
    if (action === 'copy-email') {
      navigator.clipboard?.writeText(el.dataset.email ?? '').catch(() => {});
      const note = el.querySelector<HTMLElement>('[data-cmdk-note]');
      if (note) {
        const prev = note.textContent;
        note.textContent = '¡Copiado!';
        window.setTimeout(() => { note.textContent = prev; close(); }, 550);
        return;
      }
      close();
      return;
    }
    const href = el.getAttribute('href');
    if (href) { close(); window.location.assign(href); }
  };

  document.querySelectorAll('[data-cmdk-open]').forEach((btn) => btn.addEventListener('click', open));

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (overlay.hidden) open(); else close();
    } else if (e.key === 'Escape' && !overlay.hidden) {
      e.preventDefault();
      close();
    }
  });

  input?.addEventListener('input', () => filter(input.value));

  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); syncActive(activeIdx + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); syncActive(activeIdx - 1); }
    else if (e.key === 'Enter') {
      const current = visibleItems()[activeIdx];
      if (current) { e.preventDefault(); runItem(current); }
    } else if (e.key === 'Tab') {
      const focusables = [input, ...visibleItems()].filter((x): x is HTMLElement => Boolean(x));
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) { close(); return; }
    const item = (e.target as HTMLElement).closest<HTMLElement>('[data-cmdk-item]');
    if (item && item.tagName !== 'A') runItem(item);
    else if (item) close();
  });
}
