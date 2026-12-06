import type { Lang } from '../lib/i18n';

/**
 * نسخه‌ها و تغییرات محصولات.
 *
 * فقط محصولات (نه سایت‌های معمولی) این بخش را دارند: کلید هر ورودی همان اسلاگ پروژه است
 * (`/projects/<slug>/`). اگر پروژه‌ای در این فایل نباشد، بخش «نسخه‌ها» در صفحه‌اش نمایش داده نمی‌شود.
 *
 * برای افزودن نسخهٔ تازه، بالای آرایهٔ همان زبان یک آیتم اضافه کن و `latest: true` را به آن بده.
 * هر نسخه: version، date، note (اختیاری)، added (ویژگی‌های افزوده) و fixed (باگ‌های رفع‌شده).
 */
export type Release = {
  version: string;
  date: string;
  note?: string;
  latest?: boolean;
  added: string[];
  fixed: string[];
};

export const releases: Record<string, Record<Lang, Release[]>> = {
  'career-identity': {
    fa: [
      {
        version: 'v2.1.0', date: 'آذر ۱۴۰۵', latest: true,
        note: 'تمرکز روی بازخورد قابل‌اجرا و خروجی فارسی.',
        added: [
          'تحلیل بخش‌به‌بخش رزومه با پیشنهاد بازنویسی قابل کپی',
          'قالب تازهٔ «کارجوی تازه‌کار» با چیدمان یک‌ستونی',
          'نمایش امتیاز هر بخش در کنار متن اصلی رزومه',
        ],
        fixed: [
          'خروجی PDF برای متن فارسی جهت‌دهی اشتباه داشت',
          'ذخیرهٔ خودکار هنگام بستن تب انجام نمی‌شد',
          'امتیاز رزومه در موبایل از کادر بیرون می‌زد',
        ],
      },
      {
        version: 'v2.0.0', date: 'شهریور ۱۴۰۵',
        note: 'نسخهٔ سایت عمومی رزومه.',
        added: [
          'سایت عمومی رزومه با آدرس اختصاصی روی همان دامنه',
          'ویرایشگر زنده با پیش‌نمایش هم‌زمان',
          'پنل مدیریت لینک‌های حرفه‌ای و شبکه‌های اجتماعی',
        ],
        fixed: [
          'بارگذاری تصویر پروفایل روی اینترنت کند طول می‌کشید',
          'تغییر قالب متن واردشده را پاک می‌کرد',
        ],
      },
      {
        version: 'v1.2.0', date: 'خرداد ۱۴۰۵',
        note: 'اولین نسخهٔ قابل‌استفاده برای کارجو.',
        added: [
          'خروجی PDF با سه قالب آماده',
          'تحلیل مهارت‌ها و مقایسه با نقش هدف',
          'فهرست پیشنهادهای قدم‌به‌قدم برای هر بخش',
        ],
        fixed: ['شمارش اشتباه سال‌های تجربه در بخش سابقه'],
      },
    ],
    en: [
      {
        version: 'v2.1.0', date: 'Dec 2026', latest: true,
        note: 'Focused on actionable feedback and Persian export.',
        added: [
          'Section-by-section résumé analysis with copyable rewrite suggestions',
          'A new “first-time job seeker” template with a single-column layout',
          'Each section’s score shown next to the résumé text itself',
        ],
        fixed: [
          'PDF export used the wrong text direction for Persian',
          'Autosave did not run when the tab was closed',
          'The résumé score overflowed its box on mobile',
        ],
      },
      {
        version: 'v2.0.0', date: 'Sep 2026',
        note: 'The public résumé site release.',
        added: [
          'A public résumé site on its own address under the same domain',
          'Live editor with a real-time preview',
          'A panel for managing professional links and social profiles',
        ],
        fixed: [
          'Profile image uploads were slow on a poor connection',
          'Switching templates cleared the text you had typed',
        ],
      },
      {
        version: 'v1.2.0', date: 'Jun 2026',
        note: 'The first genuinely useful release for job seekers.',
        added: [
          'PDF export with three ready-made templates',
          'Skill analysis compared against a target role',
          'A step-by-step suggestion list for every section',
        ],
        fixed: ['Years of experience were counted incorrectly in the history section'],
      },
    ],
  },

  nava: {
    fa: [
      {
        version: 'v1.4.0', date: 'آذر ۱۴۰۵', latest: true,
        note: 'یادگیری زبان دوم سریع‌تر و نتیجهٔ قابل‌اشتراک.',
        added: [
          'تطبیق کد بین Python و JavaScript در دو پنل کنار هم',
          'کارت نتیجهٔ آزمون قابل‌اشتراک با لینک عمومی',
          'مسیر یادگیری پیشنهادی بر اساس آزمون‌های قبلی',
        ],
        fixed: [
          'هایلایت کد در حالت تاریک خوانا نبود',
          'آزمون صفحه پس از رفتن و برگشتن دوباره از صفر شروع می‌شد',
          'کارت نتیجه در موبایل بریده می‌شد',
        ],
      },
      {
        version: 'v1.3.0', date: 'مهر ۱۴۰۵',
        note: 'مستندات فارسی کامل‌تر و خروجی PDF.',
        added: [
          'خروجی PDF از هر مسیر یادگیری',
          'نمایش «قدم بعدی» در انتهای هر صفحه',
          'جست‌وجوی سریع بین مفاهیم مستندات',
        ],
        fixed: ['لینک‌های داخلی برخی صفحات ۴۰۴ می‌دادند'],
      },
      {
        version: 'v1.2.0', date: 'مرداد ۱۴۰۵',
        note: 'نسخهٔ پایهٔ یادگیری با آزمون.',
        added: [
          'مستندات فارسی هر مفهوم در یک صفحه',
          'آزمون کوتاه در انتهای همان صفحه',
          'گواهینامهٔ کوچک قابل‌دانلود برای هر زبان',
        ],
        fixed: ['ذخیرهٔ پاسخ آزمون با رفرش صفحه از بین می‌رفت'],
      },
    ],
    en: [
      {
        version: 'v1.4.0', date: 'Dec 2026', latest: true,
        note: 'Faster second-language learning and a shareable result.',
        added: [
          'Code mapping between Python and JavaScript in two side-by-side panels',
          'A shareable quiz result card with a public link',
          'A suggested learning path based on earlier quizzes',
        ],
        fixed: [
          'Code highlighting was unreadable in dark mode',
          'A page quiz restarted from zero after navigating away and back',
          'The result card was cropped on mobile',
        ],
      },
      {
        version: 'v1.3.0', date: 'Oct 2026',
        note: 'More complete Persian docs and PDF export.',
        added: [
          'PDF export for any learning path',
          'A “next step” prompt at the end of every page',
          'Fast search across documentation concepts',
        ],
        fixed: ['Internal links on some pages returned 404'],
      },
      {
        version: 'v1.2.0', date: 'Aug 2026',
        note: 'The core learning release with quizzes.',
        added: [
          'Persian documentation for each concept on one page',
          'A short quiz at the end of that same page',
          'A small downloadable certificate per language',
        ],
        fixed: ['Quiz answers were lost on page refresh'],
      },
    ],
  },

  'learning-system': {
    fa: [
      {
        version: 'v3.0.0', date: 'آبان ۱۴۰۵', latest: true,
        note: 'گزارش‌های قابل‌ارائه و مدیریت کلاس.',
        added: [
          'گزارش PDF هر دوره برای ارائه به دانش‌آموز',
          'مدیریت چند کلاس با نقش‌های معلم و مدیر',
          'نمودار پیشرفت هر دانش‌آموز در طول دوره',
        ],
        fixed: [
          'جمع نمرات با وزن‌های اعشاری اشتباه محاسبه می‌شد',
          'گزارش PDF در دوره‌های بالای ۵۰ نفر ناقص ساخته می‌شد',
          'فهرست حضور و غیاب در موبایل جابه‌جا می‌شد',
        ],
      },
      {
        version: 'v2.5.0', date: 'شهریور ۱۴۰۵',
        note: 'ورود سریع‌تر و کار با فایل‌های اکسل.',
        added: [
          'ورود دانش‌آموزان از فایل اکسل',
          'جست‌وجوی سریع در فهرست دوره‌ها و دانش‌آموزان',
          'یادآوری خودکار تحویل تکالیف',
        ],
        fixed: ['تاریخ‌های شمسی در بعضی مرورگرها یک روز عقب بود'],
      },
      {
        version: 'v2.4.0', date: 'تیر ۱۴۰۵',
        note: 'نسخهٔ پایهٔ مدیریت آموزش.',
        added: [
          'ساخت دوره، فصل و تمرین در یک پنل',
          'ثبت نمره و محاسبهٔ خودکار معدل',
          'خروجی فهرست دانش‌آموزان برای بایگانی',
        ],
        fixed: ['حذف یک تمرین، نمرهٔ بقیه را جابه‌جا می‌کرد'],
      },
    ],
    en: [
      {
        version: 'v3.0.0', date: 'Nov 2026', latest: true,
        note: 'Presentable reports and classroom management.',
        added: [
          'A PDF report per course to hand to each student',
          'Managing multiple classes with teacher and admin roles',
          'A progress chart for every student across the course',
        ],
        fixed: [
          'Grade totals were wrong with decimal weights',
          'PDF reports were incomplete for courses over 50 students',
          'The attendance list shifted out of place on mobile',
        ],
      },
      {
        version: 'v2.5.0', date: 'Sep 2026',
        note: 'Faster onboarding and spreadsheet import.',
        added: [
          'Importing students from an Excel file',
          'Fast search across courses and students',
          'Automatic reminders for assignment deadlines',
        ],
        fixed: ['Persian dates were one day off in some browsers'],
      },
      {
        version: 'v2.4.0', date: 'Jul 2026',
        note: 'The core education-management release.',
        added: [
          'Building courses, terms and exercises in one panel',
          'Grade entry with automatic average calculation',
          'Student list export for archiving',
        ],
        fixed: ['Deleting one exercise shifted everyone else’s grades'],
      },
    ],
  },

  'ysblog-planets': {
    fa: [
      {
        version: 'v2.2.0', date: 'آذر ۱۴۰۵', latest: true,
        note: 'خواندن روان‌تر روی موبایل.',
        added: [
          'حالت سه‌بعدی سبک برای موبایل با امکان خاموش‌کردن',
          'فهرست مطالب چسبان در نوشته‌های بلند',
          'حالت مطالعهٔ بدون حواس‌پرتی',
        ],
        fixed: [
          'حرکت دوربین در حالت سه‌بعدی روی گوشی‌های قدیمی لگ داشت',
          'تصویر شاخص در حالت تاریک بیش از حد روشن بود',
          'بازگشت از لینک اشتراک‌گذاری به بالای صفحه نمی‌رفت',
        ],
      },
      {
        version: 'v2.1.0', date: 'مهر ۱۴۰۵',
        note: 'جست‌وجو و پیشنهاد نوشته.',
        added: [
          'جست‌وجوی سریع در نوشته‌ها و سیاره‌ها',
          'پیشنهاد نوشتهٔ مرتبط در پایان هر مطلب',
          'خبرخوان RSS با دسته‌بندی',
        ],
        fixed: ['صفحهٔ سیاره در مرورگر سافاری کامل بارگذاری نمی‌شد'],
      },
      {
        version: 'v2.0.0', date: 'مرداد ۱۴۰۵',
        note: 'نسخهٔ تازهٔ سایت با مرور سه‌بعدی.',
        added: [
          'نمایش سه‌بعدی سیاره‌ها در مرورگر',
          'طراحی تازهٔ صفحهٔ نوشته با فاصله‌گذاری بهتر',
          'حالت تاریک هماهنگ با سیستم',
        ],
        fixed: ['منوی موبایل پس از انتخاب لینک باز می‌ماند'],
      },
    ],
    en: [
      {
        version: 'v2.2.0', date: 'Dec 2026', latest: true,
        note: 'A smoother read on mobile.',
        added: [
          'A lighter 3D mode for mobile with an off switch',
          'A sticky table of contents on long posts',
          'A distraction-free reading mode',
        ],
        fixed: [
          'Camera movement in 3D mode stuttered on older phones',
          'The cover image was too bright in dark mode',
          'Returning from a shared link did not scroll to the top',
        ],
      },
      {
        version: 'v2.1.0', date: 'Oct 2026',
        note: 'Search and post suggestions.',
        added: [
          'Fast search across posts and planets',
          'Related posts suggested at the end of each article',
          'A categorised RSS feed',
        ],
        fixed: ['The planet page did not fully load in Safari'],
      },
      {
        version: 'v2.0.0', date: 'Aug 2026',
        note: 'A fresh site release with 3D browsing.',
        added: [
          '3D planet browsing in the browser',
          'A new article layout with better spacing',
          'Dark mode that follows the system setting',
        ],
        fixed: ['The mobile menu stayed open after picking a link'],
      },
    ],
  },
};
