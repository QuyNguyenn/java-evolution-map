---
id: unix-domain-sockets
title: "Unix-domain socket channels"
short: "Unix socket"
track: core-api
summary: "SocketChannel/ServerSocketChannel hỗ trợ AF_UNIX."
stages:
  - { version: 16, status: final, jep: 380 }
migration:
  impact: aware
  priority: low
---

## Vì sao

IPC trên cùng host (Docker socket, sidecar) nhanh và an toàn hơn TCP loopback.
