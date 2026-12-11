---
id: foreign-function-memory
title: "Foreign Function & Memory API"
short: "FFM API"
track: panama
summary: "Call native functions and manage off-heap memory safely – a replacement for JNI."
stages:
  - { version: 14, status: incubator, jep: 370, note: "Foreign Memory Access" }
  - { version: 15, status: incubator, jep: 383 }
  - { version: 16, status: incubator, jep: 393 }
  - { version: 17, status: incubator, jep: 412, note: "merged with Foreign Linker" }
  - { version: 18, status: incubator, jep: 419 }
  - { version: 19, status: preview, jep: 424 }
  - { version: 20, status: preview, jep: 434 }
  - { version: 21, status: preview, jep: 442 }
  - { version: 22, status: final, jep: 454 }
migration:
  impact: aware
  priority: low
related: [jni-restrictions, vector-api]
---

## Why

JNI requires intermediate C code, crashes the JVM easily and is hard to maintain. `ByteBuffer.allocateDirect` is
limited to 2 GB and cannot be freed deterministically. FFM calls C libraries directly from Java with safety checks.
Eight incubator/preview rounds show how carefully a foundational API is treated.

## Before / after

**JNI**

```java
// Java
static native long strlen(String s);
// + a C file, javah/javac -h, a native library built for every OS
```

**Java 22+**

```java
Linker linker = Linker.nativeLinker();
MethodHandle strlen = linker.downcallHandle(
    linker.defaultLookup().find("strlen").orElseThrow(),
    FunctionDescriptor.of(ValueLayout.JAVA_LONG, ValueLayout.ADDRESS));
try (Arena arena = Arena.ofConfined()) {
    long len = (long) strlen.invokeExact(arena.allocateFrom("Hello"));
}
```

## Notes

The jextract tool generates Java bindings from C header files.
