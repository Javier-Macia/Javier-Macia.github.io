import fs from 'node:fs';
import path from 'node:path';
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
  inicio: Record<'stack_titulo' | 'escrito_titulo' | 'escrito_vacio' | 'ver_todo' | 'seguir_titulo' | 'experiencia_tiempo', string>;
  posts: Record<'dev_tipo' | 'dev_cta' | 'personal_cta', string>;
  espacios: Record<string, { label: string; tagline: string }>;
  tipos: Record<string, { label: string; tagline: string }>;
  cv: Record<string, string>;
  dev: Record<'contador_uno' | 'contador_varios' | 'vacio' | 'volver' | 'insignia', string>;
  no_encontrada: Record<'codigo' | 'titulo' | 'texto' | 'inicio' | 'dev', string>;
  comentarios: { titulo: string };
  blog: {
    titulo: string; tagline: string; winbar: string; marquee: string;
    titulo_inicio: string; descripcion_inicio: string; titulo_pagina: string;
    nav: Record<'inicio' | 'volver', string>;
    pie: Record<'copyright' | 'rss' | 'portada' | 'dev' | 'cv', string>;
    sidebar: Record<'autor_titulo' | 'autor_nombre' | 'autor_ubicacion' | 'secciones' | 'contacto' | 'enviar_correo' | 'visitas', string>;
    inicio: Record<
      'bienvenida_lead' | 'bienvenida_texto' | 'bienvenida_link' | 'canales' |
      'entrada_una' | 'entrada_varias' | 'ultima_entrada' | 'vacio' | 'etiquetas_aria' |
      'por' | 'leer_entrada' | 'anteriores' | 'ver_todas' | 'libro_firmas' |
      'libro_firmas_sub' | 'libro_firmas_ver' | 'suscripcion' | 'suscripcion_texto' |
      'resto_sitio' | 'portada_link',
      string
    >;
    todas: Record<'titulo' | 'descripcion' | 'encabezado', string>;
    tipo: Record<'titulo' | 'contador_uno' | 'contador_varias' | 'vacio' | 'volver' | 'mas_entradas', string>;
    paginacion: Record<'aria' | 'anterior' | 'siguiente', string>;
    buscador: Record<'label' | 'placeholder' | 'uno' | 'varios' | 'mostrando' | 'vacio', string>;
    libro_firmas: Record<'titulo' | 'descripcion' | 'encabezado' | 'subtitulo', string>;
  };
}

export const DEFAULT_LOCALE = 'es';
const cache = new Map<string, Ui>();

/** Loads UI strings for a locale (ui.<locale>.yaml, falling back to ui.yaml). Related: @src/data/ui.yaml */
export function getUi(locale = DEFAULT_LOCALE): Ui {
  const cached = cache.get(locale);
  if (cached) return cached;
  const localized = `ui.${locale}.yaml`;
  const hasLocalized = locale !== DEFAULT_LOCALE
    && fs.existsSync(path.join(process.cwd(), 'src', 'data', localized));
  const loaded = loadData<Ui>(hasLocalized ? localized : 'ui.yaml');
  cache.set(locale, loaded);
  return loaded;
}

/** Parsed once per build for the default locale. */
export const ui = getUi();

/** Replaces {key} placeholders: t('{n} items', { n: 3 }). */
export function t(text: string, vars: Record<string, string | number> = {}): string {
  return text.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? String(vars[key]) : match));
}
