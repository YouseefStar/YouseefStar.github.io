import type { Lang } from '../lib/i18n';

/**
 * نظرهای مشتریان.
 *
 * نظرهای واقعی از API داشبورد مشتریان خوانده می‌شوند (آدرس در `REVIEWS_API`، فایل
 * `src/config.ts`). این فایل فقط دادهٔ اولیه/پشتیبان است: اگر API تنظیم نشده باشد یا
 * در دسترس نباشد، همین نظرها سمت سرور رندر می‌شوند تا بخش خالی و بی‌سئو نماند.
 */
type L<T> = Record<Lang, T>;

export type Testimonial = { quote: string; name: string; role: string; project?: string };

export const testimonials: L<Testimonial[]> = {
  fa: [
    {
      quote: 'محدودهٔ کار را از اول روشن کرد و هر هفته یک نسخهٔ قابل‌دیدن تحویل داد. چیزی که تحویل گرفتیم از چیزی که تصور می‌کردیم دقیق‌تر بود.',
      name: 'بنیان‌گذار',
      role: 'استارتاپ آموزش آنلاین',
      project: 'Learning System',
    },
    {
      quote: 'برای رزومه‌ام یک سایت شخصی می‌خواستم؛ نتیجه چیزی شد که در مصاحبه‌ها مستقیم دربارهٔ آن حرف زدم. سرعت و سئو هم از روز اول درست بود.',
      name: 'کارشناس ارشد',
      role: 'مهندسی نرم‌افزار',
      project: 'Career Identity',
    },
    {
      quote: 'جلسهٔ بازبینی محصول، سه مشکل را نشان داد که ماه‌ها دنبالشان بودیم. گزارش کوتاه بود، اما هر بندش قابل اجرا.',
      name: 'مدیر محصول',
      role: 'تیم SaaS',
      project: 'مشاوره',
    },
  ],
  en: [
    {
      quote: 'He scoped the work up front and shipped something visible every week. What we got was sharper than what we had imagined.',
      name: 'Founder',
      role: 'Online education startup',
      project: 'Learning System',
    },
    {
      quote: 'I wanted a personal site for my résumé; I ended up with something I talk about in interviews. Speed and SEO were right from day one.',
      name: 'Senior engineer',
      role: 'Software engineering',
      project: 'Career Identity',
    },
    {
      quote: 'The product review surfaced three problems we had been chasing for months. The report was short, but every line was actionable.',
      name: 'Product manager',
      role: 'SaaS team',
      project: 'Consulting',
    },
  ],
};
