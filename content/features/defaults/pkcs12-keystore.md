---
id: pkcs12-keystore
title: "Keystore mặc định là PKCS12"
short: "PKCS12"
track: defaults
summary: "keytool tạo PKCS12 thay vì JKS; JKS cũ vẫn đọc được."
stages:
  - { version: 9, status: default-change, jep: 229 }
migration:
  impact: aware
  priority: low
---

## Vì sao

PKCS12 là chuẩn công nghiệp, dùng được với OpenSSL và các công cụ khác; JKS là định dạng riêng của Java.
