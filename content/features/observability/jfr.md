---
id: jfr
title: "Java Flight Recorder"
short: "JFR"
track: observability
summary: "JFR free in OpenJDK (11), event streaming (14), CPU-time profiling, cooperative sampling & method tracing (25), in-process data redaction (27)."
stages:
  - { version: 11, status: final, jep: 328 }
  - { version: 14, status: final, jep: 349, note: "event streaming" }
  - { version: 25, status: experimental, jep: 509, note: "CPU-time profiling (Linux)" }
  - { version: 25, status: final, jep: 518, note: "cooperative sampling" }
  - { version: 25, status: final, jep: 520, note: "method timing & tracing" }
  - { version: 27, status: behavior-change, jep: 536, note: "in-process data redaction" }
migration:
  impact: aware
  priority: low
backports:
  - { release: "8u262", date: 2020-07-14 }
---

## Why

Before 11, JFR was a commercial feature of Oracle JDK. Open-sourcing it made low-overhead production profiling
available to everyone.

## Notes

`-XX:StartFlightRecording`; analyse with JDK Mission Control.
