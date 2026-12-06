import type { Lang } from '../lib/i18n';

type L<T> = Record<Lang, T>;

/**
 * محتوای صفحهٔ «درباره من» — دوزبانه و بدون هارد‌کد در ویو.
 * عکس: مسیر فایل محلی داخل public. اگر عکس شخصی خودت را گذاشتی، فقط این مسیر را عوض کن.
 */
export const aboutPage: L<{
  title: string;
  lead: string;
  photo: string;
  photoAlt: string;
  principles: { icon: string; title: string; text: string }[];
  openTo: string[];
}> = {
  fa: {
    title: 'دربارهٔ من',
    lead: 'من یوسفم؛ سازندهٔ مستقل محصولات دیجیتال. اینجا بیشتر از یک رزومه، روش کار و چیزی است که می‌توانی روی آن حساب کنی.',
    photo: '1451187580459-43490279c0fa',
    photoAlt: 'زمین از فضا؛ نمادی از علاقه به سامانه‌های بزرگ و مهندسی',
    principles: [
      { icon: 'target', title: 'اول مسئله، بعد راه‌حل', text: 'قبل از نوشتن کد، مسئله و کاربرش را دقیق می‌کنم؛ راه‌حلی که مسئلهٔ اشتباه را حل کند، هدر دادن وقت است.' },
      { icon: 'layers', title: 'کوچک‌ترین نسخهٔ ارزشمند', text: 'به‌جای شش ماه ساختن در تاریکی، کوچک‌ترین نسخه‌ای را می‌سازم که ارزش قابل‌اندازه‌گیری بدهد و بعد گسترشش می‌دهم.' },
      { icon: 'trending-up', title: 'سنجش با خروجی', text: 'معیار من ادعا نیست؛ چیزی است که می‌شود نشانش داد: یک صفحهٔ لود‌شده، یک جریان کاربری کارکننده، یک عدد قیاس‌پذیر.' },
    ],
    openTo: ['همکاری تمام‌وقت یا قراردادی (ریموت)', 'پروژه‌های وب و هوش مصنوعی', 'مشاورهٔ محصول و تجربهٔ کاربری'],
  },
  en: {
    title: 'About me',
    lead: "I'm Youseef, an independent product builder. This page is less a CV and more how I work — and what you can count on.",
    photo: '1451187580459-43490279c0fa',
    photoAlt: 'Earth from space — a nod to large systems and engineering',
    principles: [
      { icon: 'target', title: 'Problem before solution', text: 'Before writing code I make the problem and its user precise. A solution to the wrong problem is just wasted time.' },
      { icon: 'layers', title: 'Smallest valuable version', text: 'Instead of building in the dark for six months, I ship the smallest version that delivers measurable value, then grow it.' },
      { icon: 'trending-up', title: 'Judged by output', text: 'My measure is not a claim; it is what can be shown — a page that loads, a flow that works, a number that compares.' },
    ],
    openTo: ['Full-time or contract work (remote)', 'Web and AI product projects', 'Product and UX consulting'],
  },
};
