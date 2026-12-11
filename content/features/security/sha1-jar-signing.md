---
id: sha1-jar-signing
title: "JAR ký bằng SHA-1 bị coi như không ký"
short: "SHA-1 JAR"
track: security
summary: "Chữ ký SHA-1 trên JAR bị vô hiệu."
stages:
  - { version: 18, status: default-change }
migration:
  impact: adjust
  at: [18]
  scope: build
  priority: low
  action: "Ký lại JAR bằng SHA-256 trở lên."
---

## Vì sao

SHA-1 đã bị phá về mặt thực tế (va chạm có chủ đích).
