---
id: unlimited-crypto
title: "Unlimited crypto policy by default"
short: "Unlimited crypto"
track: defaults
summary: "No need to install the JCE Unlimited Strength Policy files."
stages:
  - { version: 9, status: default-change }
migration:
  impact: aware
  priority: low
backports:
  - { release: "8u161", date: 2018-01-16 }
---

## Why

US export restrictions on cryptography were relaxed long ago; the manual install step only caused friction.

## Notes

Remove the JCE policy install step from Dockerfiles and scripts.
