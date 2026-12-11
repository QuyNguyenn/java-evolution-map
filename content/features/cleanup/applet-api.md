---
id: applet-api
title: "Applet API"
short: "Applet"
track: cleanup
summary: "Deprecated (9), deprecated for removal (17), bị gỡ (26)."
stages:
  - { version: 9, status: deprecated, jep: 289 }
  - { version: 17, status: deprecated-for-removal, jep: 398 }
  - { version: 26, status: removed, jep: 504 }
migration:
  impact: adjust
  at: [17]
  scope: source
  priority: low
  action: "Loại bỏ code applet/JApplet."
related: [security-manager]
---

## Vì sao

Không trình duyệt nào còn hỗ trợ plugin Java từ lâu.
