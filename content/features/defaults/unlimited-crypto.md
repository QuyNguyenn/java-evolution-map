---
id: unlimited-crypto
title: "Unlimited crypto policy mặc định"
short: "Unlimited crypto"
track: defaults
summary: "Không cần cài JCE Unlimited Strength Policy."
stages:
  - { version: 9, status: default-change }
migration:
  impact: aware
  priority: low
backports:
  - { release: "8u161", date: 2018-01-16 }
---

## Vì sao

Hạn chế xuất khẩu mật mã của Mỹ đã được nới từ lâu; bước cài đặt thủ công chỉ còn gây phiền phức.

## Lưu ý

Gỡ bước cài JCE policy khỏi Dockerfile/script.
