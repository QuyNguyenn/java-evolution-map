---
id: value-classes
title: "Value classes & objects"
short: "Value classes"
track: valhalla
summary: "Classes without identity that the JVM can store flat like primitives – not in Java 25."
stages:
  - { version: 28, status: preview, jep: 539, note: "strict field initialization in the JVM" }
  - { version: 28, status: preview, jep: 401, note: "Value Objects" }
migration:
  impact: aware
  priority: low
related: [value-based-classes, vector-api, compact-object-headers]
---

## Why

Every Java object has a header and is reached through a pointer: a `Point[]` is an array of pointers scattered over
the heap, causing cache misses and wasting memory. Valhalla aims for "codes like a class, works like an int". It is
the deepest change to the memory model since Java 1.0, researched for more than ten years.

## Notes

Outside the Java 25 scope, but the reason for several changes that already shipped (JEP 390, the waiting Vector API).
