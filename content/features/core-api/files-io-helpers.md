---
id: files-io-helpers
title: "Files & I/O helpers"
short: "Files.readString"
track: core-api
summary: "InputStream.transferTo/readAllBytes (9), Files.readString/writeString (11), Files.mismatch (12)."
stages:
  - { version: 9, status: final, note: "transferTo, readAllBytes" }
  - { version: 11, status: final, note: "Files.readString/writeString" }
  - { version: 12, status: final, note: "Files.mismatch" }
migration:
  impact: aware
  priority: low
---

## Why

Reading a text file or copying a stream is everyday work but needed a loop or Commons IO.

## Before / after

**Java 8**

```java
String content = new String(Files.readAllBytes(path), StandardCharsets.UTF_8);
byte[] buf = new byte[8192]; int n;
while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
```

**Java 11+**

```java
String content = Files.readString(path);   // UTF-8
in.transferTo(out);
```
