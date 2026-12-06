export { site } from '../config';

export const langs = ['fa', 'en'] as const;
export type Lang = (typeof langs)[number];
export const dirOf = (l: Lang) => (l === 'fa' ? 'rtl' : 'ltr');
export const other = (l: Lang): Lang => (l === 'fa' ? 'en' : 'fa');
/** مسیر داخلی با پیشوند زبان. فارسی بدون پیشوند، انگلیسی زیر /en */
export const lp = (l: Lang, p = '/') => (l === 'fa' ? '' : '/en') + p;
export const num = (l: Lang, n: number) => (l === 'fa' ? n.toLocaleString('fa-IR') : String(n));
export const fmtDate = (l: Lang, d: Date) =>
  new Intl.DateTimeFormat(l === 'fa' ? 'fa-IR-u-ca-persian' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(d);
export const slugOf = (id: string) => id.split('/').slice(1).join('/');
export const langOf = (id: string) => id.split('/')[0] as Lang;
export const readMins = (body = '', l: Lang) => {
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / (l === 'fa' ? 170 : 210)));
};
