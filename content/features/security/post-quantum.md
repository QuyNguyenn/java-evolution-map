---
id: post-quantum
title: "Post-quantum cryptography (PQC)"
short: "Post-quantum"
track: security
summary: "ML-KEM, ML-DSA (24); KDF API (25); PEM encodings (preview 25–27, final 28); hybrid key exchange for TLS 1.3 (27)."
stages:
  - { version: 24, status: final, jep: 496, note: "ML-KEM" }
  - { version: 24, status: final, jep: 497, note: "ML-DSA" }
  - { version: 24, status: preview, jep: 478, note: "KDF" }
  - { version: 25, status: final, jep: 510, note: "KDF API" }
  - { version: 25, status: preview, jep: 470, note: "PEM encodings" }
  - { version: 26, status: preview, jep: 524, note: "PEM encodings" }
  - { version: 27, status: final, jep: 527, note: "hybrid key exchange TLS 1.3" }
  - { version: 27, status: preview, jep: 538, note: "PEM encodings" }
  - { version: 28, status: final, note: "PEM encodings" }
migration:
  impact: aware
  priority: low
---

## Why

Future quantum computers may break RSA/ECC; data encrypted today can be stored and decrypted later ("harvest now,
decrypt later"). Moving to the FIPS 203/204 algorithms has to start early.
