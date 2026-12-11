---
id: unix-domain-sockets
title: "Unix-domain socket channels"
short: "Unix sockets"
track: core-api
summary: "SocketChannel/ServerSocketChannel support AF_UNIX."
stages:
  - { version: 16, status: final, jep: 380 }
migration:
  impact: aware
  priority: low
---

## Why

IPC on the same host (Docker socket, sidecars) is faster and safer than TCP loopback.
