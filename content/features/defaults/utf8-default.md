---
id: utf8-default
title: "UTF-8 là charset mặc định"
short: "UTF-8 mặc định"
track: defaults
summary: "API dùng charset mặc định (FileReader, String.getBytes()...) đổi sang UTF-8 thay vì charset của OS."
stages:
  - { version: 18, status: default-change, jep: 400 }
migration:
  impact: adjust
  at: [18]
  scope: source
  priority: high
  action: "Luôn truyền Charset tường minh. Kiểm tra nhanh hành vi cũ với `-Dfile.encoding=COMPAT`."
related: [cldr-locale-data]
---

## Vì sao

Cùng một chương trình cho kết quả khác nhau trên Windows (windows-1252) và Linux (UTF-8) – nguồn lỗi kinh điển.
Chuẩn hóa về UTF-8 loại bỏ khác biệt đó, đổi lại code đọc file legacy không chỉ định charset sẽ đổi hành vi.

## Trước / sau

**Có thể vỡ khi migrate**

```java
new FileReader("legacy-cp1252.txt");          // Java 8 trên Windows: cp1252; Java 18+: UTF-8
"Xin chào".getBytes();                        // phụ thuộc charset mặc định
```

**An toàn**

```java
Files.newBufferedReader(path, Charset.forName("windows-1258"));
"Xin chào".getBytes(StandardCharsets.UTF_8);
```
