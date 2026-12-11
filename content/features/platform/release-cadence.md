---
id: release-cadence
title: "Six-month release cadence"
short: "6-month cadence"
track: platform
summary: "Feature releases every March and September; LTS: 8, 11, 17, 21, 25 (every two years since 17)."
stages:
  - { version: 10, status: final, jep: 322 }
  - { version: 17, status: final, note: "LTS every two years" }
migration:
  impact: aware
  priority: low
---

## Why

Java 9 slipped several times while waiting for Jigsaw – the whole platform was held back by one feature. The new
model: the train leaves on time and features board when ready. Together with incubator/preview, a large feature ships
in parts across several releases – which is why this map has long "lines".

## Notes

Production should use LTS releases; a non-LTS release is supported only until the next one ships.
