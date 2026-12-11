---
id: launch-source-file
title: "Chạy trực tiếp file nguồn"
short: "java File.java"
track: amber-onramp
summary: "`java Hello.java` chạy không cần javac (11); chương trình nhiều file nguồn (22)."
stages:
  - { version: 11, status: final, jep: 330 }
  - { version: 22, status: final, jep: 458, note: "nhiều file nguồn" }
migration:
  impact: aware
  priority: low
---

## Vì sao

Để chạy một chương trình nhỏ, Java cần biên dịch rồi mới chạy. Bỏ bước đó giúp Java dùng được như ngôn ngữ script và
dễ học hơn.

## Lưu ý

Có thể viết script tiện ích (vd kiểm tra cấu hình khi migrate) bằng Java thay vì bash.
