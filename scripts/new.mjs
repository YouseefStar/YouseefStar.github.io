#!/usr/bin/env node
// npm run new project my-slug   |   npm run new writing my-slug
// فایل‌های فارسی و انگلیسی را با قالب آماده می‌سازد (متن هر زبان جدا نوشته می‌شود).
import fs from 'node:fs';
import path from 'node:path';

const [kind, slug] = process.argv.slice(2);
if (!['project', 'writing'].includes(kind) || !/^[a-z0-9-]+$/.test(slug || '')) {
  console.log('Usage: npm run new <project|writing> <slug-with-dashes>');
  process.exit(1);
}
const today = new Date().toISOString().slice(0, 10);
const T = (l, fa, en) => (l === 'fa' ? fa : en);
const tpl = {
  project: (l) => `---
title: "${T(l, 'عنوان پروژه', 'Project title')}"
tagline: "${T(l, 'یک جمله‌ی کوتاه', 'One short sentence')}"
summary: "${T(l, 'توضیح ۱۴۰ تا ۱۶۰ کاراکتری برای گوگل', 'A 140–160 character description for Google')}"
kind: "SaaS"
category: [web]          # ai | web | edu
role: "${T(l, 'نقش من', 'My role')}"
status: development      # online | development | opensource
order: 10
stack: ["Astro"]
cover: "/img/photos/1462331940025-496dfbfc7564-960.webp"
coverAlt: "${T(l, 'توضیح تصویر', 'Image description')}"
metric:
  value: "${T(l, 'عدد', 'Number')}"
  label: "${T(l, 'توضیح نتیجه', 'What the number means')}"
# demo: "https://..."
# github: "https://github.com/..."
# screenshots:
#   - desktop: "/shots/${slug}-desktop.webp"
#     mobile: "/shots/${slug}-mobile.webp"
#     alt: ""
---

## ${T(l, 'مسئله', 'The problem')}

## ${T(l, 'راه‌حل', 'The solution')}

## ${T(l, 'چالش فنی', 'The challenge')}

## ${T(l, 'نتیجه', 'The outcome')}
`,
  writing: (l) => `---
title: "${T(l, 'عنوان نوشته', 'Post title')}"
description: "${T(l, 'خلاصه‌ی ۱۴۰ تا ۱۶۰ کاراکتری برای گوگل', 'A 140–160 character summary for Google')}"
date: ${today}
tag: "Notes"
cover: "/img/photos/1456513080510-7bf3a84b82f8-960.webp"
coverAlt: "${T(l, 'توضیح تصویر', 'Image description')}"
---

${T(l, 'متن نوشته…', 'Write here…')}
`,
};
for (const l of ['fa', 'en']) {
  const dir = path.join('src/content', kind === 'project' ? 'projects' : 'writings', l);
  fs.mkdirSync(dir, { recursive: true });
  const f = path.join(dir, `${slug}.md`);
  if (fs.existsSync(f)) { console.log('exists, skipped:', f); continue; }
  fs.writeFileSync(f, tpl[kind](l));
  console.log('created:', f);
}
