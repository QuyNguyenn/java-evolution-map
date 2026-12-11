---
id: dynamic-agent-loading
title: "Cảnh báo khi load agent động"
short: "Dynamic agents"
track: integrity
summary: "Attach agent vào JVM đang chạy in cảnh báo; tương lai sẽ bị cấm mặc định."
stages:
  - { version: 21, status: behavior-change, jep: 451 }
migration:
  impact: adjust
  at: [21]
  scope: test
  priority: medium
  action: "Mockito 5 (inline mock maker), ByteBuddy agent: thêm `-javaagent` vào argLine của Surefire/Gradle test, hoặc `-XX:+EnableDynamicAgentLoading`."
---

## Vì sao

Agent có thể sửa bytecode bất kỳ – quyền lực lớn nhất trên JVM. Agent nạp lúc khởi động (`-javaagent`) là do người
vận hành chủ động chọn; agent nạp động thì một thư viện có thể tự làm mà không ai biết.
