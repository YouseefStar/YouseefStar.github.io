# HowWork — راهنمای کار با پروژه‌ی YouseefStar

این فایل همه‌ی کارهایی است که برای تغییر سایت لازم داری: افزودن پروژه، نوشتن مطلب، گذاشتن تصویر وسط متن، اضافه‌کردن بخش یا صفحه‌ی جدید، و انتشار.

سایت **کاملاً استاتیک** است (Astro → HTML/CSS/JS). خروجی در `dist/` ساخته می‌شود و روی هر هاست معمولی cPanel کار می‌کند؛ نه Node لازم است نه دیتابیس.

---

## ۱) نقشه‌ی پروژه

```
src/
  config.ts              ← تنظیمات سراسری: دامنه، نام برند، نام شخص، ایمیل، زبان‌ها، اندازه‌ی OG
  data/
    profile.ts           ← محتوای صفحه‌ی اصلی: hero، درباره، سابقه، مهارت‌ها، علایق، کتاب‌ها، «اکنون»
    ui.ts                ← همه‌ی متن‌های رابط: منو، دکمه‌ها، عنوان بخش‌ها، شماره‌ی بخش‌ها
    pages.ts             ← title و description صفحه‌های فهرست/۴۰۴/RSS
    contact.ts           ← ایمیل، گیت‌هاب، تلگرام، ایتا… (خالی = نمایش داده نمی‌شود)
  lib/
    img.ts               ← نگاشت تصاویر محلی + srcset + تصویر OG
    seo.ts               ← JSON-LD (Person، WebSite، WebPage، Breadcrumb)
    i18n.ts              ← مسیر زبان‌ها، تاریخ شمسی، زمان مطالعه
    content.ts           ← خواندن مجموعه‌ها (projects / writings)
  layouts/Base.astro     ← <head> کامل، متا، OG، hreflang، فونت‌ها
  components/            ← Header, Footer, Pic, Shot, ProjectCard, WritingCard, Icon…
  views/                 ← قالب صفحه‌ها (Home, ProjectPage, ProjectsIndex, WritingPage…)
  pages/                 ← مسیرهای واقعی سایت (فارسی در ریشه، انگلیسی زیر /en)
  content/
    projects/{fa,en}/*.md
    writings/{fa,en}/*.md
  styles/global.css      ← تمام استایل‌ها + @font-face فونت‌های محلی
public/
  img/photos/            ← تصاویر محتوا (webp در ۴۸۰/۹۶۰/۱۶۰۰)
  img/og/                ← نسخه‌ی ۱۲۰۰×۶۳۰ برای اشتراک‌گذاری
  img/books/             ← جلد کتاب‌ها
  fonts/                 ← Vazirmatn و DM Sans
  shots/                 ← اسکرین‌شات‌های خودت
  .htaccess, robots.txt  ← تنظیمات سرور (این‌ها استاتیک‌اند و از config.ts خوانده نمی‌شوند)
```

**قانون طلایی:** نام فایل (slug) پروژه/نوشته در `fa` و `en` باید یکی باشد تا لینک hreflang و دکمه‌ی تغییر زبان کار کند.

---

## ۲) اجرا و ساخت

```bash
npm install        # یک‌بار
npm run dev        # پیش‌نمایش: http://localhost:4321
npm run build      # ساخت خروجی در dist/
npm run preview    # پیش‌نمایش خروجی نهایی
```

---

## ۳) تنظیمات سراسری (بدون هارد کد)

همه‌چیز در `src/config.ts` است:

```ts
export const SITE_URL = 'https://youseefstar.ir';
export const SITE_NAME = 'YouseefStar';
export const SITE_PERSON = 'Youseef';
export const SITE_EMAIL = 'hello@youseefstar.com';
```

| چه چیزی عوض می‌شود | کجا |
|---|---|
| دامنه | `src/config.ts` + `public/robots.txt` + `public/.htaccess` (این دو فایل استاتیک‌اند) |
| نام برند / نام شخص / ایمیل | فقط `src/config.ts` (ایمیل به‌طور خودکار در `contact.ts` هم استفاده می‌شود) |
| شبکه‌های اجتماعی | `src/data/contact.ts` |
| رنگ‌ها، فونت‌ها، فاصله‌ها | بالای `src/styles/global.css` (`:root` و `@font-face`) |
| لوگو و آیکن‌ها | `public/logo*.png`، `public/favicon.svg`، `public/icon-*.png`، `public/apple-touch-icon.png` |
| عنوان/توضیح صفحه‌های فهرست | `src/data/pages.ts` |
| متن بخش «درباره» و بقیه‌ی خانه | `src/data/profile.ts` |

