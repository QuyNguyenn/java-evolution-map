---
id: javadoc-evolution
title: "Javadoc hiện đại"
short: "Javadoc"
track: tooling
summary: "HTML5 + tìm kiếm (9), `@snippet` (18), Markdown doc comment `///` (23)."
stages:
  - { version: 9, status: final, jep: 224, note: "HTML5" }
  - { version: 18, status: final, jep: 413, note: "@snippet" }
  - { version: 23, status: final, jep: 467, note: "Markdown" }
migration:
  impact: aware
  priority: low
---

## Vì sao

Viết Javadoc bằng HTML thủ công khó đọc; ví dụ code trong doc không được kiểm tra.
