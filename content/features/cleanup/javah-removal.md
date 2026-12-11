---
id: javah-removal
title: "javah tool removed"
short: "javah removed"
track: cleanup
summary: "Generate JNI headers with `javac -h`."
stages:
  - { version: 10, status: removed, jep: 313 }
migration:
  impact: adjust
  at: [10]
  scope: build
  priority: low
  action: "Use `javac -h <dir>`."
---

## Why

The functionality had already been part of javac since Java 8.
