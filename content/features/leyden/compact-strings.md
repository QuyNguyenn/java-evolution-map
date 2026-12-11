---
id: compact-strings
title: "Compact strings"
short: "Compact strings"
track: leyden
summary: "Strings containing only Latin-1 characters are stored with 1 byte per character instead of 2."
stages:
  - { version: 9, status: final, jep: 254 }
migration:
  impact: aware
  priority: low
---

## Why

Strings make up a large part of a typical heap, and most contain only Latin-1 characters. The optimisation is fully
transparent: no API change, significantly less memory.

## Notes

Automatic – no code change needed.
