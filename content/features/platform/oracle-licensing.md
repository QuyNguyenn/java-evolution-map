---
id: oracle-licensing
title: "Oracle JDK licensing changes"
short: "Licensing"
track: platform
summary: "Oracle JDK 11–16 required a subscription for production; from 17 under NFTC. OpenJDK builds (Temurin, Corretto, Zulu...) are free."
stages:
  - { version: 11, status: ecosystem }
  - { version: 17, status: ecosystem, note: "NFTC" }
migration:
  impact: aware
  priority: high
  note: "Choose a distribution that fits company policy before migrating."
---

## Why

Oracle moved Oracle JDK to a commercial model while OpenJDK became the fully featured reference build.
