---
id: framework-baseline
title: "Framework nâng baseline Java"
short: "Framework 17+"
track: tooling
summary: "Spring Framework 6 / Spring Boot 3 yêu cầu Java 17+ và Jakarta EE 9+ (`javax.*` → `jakarta.*`)."
stages:
  - { version: 17, status: ecosystem }
migration:
  impact: adjust
  at: [17]
  scope: build
  priority: high
  action: "Lập kế hoạch nâng framework song song với Java; dùng OpenRewrite để tự động migrate `javax` → `jakarta`."
related: [java-ee-corba-removal]
---

## Vì sao

Không phải thay đổi của Java, nhưng thường là phần tốn công nhất khi migrate: hệ sinh thái dùng mốc LTS để bỏ hỗ trợ
phiên bản cũ.
