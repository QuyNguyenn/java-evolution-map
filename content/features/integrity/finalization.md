---
id: finalization
title: "Finalization phased out"
short: "Finalization"
track: integrity
summary: "`Object.finalize()` deprecated (9), deprecated for removal (18)."
stages:
  - { version: 9, status: deprecated }
  - { version: 18, status: deprecated-for-removal, jep: 421 }
migration:
  impact: adjust
  at: [18]
  scope: source
  priority: medium
  action: "Move to try-with-resources or `java.lang.ref.Cleaner`; test with `--finalization=disabled`."
---

## Why

Finalizers run at unpredictable times, may never run, slow down GC and can resurrect objects. There is no way to fix
them – only to replace them with something better.

## Before / after

**Java 8**

```java
class NativeResource {
    @Override protected void finalize() { release(); }
}
```

**Java 9+**

```java
class NativeResource implements AutoCloseable {
    private static final Cleaner CLEANER = Cleaner.create();
    private final Cleaner.Cleanable cleanable = CLEANER.register(this, new State());
    @Override public void close() { cleanable.clean(); }   // try-with-resources
}
```
