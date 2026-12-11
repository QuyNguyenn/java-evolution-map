---
id: compact-object-headers
title: "Compact object headers (Project Lilliput)"
short: "Compact headers"
track: leyden
summary: "Object headers shrink from 12 to 8 bytes on 64-bit – 10–20% less heap for apps with many small objects."
stages:
  - { version: 24, status: experimental, jep: 450 }
  - { version: 25, status: final, jep: 519, note: "product feature, opt-in" }
  - { version: 27, status: default-change, jep: 534, note: "enabled by default" }
migration:
  impact: aware
  priority: low
related: [value-classes]
---

## Why

Every Java object carries a 12–16 byte header, often more than its own data. Lilliput shrinks the header to reduce
memory and improve cache density.

## Notes

On 25–26 enable with `-XX:+UseCompactObjectHeaders`; from 27 it is the default. Benchmark before relying on it in production.
