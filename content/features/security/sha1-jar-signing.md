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
  restore:
    - { at: 18, where: "security", how: "Remove the SHA1 SignedJAR entries from jdk.certpath.disabledAlgorithms and jdk.jar.disabledAlgorithms", note: "At your own risk; re-sign with SHA-256" }
backports:
  - { release: "8u351", date: 2022-10-18 }
---

## Why

SHA-1 is practically broken (chosen-prefix collisions).
