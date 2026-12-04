import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../../config/site';
import { getType, urlOf } from '../../config/content';

/** Feed del blog profesional. Sustituye a jekyll-feed. */
export async function GET(context: APIContext) {
  const type = getType('dev');
  const posts = (await getCollection('dev', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  return rss({
    title: 'Javier Maciá · Dev',
    description:
      'Artículos técnicos sobre Drupal, PHP, arquitectura y desarrollo web.',
    site: context.site ?? SITE.url,
    customData: `<language>${SITE.lang}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: urlOf(type, post.id),
      categories: post.data.tags,
      author: SITE.title,
    })),
  });
}
