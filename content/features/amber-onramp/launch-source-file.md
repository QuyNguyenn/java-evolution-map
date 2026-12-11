---
id: launch-source-file
title: "Run source files directly"
short: "java File.java"
track: amber-onramp
summary: "`java Hello.java` runs without javac (11); multi-file source programs (22)."
stages:
  - { version: 11, status: final, jep: 330 }
  - { version: 22, status: final, jep: 458, note: "multi-file programs" }
migration:
  impact: aware
  priority: low
---

## Why

Running a small program meant compiling it first. Removing that step lets Java be used like a scripting language and
makes it easier to learn.

## Notes

Utility scripts (e.g. checking configuration during migration) can be written in Java instead of bash.
