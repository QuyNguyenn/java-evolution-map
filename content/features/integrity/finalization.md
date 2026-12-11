---
id: finalization
title: "Finalization bị loại bỏ dần"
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
  action: "Chuyển sang try-with-resources hoặc `java.lang.ref.Cleaner`; chạy thử với `--finalization=disabled`."
---

## Vì sao

Finalizer chạy không xác định thời điểm, có thể không bao giờ chạy, làm chậm GC và có thể "hồi sinh" object. Không
có cách nào sửa – chỉ có thể thay bằng cơ chế tốt hơn.

## Trước / sau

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
