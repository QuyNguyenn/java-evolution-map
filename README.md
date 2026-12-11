# java-evolution-map

Bản đồ tương tác các thay đổi của Java từ **Java 8 đến Java 25** (kèm hướng đi 26–28), tổ chức theo **dự án OpenJDK** (Amber, Loom, Panama, Valhalla, Leyden, Jigsaw), **nguyên tắc định hướng** và **cải tiến liên tục**. Mỗi thay đổi được đánh dấu *cần điều chỉnh khi migrate* hoặc *chỉ cần aware*.

- **Trang web:** GitHub Pages (sau khi bật, xem bên dưới) – một file HTML tự chứa, chạy offline.
- **Checklist Excel:** sinh tự động từ cùng nguồn nội dung (`dist/java-evolution-checklist.xlsx`).

## Dùng nhanh

```bash
npm ci
npm run build        # dist/index.html, dist/java-evolution-checklist.xlsx, dist/coverage.md
open dist/index.html
```

## Cấu trúc

```
content/   nội dung: versions.yml, tracks.yml, features/<track>/<id>.md
schema/    JSON Schema cho nội dung
src/       giao diện (Preact + TypeScript)
scripts/   validate, build, excel, new-feature
tests/     Vitest
openspec/  spec (nguồn sự thật về hành vi) và các change (lịch sử quyết định)
docs/      kiến trúc, quy ước, thuật ngữ, nguồn
.agents/   skill cho AI agent (chuẩn Agent Skills)
```

## Làm việc với AI agent

Repo được thiết kế để agent triển khai, chủ repo quản lý ở mức cao. Agent bắt đầu từ [`AGENTS.md`](AGENTS.md). Ví dụ yêu cầu điển hình trong một conversation mới:

> "Thêm Java 26 vào java-evolution-map."

Agent sẽ chạy skill `add-java-version`: tạo OpenSpec change (bạn duyệt proposal) → cập nhật nội dung → `npm run check` → mở PR (bạn merge).

## Bật GitHub Pages (một lần)

Settings → Pages → Build and deployment → Source: **GitHub Actions**. Mỗi lần merge vào `master`, workflow `Deploy to GitHub Pages` sẽ build và deploy.

## Giấy phép

MIT
