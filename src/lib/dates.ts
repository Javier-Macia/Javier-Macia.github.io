const MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio',
               'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

export interface Period { start: string; end: string | null }

/** "2025-03" -> "Marzo 2025" */
export function mesLargo(iso: string): string {
  const [y, m] = String(iso).split('-').map(Number);
  return `${MESES[m - 1]} ${y}`;
}

/** Suma los meses de todos los periodos y los formatea. */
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
  if (a) partes.push(`${a} año${a > 1 ? 's' : ''}`);
  if (m) partes.push(`${m} mes${m > 1 ? 'es' : ''}`);
  return partes.join(' y ') || '1 mes';
}

/** "Marzo 2025 - Actualidad", o varias etapas unidas por · */
export function rangoLargo(periods: Period[]): string {
  return periods
    .map((p) => `${mesLargo(p.start)} - ${p.end ? mesLargo(p.end) : 'Actualidad'}`)
    .join(' · ');
}
