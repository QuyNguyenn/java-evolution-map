---
id: javadoc-evolution
title: "Modern Javadoc"
short: "Javadoc"
track: tooling
summary: "HTML5 + search (9), `@snippet` (18), Markdown doc comments `///` (23)."
stages:
  - { version: 9, status: final, jep: 224, note: "HTML5" }
  - { version: 18, status: final, jep: 413, note: "@snippet" }
  - { version: 23, status: final, jep: 467, note: "Markdown" }
migration:
  impact: aware
  priority: low
---

## Why

Hand-written HTML in Javadoc is hard to read, and code examples in documentation were never checked.
