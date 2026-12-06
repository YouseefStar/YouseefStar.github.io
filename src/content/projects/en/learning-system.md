---
title: "Learning System"
tagline: "Infrastructure for learning better."
summary: "A complete system for managing courses, content and the learning process, with a dashboard that continues each learner's path."
kind: "EdTech"
category: [edu]
role: "Independent builder; product design and development"
status: development
year: 2025
# TODO: replace the stack and links with the project's real ones
stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "S3 Storage"]
demo: "https://youseefstar.ir/demo/learning/"
cover: "1522202176988-66273c2fd55f"
coverAlt: "A group working on a learning project with laptops"
metric:
  value: "One personal path"
  label: "A dashboard that continues each learner from where they stopped."
problem: "Online learning platforms usually offer a catalogue of courses rather than a path; the learner does not know the next step and drops out halfway."
approach:
  - "The data model is built around a path, not a course: every lesson is a node with prerequisites, so order is derived."
  - "The dashboard highlights one thing — the next step. Everything else sits a layer down."
  - "Content authoring starts from a simple editor so a teacher can publish without extra tooling."
screenshots:
  - desktop: "/img/projects/learning-system/1-1392.webp"
    alt: "Learning dashboard with a progress ring and a course path"
    caption: "Learning dashboard: weekly progress and the path ahead."
  - desktop: "/img/projects/learning-system/2-1392.webp"
    alt: "Close view of the progress ring and stats in the dashboard"
    caption: "Weekly progress and per-area status."
  - desktop: "/img/projects/learning-system/3-1392.webp"
    alt: "Close view of the lesson path in the dashboard"
    caption: "The lesson path, with the next step made explicit."
---

Most online learning platforms are course shops: catalogue, purchase, video, done. But learning does not end with watching; it ends with continuing. Learning System is built around that idea.

## A path, not a catalogue

In the data model every lesson is a node with its own prerequisites, so the system can say which step comes next and why. That architectural decision is the real difference from a video list.

## A dashboard with one job

The dashboard is deliberately quiet: one progress ring, one next step, and a few numbers a layer down. The goal is that a learner understands within two seconds what to do now.
