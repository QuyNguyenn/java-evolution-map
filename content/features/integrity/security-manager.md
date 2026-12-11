---
id: security-manager
title: "Security Manager bị loại bỏ"
short: "Security Manager"
track: integrity
summary: "Deprecated for removal ở 17, vô hiệu hóa vĩnh viễn ở 24."
stages:
  - { version: 17, status: deprecated-for-removal, jep: 411 }
  - { version: 24, status: removed, jep: 486, note: "vô hiệu hóa vĩnh viễn" }
migration:
  impact: adjust
  at: [17, 24]
  scope: source
  priority: high
  action: "`System.setSecurityManager` ném UnsupportedOperationException từ 24; `-Djava.security.manager=...` (trừ `disallow`) làm JVM lỗi khởi động. Gỡ code sandbox, kiểm tra thư viện/app server cũ."
related: [applet-api]
---

## Vì sao

Security Manager được thiết kế cho applet chạy code không tin cậy. Nó hiếm khi được dùng đúng, tốn chi phí cho mọi
thao tác của JDK, và không chống được các lỗ hổng hiện đại. Cô lập ở mức container/OS hiệu quả hơn.
