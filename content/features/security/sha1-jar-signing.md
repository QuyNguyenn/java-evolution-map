---
id: sha1-jar-signing
title: "SHA-1 signed JARs treated as unsigned"
short: "SHA-1 JARs"
track: security
summary: "SHA-1 signatures on JARs are no longer accepted."
stages:
  - { version: 18, status: default-change }
migration:
  impact: adjust
  at: [18]
  scope: build
  priority: low
  action: "Re-sign JARs with SHA-256 or stronger."
backports:
  - { release: "8u351", date: 2022-10-18 }
---

## Why

SHA-1 is practically broken (chosen-prefix collisions).
