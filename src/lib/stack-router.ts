/* Adaptive circuit router for StackList:
   - Desktop (>=820px): orthogonal PCB bus through inter-row corridors, chip gaps, and bottom rail.
   - Mobile (<820px): clean direct pins and smooth S-curves strictly under opaque chips/headers.
   Related: @src/lib/stack-constellation.ts @src/components/home/StackList.astro */

const NS = 'http://www.w3.org/2000/svg';
const el = <K extends keyof SVGElementTagNameMap>(t: K, a: Record<string, string>) => {
  const n = document.createElementNS(NS, t);
  for (const [k, v] of Object.entries(a)) n.setAttribute(k, v);
  return n;
};

interface ChipPos { name: string; cx: number; cy: number; top: number; bottom: number; left: number; right: number; row: number }
interface RowBand { top: number; bottom: number; chips: ChipPos[] }

function measureBoard(chips: HTMLButtonElement[], box: DOMRect) {
  const raw: ChipPos[] = chips.map((c) => {
    const r = c.getBoundingClientRect();
    return {
      name: c.dataset.tech ?? '',
      cx: r.left - box.left + r.width / 2,
      cy: r.top - box.top + r.height / 2,
      top: r.top - box.top,
      bottom: r.bottom - box.top,
      left: r.left - box.left,
      right: r.right - box.left,
      row: 0,
    };
  });
  const rows: RowBand[] = [];
  for (const item of [...raw].sort((a, b) => a.top - b.top)) {
    let idx = rows.findIndex((rw) => item.cy >= rw.top - 10 && item.cy <= rw.bottom + 10);
    if (idx === -1) { idx = rows.length; rows.push({ top: item.top, bottom: item.bottom, chips: [item] }); }
    else { rows[idx].top = Math.min(rows[idx].top, item.top); rows[idx].bottom = Math.max(rows[idx].bottom, item.bottom); rows[idx].chips.push(item); }
    item.row = idx;
  }
  rows.forEach((rw) => rw.chips.sort((a, b) => a.left - b.left));
  return { map: new Map(raw.map((r) => [r.name, r])), rows };
}

