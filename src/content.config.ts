import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/*  Schema compartido. Si a un .md le falta un campo obligatorio,
 *  el build FALLA con el nombre del fichero. Nada se publica roto.
 */
const base = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  autor: z.string().default('javier'),
  banner: z.string().nullish(),
  keywords: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});

const md = (dir: string) => glob({ pattern: '**/*.md', base: `./src/content/${dir}` });

export const collections = {
  // Blog profesional. 'seccion' deja la puerta abierta a subsecciones.
  dev: defineCollection({
    loader: md('dev'),
    schema: base.extend({ seccion: z.string().default('articulos') }),
  }),

  // Blog personal, tipo "diario".
  diario: defineCollection({
    loader: md('diario'),
    schema: base,
  }),

  // Registro de avances y cambios de proyectos.
  noticias: defineCollection({
    loader: md('noticias'),
    schema: base,
  }),
};
