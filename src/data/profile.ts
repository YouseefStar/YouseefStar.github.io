import type { Lang } from '../lib/i18n';

type L<T> = Record<Lang, T>;
const B = (fa: string, en: string): L<string> => ({ fa, en });

export const seo: L<{ title: string; description: string }> = {
  fa: {
    title: 'YouseefStar | سازنده محصولات دیجیتال، وب و هوش مصنوعی',
    description: 'یوسف (YouseefStar) سازنده مستقل محصولات دیجیتال است: Career Identity، YSBlog، NAVA و Learning System. پروژه‌ها، مهارت‌ها و نوشته‌هایی درباره وب، هوش مصنوعی و سامانه‌های فضایی.',
  },
  en: {
    title: 'YouseefStar | Product Builder, Web & AI Developer',
    description: 'Youseef (YouseefStar) is an independent product builder behind Career Identity, YSBlog, NAVA and Learning System — projects, skills and writing on web, AI and space systems.',
  },
};

export const hero = {
  name: 'Youseef',
  suffix: B(' هستم.', '.'),
  role: { fa: ['سازنده محصول دیجیتال؛ ', 'از ایده تا نسخه‌ی قابل‌استفاده.'], en: ['Independent product builder — ', 'from idea to working software.'] } as L<[string, string]>,
  lead: B(
    'محصولات وب و هوش مصنوعی می‌سازم؛ از تعریف مسئله تا نسخه‌ای که مردم واقعاً استفاده می‌کنند.',
    'I build web and AI products — from framing the problem to a version people actually use.',
  ),
  built: { fa: (n: string) => `${n} محصول ساخته‌ام`, en: (n: string) => `${n} products built` },
  available: B('آمادهٔ همکاری و پروژهٔ جدید', 'Open to work & new projects'),
  hello: B('سلام، من', "Hi, I'm"),
};

export const about = {
  paras: {
    fa: [
      'YouseefStar برند شخصی من، یوسف، است: سازنده‌ای مستقل که محصولات دیجیتال را از صفر می‌سازد؛ از تعریف مسئله و طراحی تجربه‌ی کاربری تا انتشار نسخه‌ای که واقعاً به کار می‌آید.',
      'روش کارم یک اصل ساده دارد: مسئله‌ی یک کاربر مشخص را دقیق بفهمم، کوچک‌ترین نسخه‌ای را بسازم که ارزش قابل‌اندازه‌گیری بدهد، و نتیجه را با خروجیِ قابل‌نشان‌دادن بسنجم؛ نه با ادعا. تمرکزم روی وب، هوش مصنوعی کاربردی و ابزارهای یادگیری است و چهار محصول حاصل این مسیرند: Career Identity برای ساختن هویت حرفه‌ای، YSBlog/Planets برای خواندن، NAVA برای یادگیری برنامه‌نویسی به فارسی و Learning System برای مدیریت آموزش.',
      'پایه‌ی فنی‌ام خودآموز و بر پایه‌ی ساختن شکل گرفته است: ریاضیات گسسته و ترکیبیات، لینوکس و سیستم‌ها، الگوریتم‌ها و معماری نرم‌افزار، و در کنارشان فیزیک، نجوم و مهندسی سامانه‌های فضایی. مطالعه‌ی سامانه‌های فضایی به کارم شکل مشخصی داده است: طراحی برای شکست، ساده ماندن در شرایط سخت، و این‌که هر قابلیت پیش از اضافه‌شدن باید از خودش دفاع کند.',
    ],
    en: [
      "YouseefStar is my personal brand: I'm Youseef, an independent builder who takes digital products from zero to shipped — from framing the problem and designing the user experience to releasing a version that actually earns its place.",
      'My approach follows one rule: understand one specific user\'s problem precisely, build the smallest version that delivers measurable value, and judge it by output I can show rather than by claims. I focus on the web, applied AI and learning tools, and four products have come out of that path — Career Identity for professional identity, YSBlog/Planets for reading, NAVA for learning to code in Persian, and Learning System for managing education.',
      'My technical foundation is self-taught and built by shipping: discrete mathematics and combinatorics, Linux and systems, algorithms and software architecture — alongside physics, astronomy and space-systems engineering. Studying space systems has shaped how I work: design for failure, stay simple under hard constraints, and make every feature justify itself before it goes in.',
    ],
  } as L<string[]>,
  facts: {
    fa: [
      { icon: 'briefcase', label: 'نقش', value: 'سازنده مستقل محصولات دیجیتال' },
      { icon: 'layers', label: 'تمرکز', value: 'وب · هوش مصنوعی کاربردی · ابزار یادگیری' },
      { icon: 'globe', label: 'زبان‌ها', value: 'فارسی · انگلیسی' },
      { icon: 'book-open', label: 'در حال مطالعه', value: 'ریاضیات گسسته · لینوکس · سامانه‌های فضایی' },
    ],
    en: [
      { icon: 'briefcase', label: 'Role', value: 'Independent product builder' },
      { icon: 'layers', label: 'Focus', value: 'Web · applied AI · learning tools' },
      { icon: 'globe', label: 'Languages', value: 'Persian · English' },
      { icon: 'book-open', label: 'Studying', value: 'Discrete maths · Linux · space systems' },
    ],
  } as L<{ icon: string; label: string; value: string }[]>,
};

