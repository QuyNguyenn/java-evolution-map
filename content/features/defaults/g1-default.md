---
id: g1-default
title: "G1 is the default GC"
short: "G1 default"
track: defaults
summary: "G1 replaced Parallel GC as the default (9); from 27 it is the default in every environment."
stages:
  - { version: 9, status: default-change, jep: 248 }
  - { version: 27, status: default-change, jep: 523, note: "all environments" }
migration:
  impact: aware
  priority: high
  restore:
    - { at: 9, where: "java", how: "-XX:+UseParallelGC", note: "Java 8's default collector" }
    - { at: 27, where: "java", how: "-XX:+UseSerialGC", note: "Serial was chosen on one CPU / small heaps" }
related: [g1-improvements]
---

## Why

Modern applications value predictable pause times over maximum throughput. G1 is a better balance for most
workloads.

## Notes

Throughput and pause characteristics change when migrating from 8 – revisit tuning; throughput-bound batch jobs may keep `-XX:+UseParallelGC`.
