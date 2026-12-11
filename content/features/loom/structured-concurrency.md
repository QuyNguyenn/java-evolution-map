---
id: structured-concurrency
title: "Structured Concurrency"
short: "Structured conc."
track: loom
summary: "Quản lý nhóm subtask như một đơn vị: lỗi/hủy lan truyền, không rò rỉ thread – vẫn đang preview."
stages:
  - { version: 19, status: incubator, jep: 428 }
  - { version: 20, status: incubator, jep: 437 }
  - { version: 21, status: preview, jep: 453 }
  - { version: 22, status: preview, jep: 462 }
  - { version: 23, status: preview, jep: 480 }
  - { version: 24, status: preview, jep: 499 }
  - { version: 25, status: preview, jep: 505, note: "API mới: StructuredTaskScope.open()" }
  - { version: 26, status: preview }
migration:
  impact: aware
  priority: low
related: [virtual-threads, scoped-values]
---

## Vì sao

Với `ExecutorService`, nếu một subtask lỗi, các subtask khác vẫn chạy tiếp và có thể rò rỉ. Structured concurrency
áp dụng nguyên tắc của structured programming cho concurrency: subtask không sống lâu hơn khối code tạo ra nó.

## Trước / sau

**Java 8**

```java
Future<User> user = pool.submit(() -> findUser(id));
Future<List<Order>> orders = pool.submit(() -> findOrders(id));
return new Page(user.get(), orders.get());   // findUser lỗi -> findOrders vẫn chạy
```

**Java 25 (preview)**

```java
try (var scope = StructuredTaskScope.open()) {
    var user = scope.fork(() -> findUser(id));
    var orders = scope.fork(() -> findOrders(id));
    scope.join();                     // một subtask lỗi -> subtask còn lại bị hủy
    return new Page(user.get(), orders.get());
}
```

## Lưu ý

API đã đổi nhiều lần giữa các vòng preview; code viết theo API preview cũ phải sửa khi lên bản mới.
