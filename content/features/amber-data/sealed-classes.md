---
id: sealed-classes
title: "Sealed classes & interfaces"
short: "Sealed"
track: amber-data
summary: "Giới hạn tập subclass bằng `sealed ... permits ...`."
stages:
  - { version: 15, status: preview, jep: 360 }
  - { version: 16, status: preview, jep: 397 }
  - { version: 17, status: final, jep: 409 }
migration:
  impact: aware
  priority: low
related: [records, pattern-matching-switch]
---

## Vì sao

Kế thừa trong Java là "mở cho tất cả" hoặc "đóng hoàn toàn" (`final`). Nhiều mô hình nghiệp vụ là tập đóng (vd
`PaymentResult` chỉ có `Success`/`Failure`). Sealed cho compiler biết tập đó, nhờ vậy switch có thể kiểm tra
exhaustiveness – thêm subtype mới thì compiler chỉ ra mọi chỗ cần xử lý.

## Trước / sau

**Java 8**

```java
// Không cách nào ngăn class khác implement PaymentResult
interface PaymentResult {}
final class Success implements PaymentResult { ... }
final class Failure implements PaymentResult { ... }
```

**Java 17+**

```java
sealed interface PaymentResult permits Success, Failure {}
record Success(String txId) implements PaymentResult {}
record Failure(String reason) implements PaymentResult {}
```
