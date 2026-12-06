import type { Lang } from '../lib/i18n';

/**
 * خدمات و ویژگی‌هایی که با همکاری با YouseefStar به دست می‌آید.
 * برای تغییر متن‌ها، عنوان‌ها، تصویر یا آیکن هر کارت فقط همین فایل را ویرایش کن؛
 * همان مقدار در نسخهٔ فارسی و انگلیسی سایت نمایش داده می‌شود.
 * تصویرها در `public/img/services/` هستند (۱۲۴۸×۸۳۲).
 */
export type Service = {
  icon: string;   // نام آیکن از src/components/Icon.astro
  image: string;  // پس‌زمینهٔ کارت
  title: string;
  text: string;
  points: string[];
};

export const services: Record<Lang, Service[]> = {
  fa: [
    {
      icon: 'monitor',
      image: '/img/services/dashboard.jpg',
      title: 'داشبورد اختصاصی با وضعیت سایت',
      text: 'هر مشتری یک پنل خصوصی دارد؛ وضعیت آنلاین بودن سایت، آپتایم و آخرین تغییرات را همان‌جا می‌بیند و برای هر سؤال کوچک لازم نیست پیام بدهد.',
      points: ['وضعیت آنلاین و آپتایم سایت', 'تاریخچهٔ نسخه‌ها و آپدیت‌ها', 'گزارش‌ها و فایل‌های اختصاصی پروژه'],
    },
    {
      icon: 'trending-up',
      image: '/img/services/updates.jpg',
      title: 'آپدیت مداوم محصولات و سایت‌ها',
      text: 'سایت و محصولت به‌روز می‌ماند: قابلیت تازه، رفع باگ و بهبود سرعت. سفارش آپدیت و پرداخت هزینه هم از همان پنل انجام می‌شود.',
      points: ['سفارش آپدیت و پرداخت از پنل', 'هر نسخه با ویژگی‌های افزوده و باگ‌های رفع‌شده', 'نگهداری و پشتیبانی دوره‌ای'],
    },
    {
      icon: 'award',
      image: '/img/services/gift.jpg',
      title: 'هدیهٔ اختصاصی YouseefStar',
      text: 'به‌پاس همکاری، هر مشتری یک هدیهٔ اختصاصی می‌گیرد؛ قالبی ویژه، یک قابلیت سفارشی یا دسترسی به یکی از محصولات YouseefStar.',
      points: ['هدیهٔ شخصی‌سازی‌شده برای هر همکاری', 'دسترسی ویژه به محصولات YouseefStar', 'قالب یا قابلیت سفارشی روی پروژه'],
    },
  ],
  en: [
    {
      icon: 'monitor',
      image: '/img/services/dashboard.jpg',
      title: 'A private dashboard with your site status',
      text: 'Every client gets a private panel: whether the site is online, its uptime and the latest changes are all there, so small questions never need a message.',
      points: ['Live online status and uptime', 'Version and update history', 'Project reports and private files'],
    },
    {
      icon: 'trending-up',
      image: '/img/services/updates.jpg',
      title: 'Ongoing updates for products and sites',
      text: 'Your site or product stays current: new features, bug fixes and speed improvements. Updates are ordered and paid for straight from the panel.',
      points: ['Order and pay for updates from the panel', 'Each version lists added features and fixed bugs', 'Periodic maintenance and support'],
    },
    {
      icon: 'award',
      image: '/img/services/gift.jpg',
      title: 'An exclusive YouseefStar gift',
      text: 'As a thank-you for working together, every client receives an exclusive gift: a special template, a custom feature, or access to one of the YouseefStar products.',
      points: ['A personalised gift for every collaboration', 'Special access to YouseefStar products', 'A custom template or feature on your project'],
    },
  ],
};
