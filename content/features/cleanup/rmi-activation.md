---
id: rmi-activation
title: "RMI Activation removed"
short: "RMI Activation"
track: cleanup
summary: "`java.rmi.activation` removed (plain RMI remains)."
stages:
  - { version: 15, status: deprecated-for-removal, jep: 385 }
  - { version: 17, status: removed, jep: 407 }
migration:
  impact: adjust
  at: [17]
  scope: source
  priority: low
  action: "Move to another life-cycle management mechanism."
---

## Why

A mechanism from Java 1.2, almost unused, with a high maintenance cost.
