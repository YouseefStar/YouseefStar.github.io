import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { pageMeta } from '../../data/pages';

export async function GET(context) {
  const posts = (await getCollection('writings', (e) => e.id.startsWith('en/'))).sort((a, b) => +b.data.date - +a.data.date);
  const meta = pageMeta.rss.en;
  return rss({
    title: meta.title, description: meta.description, site: context.site, trailingSlash: true,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/en/writings/${p.id.split('/')[1]}/` })),
    customData: '<language>en-US</language>',
  });
}
