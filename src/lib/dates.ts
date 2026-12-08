import { ui } from './ui';
import {
  formatearDuracion,
  mesesTrabajados,
  type Period,
} from './experience-duration';

export type { Period };

const f = ui.fechas;

/** "2025-03" -> "Marzo 2025", "2023" -> "2023" */
export function mesLargo(iso: string): string {
  const [y, m] = String(iso).split('-').map(Number);
  return m ? `${f.meses[m - 1]} ${y}` : String(y);
}

/** Sum of all periods in months, inclusive of start and end month. */
export function duracion(periods: Period[]): string {
  return formatearDuracion(mesesTrabajados(periods), f);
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