function roundedPolyline(pts: [number, number][], rad = 8): string {
  if (pts.length < 2) return '';
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1], [cx, cy] = pts[i], [nx, ny] = pts[i + 1];
    const v1x = cx - px, v1y = cy - py, l1 = Math.hypot(v1x, v1y) || 1;
    const v2x = nx - cx, v2y = ny - cy, l2 = Math.hypot(v2x, v2y) || 1;
    const r = Math.min(rad, l1 * 0.45, l2 * 0.45);
    d += ` L ${(cx - (v1x / l1) * r).toFixed(1)} ${(cy - (v1y / l1) * r).toFixed(1)}`;
    d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${(cx + (v2x / l2) * r).toFixed(1)} ${(cy + (v2y / l2) * r).toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  return `${d} L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
}

/** Finds the closest open horizontal gap between chips in an intermediate row. */
function findRowGapX(row: RowBand, idealX: number, boxW: number): number {
  const c = row.chips;
  if (!c.length) return idealX;
  const gaps: number[] = [Math.max(4, c[0].left - 9), Math.min(boxW - 4, c[c.length - 1].right + 9)];
  for (let i = 0; i < c.length - 1; i++) {
    if (c[i + 1].left - c[i].right >= 6) gaps.push((c[i].right + c[i + 1].left) / 2);
  }
  return gaps.reduce((best, g) => (Math.abs(g - idealX) < Math.abs(best - idealX) ? g : best), gaps[0]);
}

export function drawStackBus(svg: SVGSVGElement, chips: HTMLButtonElement[], hubName: string | null, targets: string[]): void {
  svg.replaceChildren();
  if (!hubName || !targets.length) return;
  const board = svg.parentElement;
  if (!board) return;
  const box = board.getBoundingClientRect();
  svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
  const { map, rows } = measureBoard(chips, box);
  const s = map.get(hubName);
  if (!s) return;

  const isMobile = window.innerWidth < 820;
  const valid = targets.map((n) => map.get(n)).filter((t): t is ChipPos => Boolean(t && t.name !== hubName));
  valid.sort((a, b) => a.cx - b.cx);
  const count = valid.length;

  valid.forEach((t, i) => {
    const spread = count > 1 ? i / (count - 1) - 0.5 : 0;
    const sx = Math.max(s.left + 9, Math.min(s.right - 9, s.cx + spread * Math.min(24, (s.right - s.left) * 0.4)));
    const shift = spread * 5;
    let d = '';
    let p0: [number, number] = [sx, s.bottom];
    let pN: [number, number] = [t.cx, t.top];

    if (t.row === s.row) {
      const rowChips = rows[s.row].chips;
      const si = rowChips.findIndex((c) => c.name === s.name);
      const ti = rowChips.findIndex((c) => c.name === t.name);
      if (Math.abs(si - ti) === 1) {
        const right = ti > si;
        p0 = [right ? s.right : s.left, s.cy];
        pN = [right ? t.left : t.right, t.cy];
        d = `M ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} L ${pN[0].toFixed(1)} ${pN[1].toFixed(1)}`;
      } else {
        /* Stay tightly under the current row (10-14px below), never shooting to the top. */
        const gy = rows[s.row].bottom + 10 + Math.abs(shift) * 0.9;
        p0 = [sx, s.bottom]; pN = [t.cx, t.bottom];
        d = roundedPolyline([p0, [sx, gy], [t.cx, gy], pN], 7);
      }
    } else if (isMobile || Math.abs(t.row - s.row) > 2) {
      const down = t.row > s.row;
      p0 = [sx, down ? s.bottom : s.top];
      pN = [t.cx, down ? t.top : t.bottom];
      const midY = (p0[1] + pN[1]) / 2;
      d = `M ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} C ${p0[0].toFixed(1)} ${midY.toFixed(1)}, ${pN[0].toFixed(1)} ${midY.toFixed(1)}, ${pN[0].toFixed(1)} ${pN[1].toFixed(1)}`;
    } else if (Math.abs(t.row - s.row) === 1) {
      const down = t.row > s.row;
      const lo = Math.min(s.row, t.row), hi = Math.max(s.row, t.row);
      const gy = (rows[lo].bottom + rows[hi].top) / 2 + shift;
      p0 = [sx, down ? s.bottom : s.top]; pN = [t.cx, down ? t.top : t.bottom];
      d = roundedPolyline([p0, [sx, gy], [t.cx, gy], pN], 8);
    } else {
      const down = t.row > s.row;
      const midRow = rows[s.row + (down ? 1 : -1)];
      const gapX = findRowGapX(midRow, (sx + t.cx) / 2, box.width);
      const g1 = down ? (s.bottom + midRow.top) / 2 + shift : (midRow.bottom + s.top) / 2 + shift;
      const g2 = down ? (midRow.bottom + t.top) / 2 + shift : (t.bottom + midRow.top) / 2 + shift;
      p0 = [sx, down ? s.bottom : s.top]; pN = [t.cx, down ? t.top : t.bottom];
      d = roundedPolyline([p0, [sx, g1], [gapX, g1], [gapX, g2], [t.cx, g2], pN], 8);
    }

    const g = el('g', { class: 'wire-group', style: `--wi:${i}` });
    g.append(
      el('path', { d, class: 'wire-halo' }),
      el('path', { d, class: 'wire-line' }),
      el('circle', { cx: p0[0].toFixed(1), cy: p0[1].toFixed(1), r: '3', class: 'wire-port' }),
      el('circle', { cx: pN[0].toFixed(1), cy: pN[1].toFixed(1), r: '3', class: 'wire-port' }),
    );
    svg.appendChild(g);
  });
}
