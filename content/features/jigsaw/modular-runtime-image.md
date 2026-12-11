---
id: modular-runtime-image
title: "Runtime image dạng module (gỡ rt.jar, tools.jar)"
short: "Gỡ rt.jar"
track: jigsaw
summary: "rt.jar, tools.jar, lib/ext và endorsed dirs bị gỡ; class JDK đọc qua `jrt:/`."
stages:
  - { version: 9, status: removed, jep: 220 }
migration:
  impact: adjust
  at: [9]
  scope: build
  priority: medium
  action: "Sửa script/tool tham chiếu `rt.jar`, `tools.jar`; bỏ `-Djava.ext.dirs`, `-Djava.endorsed.dirs`, `-Xbootclasspath/p` (dùng `--patch-module`). Dùng `javax.tools.ToolProvider` thay tools.jar."
related: [module-system]
---

## Vì sao

Cấu trúc file của JDK là chi tiết cài đặt, nhưng nhiều công cụ và script phụ thuộc vào nó. Đổi sang runtime image dạng
module cho phép JDK tự do tối ưu cách lưu trữ.
