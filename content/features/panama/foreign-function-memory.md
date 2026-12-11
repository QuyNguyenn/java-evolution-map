---
id: foreign-function-memory
title: "Foreign Function & Memory API"
short: "FFM API"
track: panama
summary: "Gọi hàm native và quản lý bộ nhớ off-heap an toàn – thay thế JNI."
stages:
  - { version: 14, status: incubator, jep: 370, note: "Foreign Memory Access" }
  - { version: 15, status: incubator, jep: 383 }
  - { version: 16, status: incubator, jep: 393 }
  - { version: 17, status: incubator, jep: 412, note: "gộp với Foreign Linker" }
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

## Vì sao

JNI buộc phải viết code C trung gian, dễ crash JVM và khó bảo trì. `ByteBuffer.allocateDirect` giới hạn 2GB và không
giải phóng chủ động được. FFM cho phép gọi thư viện C trực tiếp từ Java với kiểm tra an toàn. Lộ trình 8 vòng
incubator/preview cho thấy mức thận trọng với API nền tảng.

## Trước / sau

**JNI**

```java
// Java
static native long strlen(String s);
// + file C, javah/javac -h, biên dịch .so cho từng OS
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

## Lưu ý

Công cụ jextract sinh binding Java từ file header C.
