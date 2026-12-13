export interface Period {
  start: string;
  end: string | null;
}

export interface DurationLabels {
  ano: string;
  anos: string;
  mes: string;
  meses_n: string;
  y: string;
}

function toMonthIndex(iso: string): number {
  const [y, m] = String(iso).split('-').map(Number);
  if (!Number.isFinite(y)) return Number.NaN;
  const month = Number.isFinite(m) && m >= 1 && m <= 12 ? m : 1;
  return y * 12 + (month - 1);
}

/** Unique worked months across periods, merging overlaps so parallel jobs are not double-counted. */
export function mesesTrabajados(periods: Period[], hoy = new Date()): number {
  const currentIdx = hoy.getFullYear() * 12 + hoy.getMonth();
  const intervals = periods
    .map((p): [number, number] => [
      toMonthIndex(p.start),
      p.end ? toMonthIndex(p.end) : currentIdx,
    ])
    .filter(([s, e]) => Number.isFinite(s) && Number.isFinite(e) && s <= e)
    .sort((a, b) => a[0] - b[0]);

  if (intervals.length === 0) return 0;

  const merged: [number, number][] = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const prev = merged[merged.length - 1];
    const [s, e] = intervals[i];
    if (s <= prev[1] + 1) {
      prev[1] = Math.max(prev[1], e);
    } else {
      merged.push([s, e]);
    }
  }

  return merged.reduce((acc, [s, e]) => acc + (e - s + 1), 0);
}

/** Formats a month count as "X años y Y meses" using localized labels. */
export function formatearDuracion(meses: number, labels: DurationLabels): string {
  const a = Math.floor(meses / 12);
  const m = meses % 12;
  const partes: string[] = [];
  if (a) partes.push(`${a} ${a > 1 ? labels.anos : labels.ano}`);
  if (m) partes.push(`${m} ${m > 1 ? labels.meses_n : labels.mes}`);
  return partes.join(` ${labels.y} `) || `1 ${labels.mes}`;
}
