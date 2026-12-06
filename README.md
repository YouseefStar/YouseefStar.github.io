# YouseefStar — سایت Astro (فارسی + انگلیسی)

> 📘 راهنمای کامل کار با پروژه، افزودن پروژه/نوشته، افزودن بخش جدید و گذاشتن تصویر وسط متن: **[HowWork.md](HowWork.md)**

سایت کاملاً **استاتیک** است؛ خروجی `dist/` را روی cPanel می‌گذاری و تمام. نه Node روی هاست لازم است، نه دیتابیس.

## ۱) اجرا و ساخت (روی کامپیوتر خودت، یک‌بار نصب Node 20+)
```bash
npm install
npm run dev        # پیش‌نمایش زنده: http://localhost:4321
npm run build      # خروجی نهایی در پوشه‌ی dist/
```
دامنه‌ی رسمی `https://youseefstar.ir` است و در `astro.config.mjs` (متغیر SITE)، `src/lib/i18n.ts` و `public/robots.txt` تنظیم شده است.

تمام تصاویر و فونت‌ها داخل خود پروژه میزبانی می‌شوند و هیچ درخواستی به CDN بیرونی (Unsplash / Google Fonts / Open Library) زده نمی‌شود:
- `public/img/photos/<id>-<480|960|1600>.webp` — نسخه‌های ریسپانسیو تصاویر محتوا
- `public/img/og/<id>.jpg` — نسخه‌ی ۱۲۰۰×۶۳۰ برای Open Graph و توییتر
- `public/img/books/` — جلد کتاب‌ها
- `public/fonts/` — Vazirmatn و DM Sans (variable woff2) که در `src/styles/global.css` تعریف شده‌اند

تصویر جدید: فایل‌ها را با همین نام‌گذاری اضافه کن یا در markdown مسیر محلی (مثل `/shots/x.webp`) بده.

## ۲) آپلود روی cPanel
1. `npm run build` را بزن.
2. cPanel ← **File Manager** ← `public_html` (یا پوشه‌ی دامنه).
3. فایل‌های قدیمی سایت را پاک/بکاپ کن.
4. **محتوای داخل** `dist/` را (نه خود پوشه) آپلود کن؛ بهترین راه: `dist` را zip کن، Upload بزن، روی zip راست‌کلیک ← Extract.
5. مطمئن شو فایل `.htaccess` هم آمده (در File Manager تیک *Show Hidden Files* را بزن).
6. SSL را در cPanel ← *SSL/TLS Status* ← AutoSSL فعال کن؛ `.htaccess` خودش HTTP را به HTTPS می‌برد.

## ۳) مدیریت محتوا
همه‌ی متن‌ها فایل Markdown هستند. هر تغییر ← `npm run build` ← آپلود دوباره‌ی `dist/`.

| کار | کجا |
|---|---|
| پروژه‌ی جدید | `npm run new project my-slug` ← دو فایل در `src/content/projects/fa` و `en` |
| نوشته‌ی جدید | `npm run new writing my-slug` ← `src/content/writings/fa` و `en` |
| ویرایش رزومه، سابقه، مهارت، علایق، کتاب‌ها | `src/data/profile.ts` (هر زبان جدا) |
| ایمیل، لینکدین، گیت‌هاب، تلگرام … | `src/data/contact.ts` (مقدار خالی = نمایش داده نمی‌شود) |
| متن دکمه‌ها و برچسب‌ها | `src/data/ui.ts` |
| فایل PDF رزومه | `public/resume-fa.pdf` و `public/resume-en.pdf` (جایگزین کن؛ نام فایل ثابت بماند) |
| اسکرین‌شات‌ها | `public/shots/` + خطوط `screenshots:` / `outputs:` در فایل پروژه |

قانون: نام فایل (slug) در دو زبان یکی باشد تا لینک hreflang و دکمه‌ی تغییر زبان کار کند؛ **متن هر زبان را جدا بنویس**، ترجمه‌ی کلمه‌به‌کلمه نکن.
تصویر: یا id تصویر Unsplash (مثل `1462331940025-496dfbfc7564`) یا مسیر فایل داخل `public/`.

### فیلدهای هر پروژه
`role` نقش · `status` (online / development / opensource) · `stack` تکنولوژی‌ها · `demo` و `github` لینک‌ها · `screenshots` اسکرین‌شات (desktop + mobile) · `outputs` نمونه خروجی‌های محصول · `metric` نتیجه‌ی قابل‌اندازه‌گیری.

## ۴) سئو و ایندکس سریع
- هر صفحه: title/description یکتا، canonical، hreflang (fa/en/x-default)، Open Graph، JSON-LD (Person, WebSite, BlogPosting, SoftwareApplication, BreadcrumbList)، sitemap خودکار و RSS برای هر زبان.
- بعد از اولین آپلود:
  1. [Google Search Console](https://search.google.com/search-console) ← Add property (Domain) ← تأیید DNS.
  2. Sitemaps ← `https://youseefstar.ir/sitemap-index.xml`.
  3. URL Inspection ← صفحه‌ی اصلی، `/en/`، `/projects/`، `/writings/` را یکی‌یکی *Request Indexing* کن.
  4. همین کار را در Bing Webmaster Tools (می‌توانی از Search Console import کنی).
  5. لینک سایت را در GitHub، لینکدین و پروفایل‌های خودت بگذار (بک‌لینک اولیه ایندکس را سریع‌تر می‌کند).
- هر نوشته‌ی جدید: build، آپلود، سپس URL Inspection ← Request Indexing.
- تصاویر پروژه را webp و کم‌حجم بگذار (دسکتاپ زیر ۲۰۰KB، موبایل زیر ۱۰۰KB).

## ۵) چیزهایی که باید خودت تکمیل کنی
- `status`، `stack`، `metric` پروژه‌ها (علامت ✏️) با اطلاعات واقعی، و اسکرین‌شات/نمونه خروجی.
- تاریخ و محل واقعی سابقه در `profile.ts` (بخش experience).
- نام‌کاربری‌های `contact.ts` (لینکدین، اینستاگرام، واتس‌اپ، تلفن الان خالی‌اند).
- PDF رزومه‌ی نهایی خودت.
