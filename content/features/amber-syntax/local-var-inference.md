---
id: local-var-inference
title: "Local-variable type inference (`var`)"
short: "var"
track: amber-syntax
summary: "Suy luận kiểu cho biến local có giá trị khởi tạo; Java 11 cho phép `var` ở tham số lambda."
stages:
  - { version: 10, status: final, jep: 286 }
  - { version: 11, status: final, jep: 323, note: "var trong tham số lambda" }
migration:
  impact: aware
  priority: low
related: [restricted-identifiers]
---

## Vì sao

Khai báo kiểu lặp lại hai lần (`Map<String, List<Order>> m = new HashMap<String, List<Order>>()`) là nhiễu thuần túy.
`var` chỉ áp dụng cho biến local để giữ API công khai luôn có kiểu tường minh. `var` trong lambda (11) tồn tại chủ yếu
để gắn annotation lên tham số.

## Trước / sau

**Java 8**

```java
Map<String, List<Order>> ordersByCustomer = new HashMap<>();
for (Map.Entry<String, List<Order>> e : ordersByCustomer.entrySet()) { ... }
```

**Java 10+**

```java
var ordersByCustomer = new HashMap<String, List<Order>>();
for (var e : ordersByCustomer.entrySet()) { ... }

BiFunction<String, String, String> f = (@NonNull var a, @NonNull var b) -> a + b; // Java 11
```

## Lưu ý

Dùng `var` khi kiểu đã rõ ở vế phải; tránh khi làm khó đọc (vd `var x = service.process();`).
