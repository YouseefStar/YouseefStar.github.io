import { SITE_EMAIL } from '../config';
import type { Lang } from '../lib/i18n';

/**
 * اطلاعات تماس. هر مقدار خالی ('') اصلاً در سایت نمایش داده نمی‌شود.
 * ⚠️ قبل از انتشار، نام‌کاربری‌ها را تأیید کن: در فایل قبلی فقط github / telegram / eitaa پر بودند
 *    و linkedin، instagram، whatsapp، phone خالی بودند.
 */
export const contact = {
  email: SITE_EMAIL,
  linkedin: '',            // نام‌کاربری یا لینک کامل، مثلا: youseef-star
  github: 'youseefstar',
  telegram: 'youseefstar',
  eitaa: 'youseefstar',
  instagram: '',
  whatsapp: '',            // با کد کشور، مثلا 989120000000
  phone: '',               // مثلا +98 912 000 0000
};

type Ch = { key: string; icon: string; label: Record<Lang, string>; href: string; text: string; external: boolean; glyph?: string };
const clean = (v: string) => v.trim().replace(/^@/, '');
const url = (v: string, base: string) => (/^https?:/.test(v.trim()) ? v.trim() : base + clean(v));

export function channels(): { primary: Ch[]; secondary: Ch[] } {
  const c = contact;
  const all: (Ch | null)[] = [
    c.email && { key: 'email', icon: 'mail', label: { fa: 'ایمیل', en: 'Email' }, href: `mailto:${c.email}`, text: c.email, external: false },
    c.linkedin && { key: 'linkedin', icon: 'linkedin', label: { fa: 'لینکدین', en: 'LinkedIn' }, href: url(c.linkedin, 'https://www.linkedin.com/in/'), text: c.linkedin.replace(/^https?:\/\/(www\.)?/, ''), external: true },
    c.github && { key: 'github', icon: 'github', label: { fa: 'گیت‌هاب', en: 'GitHub' }, href: url(c.github, 'https://github.com/'), text: 'github.com/' + clean(c.github.replace(/^https?:\/\/(www\.)?github\.com\//, '')), external: true },
    c.telegram && { key: 'telegram', icon: 'send', label: { fa: 'تلگرام', en: 'Telegram' }, href: url(c.telegram, 'https://t.me/'), text: '@' + clean(c.telegram), external: true },
    c.eitaa && { key: 'eitaa', icon: '', glyph: 'ای', label: { fa: 'ایتا', en: 'Eitaa' }, href: url(c.eitaa, 'https://eitaa.com/'), text: '@' + clean(c.eitaa), external: true },
    c.instagram && { key: 'instagram', icon: 'instagram', label: { fa: 'اینستاگرام', en: 'Instagram' }, href: url(c.instagram, 'https://instagram.com/'), text: '@' + clean(c.instagram), external: true },
    c.whatsapp && { key: 'whatsapp', icon: 'message-circle', label: { fa: 'واتس‌اپ', en: 'WhatsApp' }, href: 'https://wa.me/' + c.whatsapp.replace(/\D/g, ''), text: '+' + c.whatsapp.replace(/\D/g, ''), external: true },
    c.phone && { key: 'phone', icon: 'phone', label: { fa: 'تماس', en: 'Call' }, href: 'tel:' + c.phone.replace(/[^\d+]/g, ''), text: c.phone, external: false },
  ];
  const list = all.filter(Boolean) as Ch[];
  const P = ['email', 'linkedin', 'github'];
  return { primary: list.filter((x) => P.includes(x.key)), secondary: list.filter((x) => !P.includes(x.key)) };
}

/** برای JSON-LD (sameAs) */
export const sameAs = () => channels().primary.concat(channels().secondary).filter((c) => /^https:/.test(c.href)).map((c) => c.href);
