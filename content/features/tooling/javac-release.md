---
id: javac-release
title: "javac --release"
short: "--release"
track: tooling
summary: "Compile for a target release against exactly that release's API."
stages:
  - { version: 9, status: final, jep: 247 }
migration:
  impact: aware
  priority: low
---

## Why

`-source 8 -target 8` on a newer JDK still lets code call APIs that do not exist in Java 8 – the error only shows up
at run time. `--release` checks the API too.

## Notes

Maven: `<maven.compiler.release>`. Very useful in phase 1 of a migration: run on JDK 25 while still building with `--release 8`.
