---
id: http-client
title: "Standard HTTP Client"
short: "HTTP Client"
track: core-api
summary: "java.net.http: HTTP/2, async, WebSocket (11); AutoCloseable (21); HTTP/3 (26)."
stages:
  - { version: 9, status: incubator, jep: 110 }
  - { version: 11, status: final, jep: 321 }
  - { version: 21, status: final, note: "AutoCloseable" }
  - { version: 26, status: final, jep: 517, note: "HTTP/3" }
migration:
  impact: aware
  priority: low
---

## Why

`HttpURLConnection` from Java 1.1 is awkward and has no HTTP/2; everyone used Apache HttpClient or OkHttp instead.

## Before / after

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
