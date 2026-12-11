---
id: this-escape-lint
title: "this-escape warning"
short: "this-escape"
track: tooling
summary: "javac warns when a constructor leaks `this` before initialisation completes."
stages:
  - { version: 21, status: final }
migration:
  impact: aware
  priority: low
---

## Why

Calling an overridable method from a constructor is a classic subtle bug.

## Notes

Builds using `-Werror` with `-Xlint:all` may fail because of the new warning.
