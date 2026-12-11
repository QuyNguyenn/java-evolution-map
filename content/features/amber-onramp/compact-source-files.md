---
id: compact-source-files
title: "Compact source files & instance main"
short: "Compact source"
track: amber-onramp
summary: "`void main() { IO.println(\"Hi\"); }` – không cần khai báo class; class `java.lang.IO`."
stages:
  - { version: 21, status: preview, jep: 445, note: "unnamed classes" }
  - { version: 22, status: preview, jep: 463 }
  - { version: 23, status: preview, jep: 477 }
  - { version: 24, status: preview, jep: 495 }
  - { version: 25, status: final, jep: 512 }
migration:
  impact: aware
  priority: low
---

## Vì sao

`public static void main(String[] args)` buộc người mới học 5 khái niệm trước dòng code đầu tiên. Mục tiêu là
"on-ramp": bắt đầu nhỏ rồi lớn dần thành chương trình đầy đủ mà không phải viết lại.

## Trước / sau

**Trước**

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}
```

**Java 25**

```java
void main() {
    IO.println("Hello");
}
```
