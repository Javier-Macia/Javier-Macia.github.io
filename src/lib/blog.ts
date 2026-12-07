import { getCollection } from 'astro:content';
import { typesOf, urlOf, type ContentType } from '../config/content';
import { SITE } from '../config/site';

export interface BlogEntryItem {
  title: string;
  description: string;
  date: Date;
  dateStr: string;
  isoDate: string;
  autor: string;
  tags: string[];
  url: string;
  tipo: string;
}

export const formatRetroDate = (d: Date, locale = SITE.ogLocale.replace('_', '-')): string =>
  d.toLocaleDateString(locale, { day: '2-digit', month: '2-digit', year: 'numeric' });

export async function getGroupedBlogEntries(): Promise<{ type: ContentType; items: BlogEntryItem[] }[]> {
  return Promise.all(
    typesOf('blog').map(async (t) => {
      const entries = await getCollection(t.id as any, ({ data }: any) => !data.draft);
      const items = entries
        .map((p: any) => ({
          title: p.data.title,
          description: p.data.description,
          date: p.data.date,
          dateStr: formatRetroDate(p.data.date),
          isoDate: p.data.date.toISOString().slice(0, 10),
          autor: p.data.autor ?? 'javier',
          tags: p.data.tags ?? [],
          url: urlOf(t, p.id),
          tipo: t.label,
        }))
        .sort((a: BlogEntryItem, b: BlogEntryItem) => b.date.valueOf() - a.date.valueOf());
      return { type: t, items };
    })
  );
}

export async function getBlogEntries(): Promise<BlogEntryItem[]> {
  const grouped = await getGroupedBlogEntries();
  return grouped.flatMap((g) => g.items).sort((a, b) => b.date.valueOf() - a.date.valueOf());
}
