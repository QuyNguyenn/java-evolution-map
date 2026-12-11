---
id: modular-runtime-image
title: "Modular runtime image (rt.jar, tools.jar removed)"
short: "No rt.jar"
track: jigsaw
summary: "rt.jar, tools.jar, lib/ext and endorsed dirs are gone; JDK classes are read through `jrt:/`."
stages:
  - { version: 9, status: removed, jep: 220 }
migration:
  impact: adjust
  at: [9]
  scope: build
  priority: medium
  action: "Fix scripts/tools referring to `rt.jar` or `tools.jar`; drop `-Djava.ext.dirs`, `-Djava.endorsed.dirs`, `-Xbootclasspath/p` (use `--patch-module`). Use `javax.tools.ToolProvider` instead of tools.jar."
related: [module-system]
---

## Why

The JDK's file layout is an implementation detail, yet many tools and scripts depended on it. A modular runtime image
lets the JDK optimise how it stores classes.
