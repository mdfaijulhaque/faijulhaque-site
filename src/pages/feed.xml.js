import rss from '@astrojs/rss';
import settings from '../data/settings.json';
import { getWork, getBooks, getPosts, extraSections } from '../lib/content';

export async function GET(context) {
  const items = [
    ...(await getWork()).map((e) => ({ title: e.data.title, description: e.data.summary, pubDate: e.data.date, link: `/work/${e.id}/` })),
    ...(await getBooks()).map((e) => ({ title: `Book: ${e.data.title}`, description: e.data.readThisIf ? `Read this if ${e.data.readThisIf}` : (e.data.author ?? ''), pubDate: e.data.date, link: `/books/${e.id}/` })),
    ...(extraSections().length ? await getPosts() : []).filter((e) => extraSections().some((s) => s.slug === e.data.section))
      .map((e) => ({ title: e.data.title, description: e.data.summary, pubDate: e.data.date, link: `/${e.data.section}/${e.id}/` })),
  ].sort((a, b) => (b.pubDate ?? 0) - (a.pubDate ?? 0));
  return rss({ title: settings.name, description: settings.headline, site: context.site, items });
}
