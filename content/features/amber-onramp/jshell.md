---
id: jshell
title: "JShell (REPL)"
short: "jshell"
track: amber-onramp
summary: "Try Java interactively, without a class or a main method."
stages:
  - { version: 9, status: final, jep: 222 }
migration:
  impact: aware
  priority: low
---

## Why

Every language had a REPL except Java – a real barrier for beginners and for quickly trying an API.

## Notes

Handy for exploring new APIs while migrating: run `jshell` and try `List.of(1,2,3).reversed()`.
