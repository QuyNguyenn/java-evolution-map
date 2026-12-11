---
id: legacy-ports
title: "Legacy ports removed"
short: "Legacy ports"
track: cleanup
summary: "Solaris/SPARC (15), Windows 32-bit (24), all 32-bit x86 ports (25); macOS/x64 deprecated (28)."
stages:
  - { version: 14, status: deprecated-for-removal, jep: 362 }
  - { version: 15, status: removed, jep: 381, note: "Solaris/SPARC" }
  - { version: 21, status: deprecated-for-removal, jep: 449, note: "Windows 32-bit" }
  - { version: 24, status: removed, jep: 479, note: "Windows 32-bit" }
  - { version: 24, status: deprecated-for-removal, jep: 501, note: "x86 32-bit" }
  - { version: 25, status: removed, jep: 503, note: "x86 32-bit" }
  - { version: 28, status: deprecated-for-removal, jep: 541, note: "macOS/x64" }
migration:
  impact: adjust
  at: [15, 24, 25]
  scope: runtime
  priority: low
  action: "Move infrastructure to 64-bit (x64/AArch64)."
---

## Why

Each port costs maintenance for every new feature (Loom, Leyden…). Rarely used platforms are dropped to focus effort.
