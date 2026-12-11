---
id: crypto-algorithms
title: "New cryptographic algorithms"
short: "New crypto"
track: security
summary: "DRBG, SHA-3 (9); X25519, ChaCha20 (11); EdDSA (15); KEM API (21)."
stages:
  - { version: 9, status: final, jep: 273, note: "DRBG" }
  - { version: 9, status: final, jep: 287, note: "SHA-3" }
  - { version: 11, status: final, jep: 324, note: "X25519/X448" }
  - { version: 11, status: final, jep: 329, note: "ChaCha20-Poly1305" }
  - { version: 15, status: final, jep: 339, note: "EdDSA" }
  - { version: 21, status: final, jep: 452, note: "KEM API" }
migration:
  impact: aware
  priority: low
---

## Why

Cryptographic standards keep changing; the JDK has to support modern algorithms so applications do not depend on
Bouncy Castle.
