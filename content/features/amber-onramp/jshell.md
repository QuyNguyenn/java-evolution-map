---
id: jshell
title: "JShell (REPL)"
short: "jshell"
track: amber-onramp
summary: "Chạy thử Java tương tác, không cần class hay main."
stages:
  - { version: 9, status: final, jep: 222 }
migration:
  impact: aware
  priority: low
---

## Vì sao

Ngôn ngữ nào cũng có REPL trừ Java – rào cản lớn cho người mới và cho việc thử nhanh một API.

## Lưu ý

Hữu ích để khám phá API mới khi migrate: `jshell` rồi gõ thử `List.of(1,2,3).reversed()`.
