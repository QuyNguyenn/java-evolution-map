---
id: strong-encapsulation
title: "Đóng gói mạnh nội bộ JDK"
short: "Encapsulation"
track: integrity
summary: "API nội bộ (sun.*, com.sun.*) bị khóa dần: 9 cảnh báo, 16 chặn mặc định, 17 bỏ hẳn lối thoát `--illegal-access`."
stages:
  - { version: 9, status: final, jep: 260, note: "đóng gói API nội bộ, --illegal-access=permit" }
  - { version: 16, status: default-change, jep: 396, note: "--illegal-access=deny mặc định" }
  - { version: 17, status: removed, jep: 403, note: "bỏ option --illegal-access" }
migration:
  impact: adjust
  at: [16, 17]
  scope: build
  priority: high
  action: "Chạy `jdeps --jdk-internals`; thay API nội bộ (vd `sun.misc.BASE64Encoder` → `java.util.Base64`); nâng cấp thư viện; chỉ dùng `--add-opens` cụ thể như giải pháp tạm."
related: [module-system, unsafe-memory-access]
---

## Vì sao

Hàng nghìn thư viện dùng reflection chọc vào nội bộ JDK. Hệ quả: JDK không thể sửa hay tối ưu phần nội bộ mà không
làm vỡ hệ sinh thái, và mọi bảo đảm an toàn đều có thể bị vượt qua. Lộ trình 9 → 16 → 17 cho hệ sinh thái 4 năm để
thích nghi. Đây là thay đổi gây lỗi khi migrate nhiều nhất.

## Trước / sau

**Lỗi điển hình (Java 17+)**

```text
java.lang.reflect.InaccessibleObjectException:
  Unable to make field private final byte[] java.lang.String.value accessible:
  module java.base does not "opens java.lang" to unnamed module
```

**Cách xử lý**

```bash
# 1. Ưu tiên: nâng cấp thư viện (Lombok, Mockito, Spring, Hibernate, Gson, XStream...)
# 2. Tạm thời: mở đúng package cần thiết
java --add-opens java.base/java.lang=ALL-UNNAMED -jar app.jar
# Phát hiện phụ thuộc API nội bộ
jdeps --jdk-internals app.jar
```
