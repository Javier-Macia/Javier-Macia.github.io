import { loadData } from './data';
import type { IconName } from '../config/icons';

interface Link { href: string; label: string; icon: IconName }

export interface Ui {
  marca: { iniciales: string; nombre: string };
  nav: { aria: string; abrir_menu: string; cerrar_menu: string; enlaces: Link[] };
  tema: { a_oscuro: string; a_claro: string };
  comun: Record<'saltar' | 'volver_arriba' | 'copiar' | 'copiar_aria' | 'copiado' | 'error_copia', string>;
  pie: { aria: string; copyright: string; perfiles: Link[] };
  fechas: {
    meses: string[]; actualidad: string;
    ano: string; anos: string; mes: string; meses_n: string; y: string;
  };
  paginas: Record<'inicio' | 'cv' | 'dev' | 'no_encontrada', { titulo: string; descripcion?: string }>;
  inicio: Record<'stack_titulo' | 'escrito_titulo' | 'escrito_vacio' | 'ver_todo' | 'seguir_titulo', string>;
  posts: Record<'dev_tipo' | 'dev_cta' | 'personal_cta', string>;
  espacios: Record<string, { label: string; tagline: string }>;
  tipos: Record<string, { label: string; tagline: string }>;
  cv: Record<string, string>;
  dev: Record<'contador_uno' | 'contador_varios' | 'vacio' | 'volver' | 'insignia', string>;
  no_encontrada: Record<'codigo' | 'titulo' | 'texto' | 'inicio' | 'dev', string>;
}

/** Parsed once per build. Related: @src/data/ui.yaml */
export const ui = loadData<Ui>('ui.yaml');

/** Replaces {key} placeholders: t('{n} items', { n: 3 }). */
export function t(text: string, vars: Record<string, string | number> = {}): string {
  return text.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? String(vars[key]) : match));
}
