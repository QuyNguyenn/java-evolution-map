---
id: framework-baseline
title: "Frameworks raise their Java baseline"
short: "Framework 17+"
track: tooling
summary: "Spring Framework 6 / Spring Boot 3 require Java 17+ and Jakarta EE 9+ (`javax.*` → `jakarta.*`)."
stages:
  - { version: 17, status: ecosystem }
migration:
  impact: adjust
  at: [17]
  scope: build
  priority: high
  action: "Plan framework upgrades alongside Java; use OpenRewrite to migrate `javax` → `jakarta` automatically."
related: [java-ee-corba-removal]
---

## Why

Not a Java change, but often the most expensive part of a migration: the ecosystem uses LTS releases as the point to
drop older versions.
