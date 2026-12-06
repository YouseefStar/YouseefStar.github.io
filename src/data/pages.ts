import { SITE_NAME } from '../config';
import type { Lang } from '../lib/i18n';

/**
 * عنوان و توضیح صفحه‌های فهرست/خطا و فید RSS.
 * متن هر صفحه به دو زبان همین‌جاست؛ دیگر داخل فایل‌های .astro هارد کد نمی‌شود.
 */
type Meta = { title: string; description: string };
type PerLang = Record<Lang, Meta>;

export const pageMeta: {
  projects: PerLang;
  about: PerLang;
  writings: PerLang;
  notFound: PerLang;
  rss: PerLang;
} = {
  projects: {
    fa: {
      title: `پروژه‌ها و محصولات | ${SITE_NAME}`,
      description:
        'محصولات دیجیتالی که ساخته‌ام: Career Identity، YSBlog، NAVA و Learning System؛ با نقش، تکنولوژی، وضعیت و نتیجه‌ی هر پروژه.',
    },
    en: {
      title: `Projects & Products | ${SITE_NAME}`,
      description:
        'Digital products I have built — Career Identity, YSBlog, NAVA and Learning System — with the role, stack, status and result of each.',
    },
  },
  about: {
    fa: {
      title: `درباره من | ${SITE_NAME}`,
      description:
        'یوسف (YouseefStar)، سازندهٔ مستقل محصولات دیجیتال: روش کار، اصول ساخت محصول، حوزه‌های همکاری و راه‌های تماس.',
    },
    en: {
      title: `About | ${SITE_NAME}`,
      description:
        'Youseef (YouseefStar), independent product builder: how I work, the principles I build by, what I take on and how to reach me.',
    },
  },
  writings: {
    fa: {
      title: `نوشته‌ها و یادداشت‌ها | ${SITE_NAME}`,
      description: 'یادداشت‌هایی درباره‌ی نرم‌افزار فضایی، یادگیری عمیق و ساختن محصول؛ سؤال‌ها و ایده‌هایی که ارزش فکر کردن دارند.',
    },
    en: {
      title: `Writings & Notes | ${SITE_NAME}`,
      description: 'Notes on space software, how learning really works and building products — questions and ideas worth thinking about.',
    },
  },
  notFound: {
    fa: { title: `۴۰۴ | ${SITE_NAME}`, description: 'صفحه‌ای که دنبالش بودی پیدا نشد.' },
    en: { title: `404 | ${SITE_NAME}`, description: 'The page you were looking for was not found.' },
  },
  rss: {
    fa: { title: `${SITE_NAME} — نوشته‌ها`, description: 'یادداشت‌هایی درباره‌ی نرم‌افزار فضایی، یادگیری و ساختن محصول.' },
    en: { title: `${SITE_NAME} — Writings`, description: 'Notes on space software, learning and building products.' },
  },
};
