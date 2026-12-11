---
id: tls-13
title: "TLS 1.3"
short: "TLS 1.3"
track: security
summary: "Handshake nhanh hơn, loại bỏ thuật toán yếu."
stages:
  - { version: 11, status: final, jep: 332 }
migration:
  impact: aware
  priority: low
backports:
  - { release: "8u261", date: 2020-07-14 }
related: [tls-legacy-disabled, post-quantum]
---

## Vì sao

TLS 1.3 (RFC 8446) là chuẩn mới – nhanh và an toàn hơn đáng kể.

## Lưu ý

Kiểm tra tương thích với proxy/load balancer cũ.