// ✏️ سابقه: تاریخ و کارفرما/تیم واقعی‌ات را به‌جای period اضافه کن
export const experience: L<{ title: string; org?: string; period: string; text: string }[]> = {
  fa: [
    { title: 'سازنده مستقل محصول', org: 'مستقل', period: '۱۴۰۲ — اکنون', text: 'طراحی و توسعه‌ی محصولات دیجیتال از صفر: تعریف مسئله، طراحی تجربه‌ی کاربری، ساخت و انتشار. چهار محصول در این مسیر شکل گرفته‌اند: Career Identity، YSBlog، NAVA و Learning System.' },
    { title: 'توسعه‌ی وب', org: 'پروژه‌ای', period: '۱۴۰۱ — اکنون', text: 'ساخت وب‌سایت‌ها و سامانه‌های مبتنی بر وب؛ از صفحه‌های رزومه و مستندات آموزشی تا داشبوردهای یادگیری و خروجی‌های PDF.' },
    { title: 'هوش مصنوعی در محصول', org: 'مطالعه و ساخت', period: '۱۴۰۲ — اکنون', text: 'استفاده‌ی کاربردی از هوش مصنوعی داخل محصول، مثل تحلیل رزومه در Career Identity، و مطالعه‌ی الگوریتم‌ها و معماری نرم‌افزار.' },
  ],
  en: [
    { title: 'Independent Product Builder', org: 'Independent', period: '2023 — now', text: 'Designing and building digital products from scratch: defining the problem, designing the user experience, shipping. Four products have come out of it so far: Career Identity, YSBlog, NAVA and Learning System.' },
    { title: 'Web development', org: 'Freelance', period: '2022 — now', text: 'Building websites and web-based systems — from résumé pages and learning documentation to learning dashboards and PDF exports.' },
    { title: 'Applied AI in products', org: 'Study & build', period: '2023 — now', text: 'Putting AI to practical use inside products (résumé analysis in Career Identity, for example) while studying algorithms and software architecture.' },
  ],
};

/** مهارت‌ها — یک فهرست یکپارچه، بدون گروه‌بندی و زیربخش */
export const skills: L<string[]> = {
  fa: [
    'Web Development', 'Python', 'Algorithms', 'Linux',
    'Product Design', 'Systems Thinking', 'UX Writing',
    'AI & ML', 'Space Tech', 'Discrete Math',
  ],
  en: [
    'Web Development', 'Python', 'Algorithms', 'Linux',
    'Product Design', 'Systems Thinking', 'UX Writing',
    'AI & ML', 'Space Tech', 'Discrete Math',
  ],
};

