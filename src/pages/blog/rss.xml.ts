import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../../config/site';
import { typesOf, urlOf } from '../../config/content';

/** Feed del espacio personal: mezcla todos sus tipos de contenido.
 *  Al añadir un tipo nuevo al registro entra aquí automáticamente. */
export async function GET(context: APIContext) {
  const types = typesOf('blog');

  const grouped = await Promise.all(
    types.map(async (type) => {
      const entries = await getCollection(
        type.id as any,
        ({ data }: any) => !data.draft
      );
      return entries.map((post: any) => ({
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.date,
        link: urlOf(type, post.id),
        categories: [type.label, ...(post.data.tags ?? [])],
        author: SITE.title,
      }));
    })
  );

  const items = grouped
    .flat()
    .sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: 'Javier Maciá · Personal',
    description: 'Mi espacio personal: diario y cosas que no caben en un artículo.',
    site: context.site ?? SITE.url,
    customData: `<language>${SITE.lang}</language>`,
    items,
  });
}
