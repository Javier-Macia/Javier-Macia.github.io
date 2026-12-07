import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../../config/site';
import { getBlogEntries } from '../../lib/blog';

export async function GET(context: APIContext) {
  const items = await getBlogEntries();

  return rss({
    title: 'Javier Maciá · Personal',
    description: 'Mi espacio personal: diario y cosas que no caben en un artículo.',
    site: context.site ?? SITE.url,
    customData: `<language>${SITE.lang}</language>`,
    items: items.map((p) => ({
      title: p.title,
      description: p.description,
      pubDate: p.date,
      link: p.url,
      categories: [p.tipo, ...p.tags],
      author: SITE.title,
    })),
  });
}
