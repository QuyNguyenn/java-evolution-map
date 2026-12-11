---
id: legacy-thread-methods
title: "Gỡ các method nguy hiểm của Thread"
short: "Thread.stop…"
track: cleanup
summary: "`destroy`, `stop(Throwable)` bị gỡ (11); `stop()` ném UOE (20); `suspend/resume` bị gỡ (23)."
stages:
  - { version: 11, status: removed, note: "Thread.destroy, stop(Throwable)" }
  - { version: 20, status: behavior-change, note: "Thread.stop() ném UOE" }
  - { version: 23, status: removed, note: "suspend, resume, ThreadGroup.stop" }
migration:
  impact: adjust
  at: [11, 20, 23]
  scope: source
  priority: medium
  action: "Dùng cơ chế dừng hợp tác: `interrupt()` + kiểm tra cờ."
---

## Vì sao

Các method này deprecated từ Java 1.2 vì vốn không an toàn: dừng thread giữa chừng để lại object ở trạng thái hỏng.
Virtual threads là lý do cuối cùng để dọn sạch.
