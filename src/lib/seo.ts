import { site, type Lang } from './i18n';
import { sameAs } from '../data/contact';
import { ogImg } from './img';

/** آدرس مطلق با دامنه‌ی رسمی سایت */
export const abs = (p: string) => new URL(p, site.url).href;
export const inLang = (lang: Lang) => site.locales[lang];

export const crumbs = (items: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

const knowsAbout = [
  'Web development',
  'Artificial intelligence',
  'Applied AI',
  'Product design',
  'User experience',
  'Algorithms',
  'Linux',
  'Space systems engineering',
  'Satellite software',
  'Discrete mathematics',
];

export const personLd = (lang: Lang, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': site.url + '/#person',
  name: site.person,
  alternateName: [site.name, 'یوسف'],
  givenName: site.person,
  url: site.url + '/',
  mainEntityOfPage: { '@id': site.url + '/#website' },
  image: { '@type': 'ImageObject', url: abs('/img/og/1462331940025-496dfbfc7564.jpg'), width: 1200, height: 630 },
  logo: { '@type': 'ImageObject', url: abs('/logo.png') },
  email: 'mailto:' + site.email,
  jobTitle: lang === 'fa' ? 'سازنده مستقل محصولات دیجیتال' : 'Independent Product Builder',
  description,
  knowsAbout,
  knowsLanguage: ['fa-IR', 'en'],
  nationality: { '@type': 'Country', name: 'Iran' },
  address: { '@type': 'PostalAddress', addressCountry: 'IR' },
  brand: { '@type': 'Brand', name: site.name, url: site.url + '/' },
  sameAs: sameAs(),
});

export const websiteLd = (lang: Lang, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': site.url + '/#website',
  name: site.name,
  alternateName: lang === 'fa' ? 'یوسف استار' : site.name,
  url: site.url + '/',
  description,
  inLanguage: ['fa-IR', 'en-US'],
  publisher: { '@id': site.url + '/#person' },
  copyrightHolder: { '@id': site.url + '/#person' },
});

/** صفحه‌ی اصلی، صفحه‌ی پروفایل یک شخص است */
export const profilePageLd = (lang: Lang, path: string, name: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': abs(path) + '#webpage',
  url: abs(path),
  name,
  description,
  inLanguage: inLang(lang),
  isPartOf: { '@id': site.url + '/#website' },
  about: { '@id': site.url + '/#person' },
  mainEntity: { '@id': site.url + '/#person' },
  primaryImageOfPage: { '@type': 'ImageObject', url: abs('/og.png'), width: 1200, height: 630 },
});

/** صفحهٔ «درباره من» */
export const aboutPageLd = (lang: Lang, path: string, name: string, description: string, image: string) => ({
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': abs(path) + '#webpage',
  url: abs(path),
  name,
  description,
  inLanguage: inLang(lang),
  isPartOf: { '@id': site.url + '/#website' },
  about: { '@id': site.url + '/#person' },
  mainEntity: { '@id': site.url + '/#person' },
  primaryImageOfPage: { '@type': 'ImageObject', url: abs(ogImg(image)), width: 1200, height: 630 },
});

/** پوشش WebPage برای صفحه‌های داخلی؛ به WebSite و Person وصل می‌شود */
export const webPageLd = (lang: Lang, path: string, name: string, description: string, image?: string) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': abs(path) + '#webpage',
  url: abs(path),
  name,
  description,
  inLanguage: inLang(lang),
  isPartOf: { '@id': site.url + '/#website' },
  about: { '@id': site.url + '/#person' },
  ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(ogImg(image)), width: 1200, height: 630 } } : {}),
});
