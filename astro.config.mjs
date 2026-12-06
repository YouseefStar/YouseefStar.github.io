import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// دامنه فقط در src/config.ts تعریف شده است
import { SITE_URL } from './src/config.ts';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  compressHTML: true,
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [
    sitemap({
      // hreflang داخل sitemap هم ساخته می‌شود
      i18n: { defaultLocale: 'fa', locales: { fa: 'fa-IR', en: 'en-US' } },
      filter: (page) => !page.includes('/404'),
      // اولویت و بازه‌ی به‌روزرسانی برای خزش دقیق‌تر گوگل
      serialize(item) {
        const path = item.url.replace(SITE_URL, '') || '/';
        const depth = path.split('/').filter(Boolean).length;
        item.lastmod = new Date().toISOString();
        if (path === '/' || path === '/en/') {
          item.changefreq = 'weekly';
          item.priority = 1.0;
        } else if (depth >= 2) {
          item.changefreq = 'monthly';
          item.priority = 0.7;
        } else {
          item.changefreq = 'weekly';
          item.priority = 0.9;
        }
        return item;
      },
    }),
  ],
});
