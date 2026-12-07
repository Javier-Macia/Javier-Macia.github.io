/*  REGISTRO DE TIPOS DE CONTENIDO
 *  ──────────────────────────────
 *  Esto es el equivalente a definir content types en Drupal.
 *  Para añadir un tipo nuevo ("Cosas sobre mí", "Reseñas", "Notas"...):
 *    1. crea la carpeta  src/content/<id>/
 *    2. añade una entrada aquí
 *    3. registra la colección en src/content.config.ts
 *  Las landing pages y las rutas de cada post se generan solas.
 */

export type SpaceId = 'dev' | 'blog';

export interface Space {
  id: SpaceId;
  label: string;
  /** Valor de data-section => decide la identidad visual (ver tokens.css) */
  section: SpaceId;
  base: string;
  tagline: string;
  icon: string;
}

export interface ContentType {
  /** id = nombre de la colección = nombre de la carpeta en src/content/ */
  id: string;
  space: SpaceId;
  label: string;
  tagline: string;
  icon: string;
}

export const SPACES: Record<SpaceId, Space> = {
  dev: {
    id: 'dev',
    label: 'Dev',
    section: 'dev',
    base: '/dev',
    tagline: 'Artículos técnicos: Drupal, PHP, arquitectura y lo que vaya aprendiendo.',
    icon: 'bx-code-alt',
  },
  blog: {
    id: 'blog',
    label: 'Personal',
    section: 'blog',
    base: '/blog',
    tagline: 'Mi espacio personal. Lo que no cabe en un artículo técnico.',
    icon: 'bx-happy-beaming',
  },
};

export const CONTENT_TYPES: ContentType[] = [
  {
    id: 'dev',
    space: 'dev',
    label: 'Artículos',
    tagline: 'Notas técnicas y cosas que me encuentro trabajando.',
    icon: 'bx-code-block',
  },
  {
    id: 'diario',
    space: 'blog',
    label: 'Diario',
    tagline: 'Entradas sueltas, sin pretensión de artículo.',
    icon: 'bx-file-blank',
  },
];

/* ── helpers ─────────────────────────────────────────────────────────────── */

export const getType = (id: string): ContentType => {
  const t = CONTENT_TYPES.find((x) => x.id === id);
  if (!t) throw new Error(`Tipo de contenido desconocido: "${id}"`);
  return t;
};

export const typesOf = (space: SpaceId): ContentType[] =>
  CONTENT_TYPES.filter((t) => t.space === space);

/** URL base del tipo. En /dev/ el tipo único no añade segmento. */
export const baseOf = (t: ContentType): string => {
  const space = SPACES[t.space];
  return typesOf(t.space).length === 1 && t.id === t.space
    ? space.base
    : `${space.base}/${t.id}`;
};

/** URL final de un post */
export const urlOf = (t: ContentType, slug: string): string =>
  `${baseOf(t)}/${slug}/`.replace(/\/+/g, '/');
