---
id: rmi-activation
title: "Gỡ RMI Activation"
short: "RMI Activation"
track: cleanup
summary: "`java.rmi.activation` bị gỡ (RMI thông thường vẫn còn)."
stages:
  - { version: 15, status: deprecated-for-removal, jep: 385 }
  - { version: 17, status: removed, jep: 407 }
migration:
  impact: adjust
  at: [17]
  scope: source
  priority: low
  action: "Chuyển sang cơ chế quản lý vòng đời khác."
---

## Vì sao

Cơ chế từ thời Java 1.2, gần như không ai dùng, chi phí bảo trì cao.
