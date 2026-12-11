---
id: compact-strings
title: "Compact Strings"
short: "Compact Strings"
track: leyden
summary: "String chỉ chứa Latin-1 lưu 1 byte/ký tự thay vì 2."
stages:
  - { version: 9, status: final, jep: 254 }
migration:
  impact: aware
  priority: low
---

## Vì sao

String chiếm phần lớn heap của ứng dụng thông thường, và đa số chỉ chứa ký tự Latin-1. Tối ưu hoàn toàn trong suốt:
không đổi API, giảm đáng kể memory.

## Lưu ý

Tự động – không cần thay đổi code.