export const interests: L<{ icon: string; img: string; title: string; text: string }[]> = {
  fa: [
    { icon: 'code', img: '1517694712202-14dd9538aa97', title: 'Computer Science', text: 'برنامه‌نویسی، الگوریتم‌ها و معماری نرم‌افزار' },
    { icon: 'sparkles', img: '1485827404703-89b55fcc595e', title: 'AI & Machine Learning', text: 'ساخت سیستم‌های هوشمند و کاربردهای AI' },
    { icon: 'satellite', img: '1541185933-ef5d8ed016c2', title: 'Space Technology', text: 'ماهواره، سامانه‌های فضایی و طراحی سیستم' },
    { icon: 'atom', img: '1635070041078-e363dbe005cb', title: 'Physics & Quantum', text: 'فیزیک، مکانیک کوانتومی و پرسش‌های بنیادی' },
    { icon: 'star', img: '1419242902214-272b3f66ee7a', title: 'Astronomy', text: 'نجوم، کیهان‌شناسی و شناخت جهان' },
  ],
  en: [
    { icon: 'code', img: '1517694712202-14dd9538aa97', title: 'Computer Science', text: 'Programming, algorithms and software architecture' },
    { icon: 'sparkles', img: '1485827404703-89b55fcc595e', title: 'AI & Machine Learning', text: 'Building intelligent systems and practical AI' },
    { icon: 'satellite', img: '1541185933-ef5d8ed016c2', title: 'Space Technology', text: 'Satellites, space systems and systems design' },
    { icon: 'atom', img: '1635070041078-e363dbe005cb', title: 'Physics & Quantum', text: 'Physics, quantum mechanics and foundational questions' },
    { icon: 'star', img: '1419242902214-272b3f66ee7a', title: 'Astronomy', text: 'Astronomy, cosmology and understanding the universe' },
  ],
};

export const books: L<{ tag: string; label: string; title: string; sub: string; text: string; state: string; bg: string; img: string; cover?: string }[]> = {
  fa: [
    { tag: 'REFERENCE', label: 'DISCRETE', title: 'Discrete Mathematics', sub: 'COMBINATORIAL<br>MATHEMATICS', text: 'Grimaldi · ریاضیات گسسته و ترکیبیاتی', state: 'در کتابخانه مطالعاتی', bg: '#292929', img: '', cover: '/img/books/discrete-mathematics.jpg' },
    { tag: 'READING PATH', label: 'SPACE', title: 'Space & Engineering', sub: 'SYSTEMS<br>ENGINEERING', text: 'فضا، ماهواره و مهندسی سیستم‌ها', state: 'حوزه مطالعاتی', bg: '#263a49', img: '1451187580459-43490279c0fa' },
    { tag: 'READING PATH', label: 'AI', title: 'AI & Computing', sub: 'INTELLIGENCE<br>& COMPUTING', text: 'هوش مصنوعی و علوم کامپیوتر', state: 'حوزه مطالعاتی', bg: '#3a2f55', img: '1485827404703-89b55fcc595e' },
  ],
  en: [
    { tag: 'REFERENCE', label: 'DISCRETE', title: 'Discrete Mathematics', sub: 'COMBINATORIAL<br>MATHEMATICS', text: 'Grimaldi · discrete & combinatorial maths', state: 'On the study shelf', bg: '#292929', img: '', cover: '/img/books/discrete-mathematics.jpg' },
    { tag: 'READING PATH', label: 'SPACE', title: 'Space & Engineering', sub: 'SYSTEMS<br>ENGINEERING', text: 'Space, satellites and systems engineering', state: 'Area of study', bg: '#263a49', img: '1451187580459-43490279c0fa' },
    { tag: 'READING PATH', label: 'AI', title: 'AI & Computing', sub: 'INTELLIGENCE<br>& COMPUTING', text: 'Artificial intelligence and computer science', state: 'Area of study', bg: '#3a2f55', img: '1485827404703-89b55fcc595e' },
  ],
};

export const now: L<{ title: string; text: string; pills: string[] }> = {
  fa: { title: 'در حال حاضر روی این‌ها کار می‌کنم.', text: 'توسعه‌ی محصولات شخصی، عمیق‌تر شدن در علوم کامپیوتر و هوش مصنوعی، و شناخت بهتر مهندسی ماهواره و سیستم‌های فضایی.', pills: ['Product Development', 'AI', 'Computer Science', 'Space Systems'] },
  en: { title: "What I'm working on right now.", text: 'Developing my own products, going deeper into computer science and AI, and understanding satellite and space-systems engineering better.', pills: ['Product Development', 'AI', 'Computer Science', 'Space Systems'] },
};
