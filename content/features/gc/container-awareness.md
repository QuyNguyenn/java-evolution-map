---
id: container-awareness
title: "Container-aware JVM"
short: "Container aware"
track: gc
summary: "The JVM reads CPU/RAM limits from cgroups; cgroup v2 support from 15."
stages:
  - { version: 10, status: final, note: "UseContainerSupport" }
  - { version: 15, status: final, note: "cgroup v2" }
migration:
  impact: aware
  priority: high
backports:
  - { release: "8u191", date: 2018-10-16 }
---

## Why

A JVM in Docker used to see the host's RAM and CPUs and get OOM-killed. Container awareness is a prerequisite for
running Java correctly on Kubernetes.

## Notes

Use `-XX:MaxRAMPercentage` instead of a fixed `-Xmx` in containers. cgroup v2 detection (JDK-8230305) reached OpenJDK 8u372 and 11.0.16 – older Java 8 builds ignore container limits on cgroup v2 hosts.
