---
id: utf8-default
title: "UTF-8 is the default charset"
short: "UTF-8 default"
track: defaults
summary: "APIs using the default charset (FileReader, String.getBytes()...) switch to UTF-8 instead of the OS charset."
stages:
  - { version: 18, status: default-change, jep: 400 }
migration:
  impact: adjust
  at: [18]
  scope: source
  priority: high
  action: "Always pass an explicit Charset. Check the old behaviour quickly with `-Dfile.encoding=COMPAT`."
  restore:
    - { at: 18, where: "java", how: "-Dfile.encoding=COMPAT", note: "JEP 400: the pre-18 behaviour stays recoverable" }
related: [cldr-locale-data]
---

## Why

The same program produced different results on Windows (windows-1252) and Linux (UTF-8) – a classic source of bugs.
Standardising on UTF-8 removes the difference; in exchange, code reading legacy files without an explicit charset
changes behaviour.

## Before / after

**May break on migration**

```java
new FileReader("legacy-cp1252.txt");          // Java 8 on Windows: cp1252; Java 18+: UTF-8
"Grüße".getBytes();                           // depends on the default charset
```

**Safe**

```java
Files.newBufferedReader(path, Charset.forName("windows-1252"));
"Grüße".getBytes(StandardCharsets.UTF_8);
```
