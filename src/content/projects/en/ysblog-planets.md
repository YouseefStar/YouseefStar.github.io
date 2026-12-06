---
title: "YSBlog / Planets"
tagline: "One blog, two different worlds."
summary: "A blog with two experiences: a minimal mode for comfortable reading and a 3D mode for exploring a universe of topics."
kind: "Publishing"
category: [web]
role: "Independent builder; experience design and development"
status: development
year: 2023
# TODO: replace the stack and links with the project's real ones
stack: ["Astro", "TypeScript", "Three.js", "MDX", "Cloudflare Pages"]
demo: "https://youseefstar.ir/demo/ysblog/"
cover: "1462331940025-496dfbfc7564"
coverAlt: "A solar system of planets in space"
metric:
  value: "Two experiences"
  label: "Minimal reading and 3D exploration over one set of content."
problem: "Reading text and exploring topics are two different needs; a single layout always sacrifices one of them."
approach:
  - "Content is written once in MDX and two presentation layers sit on top of it, so data is never duplicated."
  - "The 3D mode is deliberately light: one scene, a few orbits and topic links, with no heavy asset on mobile."
  - "The default reading path stays simple and fast; effects are optional and respect prefers-reduced-motion."
screenshots:
  - desktop: "/img/projects/ysblog-planets/1-1392.webp"
    alt: "Minimal reading mode for an article on YSBlog"
    caption: "Reading mode: one column of text, no distractions."
  - desktop: "/img/projects/ysblog-planets/2-1392.webp"
    alt: "The blog's 3D mode with planets on orbits"
    caption: "3D mode: topics as planets on orbits."
  - desktop: "/img/projects/ysblog-planets/3-1392.webp"
    alt: "Post index in a three-column card grid"
    caption: "Post index with topic filters."
---

YSBlog has two modes, and that is deliberate: reading and exploring are different behaviours. Someone who came for one article should not wait for a 3D scene, and someone browsing topics should not get lost in an endless list.

## One body of content, two views

Every post is stored once as MDX. The minimal mode and the planets mode both read from that same data, so nothing is written twice or kept in sync.

## Light, even in 3D

The scene is just a camera, a few orbits and topic nodes. No heavy textures or expensive post-processing sit on the first load, and mobile runs the same experience with fewer particles.
