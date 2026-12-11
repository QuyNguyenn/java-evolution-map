---
id: scoped-values
title: "Scoped Values"
short: "Scoped Values"
track: loom
summary: "Chia sẻ dữ liệu bất biến trong phạm vi lời gọi – thay thế ThreadLocal, hiệu quả với virtual threads."
stages:
  - { version: 20, status: incubator, jep: 429 }
  - { version: 21, status: preview, jep: 446 }
  - { version: 22, status: preview, jep: 464 }
  - { version: 23, status: preview, jep: 481 }
  - { version: 24, status: preview, jep: 487 }
  - { version: 25, status: final, jep: 506 }
migration:
  impact: aware
  priority: low
related: [virtual-threads, structured-concurrency]
---

## Vì sao

ThreadLocal có ba vấn đề: giá trị sửa được ở bất cứ đâu, vòng đời không rõ (dễ rò rỉ trong thread pool), và tốn bộ
nhớ khi có hàng triệu virtual thread kế thừa. Scoped value bất biến và tự hết hiệu lực khi ra khỏi phạm vi.

## Trước / sau

**ThreadLocal**

```java
static final ThreadLocal<User> CURRENT = new ThreadLocal<>();
CURRENT.set(user);
try { handle(request); } finally { CURRENT.remove(); }
```

**Java 25**

```java
static final ScopedValue<User> CURRENT = ScopedValue.newInstance();
ScopedValue.where(CURRENT, user).run(() -> handle(request));
// bên trong: CURRENT.get()
```
