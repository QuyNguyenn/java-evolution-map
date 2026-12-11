---
id: simple-json-api
title: "Simple JSON API"
short: "JSON API"
track: core-api
summary: "A standard API to parse and create JSON without external libraries (incubator)."
stages:
  - { version: 28, status: incubator, jep: 540, tentative: true }
migration:
  impact: aware
  priority: low
---

## Why

JSON is the most common data format, yet the JDK has no API for it – every project pulls in Jackson or Gson.

## Notes

Targeted to JDK 28 – a future direction that does not affect a migration to 25.
