---
id: properties-utf8
title: ".properties files read as UTF-8"
short: "Properties UTF-8"
track: defaults
summary: "ResourceBundle reads .properties files as UTF-8 (falling back to ISO-8859-1)."
stages:
  - { version: 9, status: default-change, jep: 226 }
migration:
  impact: aware
  priority: low
  restore:
    - { at: 9, where: "java", how: "-Djava.util.PropertyResourceBundle.encoding=ISO-8859-1", note: "Malformed UTF-8 already falls back to ISO-8859-1" }
---

## Why

Needing `native2ascii` to write non-Latin text in message files was an unnecessary chore.
