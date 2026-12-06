/**
 * همه‌ی تصاویر پروژه داخل خود سایت میزبانی می‌شوند (public/img)؛ هیچ درخواستی به CDN بیرونی زده نمی‌شود.
 * شناسه‌هایی که در محتوا نوشته شده‌اند (مثل 1462331940025-496dfbfc7564) به فایل‌های محلی نگاشت می‌شوند،
 * پس فایل‌های markdown دست‌نخورده می‌مانند و فقط این لایه عوض می‌شود.
 */
const isId = (s: string) => /^\d{10,}-[a-z0-9]{6,}$/i.test(s);

/** عرض‌های موجود برای هر تصویر (به‌صورت webp) */
const WIDTHS = [480, 960, 1600];
const snap = (w: number) => WIDTHS.reduce((a, b) => (Math.abs(b - w) < Math.abs(a - w) ? b : a), WIDTHS[0]);

/** مسیر فایل محلی برای یک شناسه */
export const photo = (id: string, w = 960) => `/img/photos/${id}-${snap(w)}.webp`;
/** نسخه‌ی ۱۲۰۰×۶۳۰ مخصوص Open Graph / Twitter */
export const ogImg = (src: string) => (isId(src) ? `/img/og/${src}.jpg` : src);

/** شناسه → مسیر محلی؛ بقیه‌ی مسیرها (مثل /shots/x.webp) دست‌نخورده برمی‌گردند */
export const u = (src: string, w = 960) => (isId(src) ? photo(src, w) : src);

/** عرض‌های گالری پروژه (فایل‌ها با نام <name>-<w>.webp کنار هم ساخته می‌شوند) */
export const GAL_WIDTHS = [640, 1000, 1392] as const;
/** مسیر یک تصویر گالری با اندازه‌ی مشخص؛ نام فایل پایه از خود مسیر گرفته می‌شود */
export const galAt = (src: string, w: number) => src.replace(/-\d+\.webp$/, '') + `-${w}.webp`;
export const galSet = (src: string) => GAL_WIDTHS.map((w) => `${galAt(src, w)} ${w}w`).join(', ');

/** srcset برای تصاویر محلی (یک فایل به‌ازای هر عرض موجود) */
export const srcset = (src: string, widths: number[]) =>
  isId(src)
    ? [...new Set(widths.map(snap))]
        .sort((a, b) => a - b)
        .map((w) => `${photo(src, w)} ${w}w`)
        .join(', ')
    : undefined;
