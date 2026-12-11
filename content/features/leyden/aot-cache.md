---
id: aot-cache
title: "AOT cache (Project Leyden)"
short: "AOT cache"
track: leyden
summary: "Lưu class đã load/link và profile method từ một lần chạy huấn luyện để khởi động & warm-up nhanh hơn."
stages:
  - { version: 24, status: final, jep: 483, note: "AOT class loading & linking" }
  - { version: 25, status: final, jep: 514, note: "tạo cache 1 bước" }
  - { version: 25, status: final, jep: 515, note: "AOT method profiling" }
  - { version: 26, status: final, jep: 516, note: "AOT object caching với mọi GC" }
migration:
  impact: aware
  priority: low
related: [class-data-sharing]
---

## Vì sao

Trên cloud/serverless/container, thời gian khởi động và warm-up là tiền thật. GraalVM native image giải quyết bằng
cách đánh đổi tính động của Java. Leyden chọn con đường từng bước: dịch chuyển dần công việc từ lúc chạy sang trước
khi chạy mà vẫn giữ đầy đủ ngữ nghĩa Java.

## Trước / sau

**Bước 1 – chạy huấn luyện**

```bash
java -XX:AOTCacheOutput=app.aot -jar app.jar   # Java 25
```

**Bước 2 – chạy thật**

```bash
java -XX:AOTCache=app.aot -jar app.jar
```

## Lưu ý

Spring Boot hưởng lợi rõ rệt về startup time.