---

## ۴) افزودن پروژه‌ی جدید

### گام ۱ — ساخت فایل‌ها
```bash
npm run new project my-project
```
دو فایل می‌سازد: `src/content/projects/fa/my-project.md` و `.../en/my-project.md`.

### گام ۲ — پر کردن frontmatter
```yaml
---
title: "نام پروژه"
tagline: "یک جمله‌ی کوتاه"
summary: "توضیح ۱۴۰ تا ۱۶۰ کاراکتری؛ همان چیزی که گوگل نشان می‌دهد"
kind: "SaaS"                 # نوع محصول
category: [ai, web]          # ai | web | edu  (برای فیلتر صفحه‌ی پروژه‌ها)
role: "نقش من در پروژه"
status: development          # online | development | opensource
order: 5                     # ترتیب نمایش (کوچک‌تر = بالاتر)
stack: ["Astro", "TypeScript"]
cover: "/img/photos/1462331940025-496dfbfc7564-960.webp"
coverAlt: "توضیح تصویر برای کاربر نابینا و گوگل"
metric:
  value: "۲ تجربه"
  label: "توضیح کوتاه این عدد"
demo: "https://..."          # اختیاری
github: "https://..."        # اختیاری
screenshots:                 # اختیاری
  - desktop: "/shots/my-project-desktop.webp"
    mobile: "/shots/my-project-mobile.webp"
    alt: "داشبورد پروژه"
outputs:                     # اختیاری
  - title: "خروجی PDF"
    desktop: "/shots/my-project-pdf.webp"
    alt: "نمونه خروجی"
---
```

### گام ۳ — نوشتن متن
زیر `---` با Markdown بنویس: `## مسئله`، `## راه‌حل`، `## چالش`، `## نتیجه`. متن فارسی و انگلیسی را **جدا** بنویس، نه ترجمه‌ی کلمه‌به‌کلمه.

### گام ۴ — تصویر کاور
- ساده‌ترین راه: از تصاویر موجود استفاده کن، مثل `/img/photos/1462331940025-496dfbfc7564-960.webp`
- یا تصویر خودت را در `public/shots/` بگذار و مسیر بده: `cover: "/shots/my-project-cover.webp"`
- تصویر پیشنهادی: webp، عرض ۱۶۰۰، حجم زیر ۲۰۰ کیلوبایت.

بعد از `npm run build`، پروژه خودکار در صفحه‌ی اصلی، `/projects/`، `/en/projects/`، sitemap و RSS ظاهر می‌شود.

---

## ۵) افزودن نوشته‌ی جدید

```bash
npm run new writing my-post
```

```yaml
---
title: "عنوان نوشته"
description: "خلاصه‌ی ۱۴۰ تا ۱۶۰ کاراکتری برای گوگل"
date: 2026-12-05
updated: 2026-12-10     # اختیاری
tag: "Learning"         # برچسب بالای نوشته
cover: "/img/photos/1456513080510-7bf3a84b82f8-960.webp"
coverAlt: "توضیح تصویر"
---
```

`date` هم تاریخ شمسی در سایت نمایش داده می‌شود، هم در JSON-LD (`datePublished`) و RSS استفاده می‌شود. زمان مطالعه خودکار محاسبه می‌شود.

---

## ۶) گذاشتن تصویر وسط نوشته یا پروژه

محتوا Markdown است، پس هر تصویری که در `public/` باشد با یک خط کار می‌کند:

```md
## یک تیتر

متن قبل از تصویر.

![ماهواره در مدار](/img/photos/1446776811953-b23d57bd21aa-960.webp)

متن بعد از تصویر.
```

قواعد مهم:

1. **مسیر همیشه با `/` شروع شود** و به فایل داخل `public/` اشاره کند.
   - `public/img/photos/x.webp` → `/img/photos/x.webp`
   - `public/shots/my-shot.webp` → `/shots/my-shot.webp`
2. **`alt` را خالی نگذار.** توضیح واقعی تصویر بنویس؛ هم برای سئو مهم است هم برای دسترس‌پذیری.
3. تصویر خودکار `max-width:100%` می‌گیرد و با گوشه‌های گرد و قاب، وسط متن می‌نشیند (استایل در `.prose img` داخل `global.css`).
4. اگر می‌خواهی **زیرنویس** داشته باشی، از HTML داخل Markdown استفاده کن:

