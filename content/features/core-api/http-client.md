---
id: http-client
title: "HTTP Client chuẩn"
short: "HTTP Client"
track: core-api
summary: "java.net.http: HTTP/2, async, WebSocket (11); AutoCloseable (21); HTTP/3 (26)."
stages:
  - { version: 9, status: incubator, jep: 110 }
  - { version: 11, status: final, jep: 321 }
  - { version: 21, status: final, note: "AutoCloseable" }
  - { version: 26, status: final, note: "HTTP/3" }
migration:
  impact: aware
  priority: low
---

## Vì sao

`HttpURLConnection` từ thời Java 1.1 khó dùng, không hỗ trợ HTTP/2; ai cũng phải dùng Apache HttpClient hoặc OkHttp.

## Trước / sau

**Java 8**

```java
HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
c.setRequestMethod("GET");
try (InputStream in = c.getInputStream()) { ... }
```

**Java 11+**

```java
HttpClient client = HttpClient.newHttpClient();
HttpResponse<String> res = client.send(
        HttpRequest.newBuilder(URI.create(url)).GET().build(),
        HttpResponse.BodyHandlers.ofString());
```
