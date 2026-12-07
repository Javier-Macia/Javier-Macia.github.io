import { loadData } from '../lib/data';

interface SiteData {
  site: {
    url: string; title: string; description: string;
    lang: string; ogLocale: string; defaultImage: string;
  };
  person: {
    name: string; alternateName: string; url: string; image: string; email: string;
    jobTitle: string; description: string; twitter: string; alumniOf: string;
    sameAs: string[]; knowsAbout: string[];
  };
  feeds: { title: string; href: string }[];
}

/* Related: @src/data/site.yaml */
const data = loadData<SiteData>('site.yaml');

export const SITE = data.site;
export const PERSON = data.person;
export const FEEDS = data.feeds;
