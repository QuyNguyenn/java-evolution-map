---
id: jlink
title: "jlink – custom runtimes"
short: "jlink"
track: jigsaw
summary: "Build a trimmed runtime with only the modules you need; from 24 no jmods directory is required."
stages:
  - { version: 9, status: final, jep: 282 }
  - { version: 24, status: final, jep: 493, note: "linking without JMODs" }
migration:
  impact: aware
  priority: low
related: [module-system]
---

## Why

Once the JDK is modular, you can ship exactly what you use – shrinking Docker images from hundreds of MB to a few
dozen.

## Notes

`jdeps --print-module-deps app.jar` lists the modules you need, then `jlink --add-modules ... --output jre`.