```html
<figure>
  <img src="/shots/satellite-arch.webp" alt="معماری زیرسامانه‌های ماهواره" width="1200" height="700" loading="lazy" decoding="async" />
  <figcaption>حلقه‌ی کنترل: حس کن، تصمیم بگیر، عمل کن.</figcaption>
</figure>
```

`width` و `height` را بنویس تا صفحه هنگام بارگذاری نپرد (CLS و سئو).

5. برای **گالری چندتصویری** همان ساختار را چند بار تکرار کن، یا از بخش‌های `screenshots:` / `outputs:` در frontmatter پروژه استفاده کن (کامپوننت `Shot` نسخه‌ی موبایل و دسکتاپ را جدا نشان می‌دهد).

### افزودن یک تصویر تازه به پروژه

1. فایل را با نام انگلیسی و بدون فاصله در `public/img/photos/` بگذار، مثلاً `my-photo-960.webp`.
2. در متن: `![توضیح](/img/photos/my-photo-960.webp)`

اگر ترجیح می‌دهی مثل بقیه‌ی تصاویر سه اندازه داشته باشی، نام‌گذاری را رعایت کن:

```
public/img/photos/my-photo-480.webp
public/img/photos/my-photo-960.webp
public/img/photos/my-photo-1600.webp
```

> نکته: شناسه‌های Unsplash که در فایل‌های قدیمی هست (مثل `1462331940025-496dfbfc7564`) از طریق `src/lib/img.ts` به همین فایل‌های محلی نگاشت می‌شوند. اگر شناسه‌ی تازه‌ای اضافه کردی، باید سه فایل webp + یک jpg در `public/img/og/` برایش بسازی، وگرنه مسیر مستقیم بده.

---

## ۷) افزودن بخش جدید به صفحه‌ی اصلی

مثال: بخش «خدمات».

### گام ۱ — متن‌ها در `src/data/ui.ts`
```ts
sections: {
  // …
  services: 'خدمات',
  servicesSub: 'چیزهایی که می‌توانم برایت بسازم.',
},
no: { /* … */ services: '06 / SERVICES' },
```
و در بلوک `en` هم همین‌ها را انگلیسی بنویس.

### گام ۲ — محتوا در `src/data/profile.ts`
```ts
export const services: L<{ icon: string; title: string; text: string }[]> = {
  fa: [{ icon: 'code', title: 'ساخت محصول', text: 'از ایده تا نسخه‌ی قابل استفاده.' }],
  en: [{ icon: 'code', title: 'Product build', text: 'From idea to a working version.' }],
};
```
`icon` از `src/components/Icon.astro` انتخاب می‌شود (`code`, `layers`, `sparkles`, `satellite`, `globe`, `mail`…).

### گام ۳ — مارک‌آپ در `src/views/Home.astro`
```astro
---
import { /* … */ services } from '../data/profile';
---
<section id="services" aria-labelledby="svT">
  <SectionHead title={s.services} sub={s.servicesSub} id="svT" no={s.no.services} />
  <div class="g2">
    {services[lang].map((x) => (
      <article class="tile panel">
        <h3><Icon name={x.icon} size={19} />{x.title}</h3>
        <p>{x.text}</p>
      </article>
    ))}
  </div>
</section>
```
کلاس‌های آماده: `g2` / `g3` (شبکه)، `tile` (کارت)، `panel` (کارت با تیتر آیکن‌دار)، `pills` (فهرست چیپ‌ها)، `prose`.

### گام ۴ — استایل (اختیاری)
اگر کلاس تازه‌ای خواستی، انتهای `src/styles/global.css` اضافه کن. متغیرهای رنگ آماده‌اند: `var(--accent)`, `var(--ink)`, `var(--muted)`, `var(--line)`, `var(--card)`.

### گام ۵ — لینک در منو (اختیاری)
در `src/components/Header.astro`، آرایه‌ی `items`:
```ts
{ href: home + '#services', icon: 'layers', label: t.nav.services },
```
و `services` را در `nav` داخل `ui.ts` اضافه کن.

---

## ۸) افزودن یک صفحه‌ی مستقل جدید (مثلاً «خدمات»)

