import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { pageMeta } from '../data/pages';

export async function GET(context) {
  const posts = (await getCollection('writings', (e) => e.id.startsWith('fa/'))).sort((a, b) => +b.data.date - +a.data.date);
  const meta = pageMeta.rss.fa;
  return rss({
    title: meta.title, description: meta.description, site: context.site, trailingSlash: true,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/writings/${p.id.split('/')[1]}/` })),
    customData: '<language>fa-IR</language>',
  });
}
