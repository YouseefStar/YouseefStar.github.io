import { getCollection } from 'astro:content';
import type { Lang } from './i18n';

export async function getProjects(lang: Lang) {
  return (await getCollection('projects', (e) => e.id.startsWith(lang + '/'))).sort((a, b) => a.data.order - b.data.order);
}
export async function getWritings(lang: Lang) {
  return (await getCollection('writings', (e) => e.id.startsWith(lang + '/'))).sort((a, b) => +b.data.date - +a.data.date);
}