1. قالب را در `src/views/Services.astro` بساز (از `Base` استفاده کن؛ متا، canonical، hreflang، OG، فونت و JSON-LD خودکار می‌آیند):
```astro
---
import Base from '../layouts/Base.astro';
import { pageMeta } from '../data/pages';
const lang = Astro.props.lang as 'fa' | 'en';
const path = lang === 'fa' ? '/services/' : '/en/services/';
const meta = pageMeta.services[lang];
---
<Base lang={lang} title={meta.title} description={meta.description} path={path}
  alternates={{ fa: '/services/', en: '/en/services/' }}>
  <div class="page-head"><h1>{meta.title}</h1><p>{meta.description}</p></div>
</Base>
```
2. مسیرها را بساز:
```
src/pages/services/index.astro        →  <V lang="fa" />
src/pages/en/services/index.astro     →  <V lang="en" />
```
3. عنوان/توضیح دو زبان را در `src/data/pages.ts` اضافه کن.
4. لینک را در `Header` بگذار.
5. sitemap و hreflang خودکار اضافه می‌شوند؛ فقط `npm run build` بزن.

---

## ۹) افزودن نوع محتوای کاملاً جدید

مثال: «یادداشت‌های کوتاه» با مسیر `/notes/`.

1. `src/content.config.ts` → یک collection تازه با `glob` و schema تعریف کن.
2. پوشه‌ها: `src/content/notes/fa/*.md` و `src/content/notes/en/*.md`.
3. `src/lib/content.ts` → تابع `getNotes(lang)` مثل `getProjects`.
4. `src/pages/notes/[slug].astro` و `src/pages/en/notes/[slug].astro` (از الگوی `writings/[slug].astro`).
5. صفحه‌های فهرست: `src/pages/notes/index.astro` + `src/pages/en/notes/index.astro`.
6. اگر خواستی، در `Base` متای اختصاصی و JSON-LD بده (`webPageLd` از `src/lib/seo.ts`).

---

## ۱۰) سئو: چه چیزهایی خودکار است

برای هر صفحه، `src/layouts/Base.astro` این‌ها را می‌سازد:

- `<title>` و `meta description` یکتا
- `canonical` بر پایه‌ی دامنه‌ی `config.ts`
- `hreflang` فارسی/انگلیسی + `x-default`
- Open Graph و Twitter Card با تصویر مطلق ۱۲۰۰×۶۳۰
- `robots` با `max-image-preview:large`
- preload تصویر LCP و فونت‌ها
- JSON-LD: Person، WebSite، ProfilePage، WebPage، BreadcrumbList؛ برای پروژه‌ها SoftwareApplication و برای نوشته‌ها BlogPosting (با wordCount، timeRequired، author/publisher)
- sitemap با `lastmod`/`priority`/`changefreq` و لینک‌های hreflang
- RSS فارسی و انگلیسی
- ۴۰۴ با `noindex`

**چک‌لیست بعد از هر انتشار:**
1. `https://youseefstar.ir/sitemap-index.xml` را در Google Search Console دوباره Submit کن.
2. آدرس صفحه‌ی جدید را با URL Inspection → Request Indexing بفرست.
3. بررسی کن `summary` پروژه/نوشته بین ۱۴۰ تا ۱۶۰ کاراکتر باشد و `alt` همه‌ی تصاویر پر باشد.

---

## ۱۱) انتشار روی cPanel

```bash
npm run build
```
1. محتوای **داخل** `dist/` را (نه خود پوشه) در `public_html` آپلود کن؛ بهترین راه zip کردن `dist` و Extract در File Manager.
2. مطمئن شو `.htaccess` هم منتقل شده (Show Hidden Files).
3. SSL را در cPanel ← SSL/TLS Status فعال کن؛ `.htaccess` خودش HTTP را به HTTPS و دامنه‌ی قدیمی/`www` را به دامنه‌ی رسمی ریدایرکت می‌کند.

---

## ۱۲) عیب‌یابی سریع

| مشکل | علت رایج | راه‌حل |
|---|---|---|
| تصویر ۴۰۴ می‌دهد | مسیر نسبت به `public/` غلط است یا فایل آپلود نشده | مسیر باید با `/` شروع شود و فایل در `dist` باشد |
| دکمه‌ی تغییر زبان یا hreflang کار نمی‌کند | slug در `fa` و `en` یکی نیست | نام فایل هر دو زبان را یکسان کن |
| build خطا می‌دهد | یک فیلد اجباری frontmatter جا افتاده | پیام Astro نام فیلد را می‌گوید؛ با schema در `content.config.ts` مقایسه کن |
| بخش جدید در منو نیست | `items` در `Header.astro` به‌روز نشده | لینک و متن `ui.ts` را اضافه کن |
| فونت لود نمی‌شود | فایل در `public/fonts/` نیست | فایل‌ها باید در `dist/fonts/` باشند |
| متای صفحه اشتباه است | از `Base` استفاده نکرده‌ای | هر صفحه باید از `Base` با `title`/`description`/`path` استفاده کند |
