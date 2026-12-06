import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// تصویر: یا id تصویر Unsplash (مثل 1462331940025-496dfbfc7564) یا مسیر فایل داخل public مثل /shots/x.webp
const shot = z.object({
  desktop: z.string(),            // نسخه‌ی دسکتاپ (حدود 1600×1000)
  mobile: z.string().optional(),  // نسخه‌ی موبایل (حدود 750×1500)
  alt: z.string(),
  caption: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string().max(170),          // meta description
    kind: z.string(),                      // SaaS / Publishing / ...
    category: z.array(z.enum(['ai', 'web', 'edu'])),
    role: z.string(),                      // نقش تو
    status: z.enum(['online', 'development', 'opensource']),
    year: z.number().optional(),
    order: z.number().default(99),
    stack: z.array(z.string()),            // تکنولوژی‌ها
    demo: z.string().url().optional(),
    github: z.string().url().optional(),
    cover: z.string(),
    coverAlt: z.string(),
    metric: z.object({ value: z.string(), label: z.string() }).optional(), // نتیجه‌ی قابل‌اندازه‌گیری
    problem: z.string().optional(),                 // مسئله‌ای که پروژه حل می‌کند
    approach: z.array(z.string()).default([]),      // تصمیم‌های کلیدی (چرا این‌طور ساخته شد)
    screenshots: z.array(shot).default([]),
    outputs: z.array(shot.extend({ title: z.string() })).default([]),      // نمونه خروجی‌های محصول
  }),
});

const writings = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writings' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tag: z.string(),
    cover: z.string(),
    coverAlt: z.string(),
  }),
});

export const collections = { projects, writings };
