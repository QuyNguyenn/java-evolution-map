---
id: compact-source-files
title: "Compact source files & instance main"
short: "Compact source"
track: amber-onramp
summary: "`void main() { IO.println(\"Hi\"); }` – no class declaration needed; new `java.lang.IO` class."
stages:
  - { version: 21, status: preview, jep: 445, note: "unnamed classes" }
  - { version: 22, status: preview, jep: 463 }
  - { version: 23, status: preview, jep: 477 }
  - { version: 24, status: preview, jep: 495 }
  - { version: 25, status: final, jep: 512 }
migration:
  impact: aware
  priority: low
---

## Why

`public static void main(String[] args)` forces a beginner through five concepts before the first line of code. The
goal is an on-ramp: start small and grow into a full program without rewriting.

## Before / after

**Before**

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}
```

**Java 25**

```java
void main() {
    IO.println("Hello");
}
```
