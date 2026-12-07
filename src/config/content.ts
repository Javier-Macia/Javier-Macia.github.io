/* Content type registry. To add a type ("Reseñas", "Notas"...):
   1. create src/content/<id>/
   2. add an entry to CONTENT_TYPES below and its text under `tipos` in src/data/ui.yaml
   3. register the collection in src/content.config.ts
   Landing pages and post routes are generated from this list. */

import type { IconName } from './icons';
import { ui } from '../lib/ui';

export type SpaceId = 'dev' | 'blog';

export interface Space {
  id: SpaceId;
  label: string;
  /** Value of data-section; selects the accent in tokens.css. */
  section: SpaceId;
  base: string;
  tagline: string;
  icon: IconName;
}

export interface ContentType {
  /** Collection name and folder name in src/content/. */
  id: string;
  space: SpaceId;
  label: string;
  tagline: string;
  icon: IconName;
}

const space = (id: SpaceId, base: string, icon: IconName): Space => ({
  id, section: id, base, icon, ...ui.espacios[id],
});

const type = (id: string, sp: SpaceId, icon: IconName): ContentType => ({
  id, space: sp, icon, ...ui.tipos[id],
});

export const SPACES: Record<SpaceId, Space> = {
  dev: space('dev', '/dev', 'dev'),
  blog: space('blog', '/blog', 'personal'),
};

export const CONTENT_TYPES: ContentType[] = [
  type('dev', 'dev', 'block'),
  type('diario', 'blog', 'doc'),
  type('noticias', 'blog', 'doc'),
];

export const getType = (id: string): ContentType => {
  const t = CONTENT_TYPES.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown content type: "${id}"`);
  return t;
};

export const typesOf = (sp: SpaceId): ContentType[] =>
  CONTENT_TYPES.filter((t) => t.space === sp);

/** A space with a single type of the same id adds no URL segment (/dev/<slug>/). */
export const baseOf = (t: ContentType): string => {
  const sp = SPACES[t.space];
  return typesOf(t.space).length === 1 && t.id === t.space
    ? sp.base
    : `${sp.base}/${t.id}`;
};

export const urlOf = (t: ContentType, slug: string): string =>
  `${baseOf(t)}/${slug}/`.replace(/\/+/g, '/');
