import { ui } from './ui';

export interface Period { start: string; end: string | null }

const f = ui.fechas;

/** "2025-03" -> "Marzo 2025" */
export function mesLargo(iso: string): string {
  const [y, m] = String(iso).split('-').map(Number);
  return `${f.meses[m - 1]} ${y}`;
}

/** Sum of all periods in months, inclusive of start and end month. */
export function duracion(periods: Period[]): string {
  const hoy = new Date();
  const meses = periods.reduce((acc, p) => {
    const [ys, ms] = String(p.start).split('-').map(Number);
    const [ye, me] = p.end
      ? String(p.end).split('-').map(Number)
      : [hoy.getFullYear(), hoy.getMonth() + 1];
    return acc + (ye - ys) * 12 + (me - ms) + 1;
  }, 0);

  const a = Math.floor(meses / 12);
  const m = meses % 12;
  const partes: string[] = [];
  if (a) partes.push(`${a} ${a > 1 ? f.anos : f.ano}`);
  if (m) partes.push(`${m} ${m > 1 ? f.meses_n : f.mes}`);
  return partes.join(` ${f.y} `) || `1 ${f.mes}`;
}

/** "Marzo 2025 - Actualidad"; several periods joined with " · ". */
export function rangoLargo(periods: Period[]): string {
  return periods
    .map((p) => `${mesLargo(p.start)} - ${p.end ? mesLargo(p.end) : f.actualidad}`)
    .join(' · ');
}

/** Sort key for "YYYY-MM"; undated items sort last. */
export const fechaOrden = (iso?: string): number =>
  iso ? Number(String(iso).replace('-', '')) : 0;
