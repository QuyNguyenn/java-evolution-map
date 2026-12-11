---
id: obsolete-jvm-flags
title: "Obsolete JVM flags"
short: "JVM flags"
track: tooling
summary: "Many old flags are ignored with a warning or make the JVM refuse to start ('Unrecognized VM option')."
stages:
  - { version: 9, status: behavior-change, note: "GC logging flags" }
  - { version: 14, status: behavior-change, note: "CMS flags" }
  - { version: 17, status: behavior-change, note: "--illegal-access" }
  - { version: 24, status: behavior-change, note: "ZGenerational" }
migration:
  impact: adjust
  at: [9, 14, 17, 24]
  scope: runtime
  priority: high
  action: "Review all JAVA_OPTS/Dockerfiles/scripts; run `java <flags> -version` on the target JDK."
related: [unified-logging, cms-removal]
---

## Why

The JVM retires flags in rounds: deprecated → obsolete (ignored) → expired (error). Configuration accumulated over
years in Dockerfiles, systemd units and scripts is where they hide.
