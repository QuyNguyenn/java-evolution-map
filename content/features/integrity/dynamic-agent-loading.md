---
id: dynamic-agent-loading
title: "Warning on dynamically loaded agents"
short: "Dynamic agents"
track: integrity
summary: "Attaching an agent to a running JVM prints a warning; it will be disallowed by default in the future."
stages:
  - { version: 21, status: behavior-change, jep: 451 }
migration:
  impact: adjust
  at: [21]
  scope: test
  priority: medium
  action: "Mockito 5 (inline mock maker) and the ByteBuddy agent: add `-javaagent` to the Surefire/Gradle test argLine, or use `-XX:+EnableDynamicAgentLoading`."
---

## Why

An agent can rewrite any bytecode – the most powerful capability on the JVM. An agent loaded at startup
(`-javaagent`) is an explicit choice of the operator; a dynamically loaded agent can be attached by a library without
anyone knowing.
