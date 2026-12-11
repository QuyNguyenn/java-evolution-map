---
id: preview-mechanism
title: "Cơ chế preview & incubator"
short: "Preview/Incub."
track: platform
summary: "Incubator module (JEP 11) và preview language feature (JEP 12) cho phép thử nghiệm trước khi cố định."
stages:
  - { version: 9, status: final, jep: 11, note: "incubator modules" }
  - { version: 12, status: final, jep: 12, note: "preview features" }
migration:
  impact: adjust
  at: [12]
  scope: build
  priority: medium
  action: "Code dùng `--enable-preview` chỉ chạy trên đúng major version đã biên dịch; khi nâng cấp phải biên dịch lại và cập nhật API preview đã đổi."
related: [string-templates, structured-concurrency]
---

## Vì sao

Một khi đã vào Java SE, API gần như không thể đổi. Preview cho cộng đồng dùng thử và góp ý trong khi vẫn được phép thay
đổi hoặc rút lại (như String Templates).
