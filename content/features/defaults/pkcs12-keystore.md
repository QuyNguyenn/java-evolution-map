---
id: pkcs12-keystore
title: "PKCS12 is the default keystore"
short: "PKCS12"
track: defaults
summary: "keytool creates PKCS12 instead of JKS; existing JKS keystores still load."
stages:
  - { version: 9, status: default-change, jep: 229 }
migration:
  impact: aware
  priority: low
---

## Why

PKCS12 is the industry standard, usable with OpenSSL and other tools; JKS is a Java-only format.
