/**
 * تنظیمات سراسری سایت — تنها جایی که دامنه، نام برند، نام شخص و ایمیل تعریف می‌شوند.
 *
 * اگر دامنه عوض شد: همین فایل + `public/robots.txt` + `public/.htaccess` (این دو فایل استاتیک‌اند).
 * اگر نام برند یا ایمیل عوض شد: فقط همین فایل.
 */
export const SITE_URL = 'https://YouseefStar.github.io';
export const SITE_NAME = 'YouseefStar';
export const SITE_PERSON = 'Youseef';
export const SITE_EMAIL = 'hello@youseefstar.com';

/** زبان‌ها برای hreflang و structured data */
export const SITE_LOCALES = { fa: 'fa-IR', en: 'en-US' } as const;

/** اندازه‌ی استاندارد تصویر اشتراک‌گذاری */
export const SITE_OG = { width: 1200, height: 630, image: '/og.png' } as const;

/**
 * آدرس API نظرات مشتریان — داده از داشبورد مشتریان YouseefStar خوانده می‌شود.
 * هر مشتری در داشبوردش توضیحات سایت را می‌بیند و نظر واقعی خودش را ثبت می‌کند؛
 * این آدرس همان خروجی JSON آن داشبورد است.
 *
 * خالی بماند، نظرهای `src/data/testimonials.ts` نمایش داده می‌شوند.
 * پاسخ مورد انتظار: [{ quote, name, role?, project? }] یا { reviews: [...] }
 */
export const REVIEWS_API = '';

export const site = {
  url: SITE_URL,
  name: SITE_NAME,
  person: SITE_PERSON,
  email: SITE_EMAIL,
  locales: SITE_LOCALES,
  og: SITE_OG,
};
