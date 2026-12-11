---
name: release
description: Build java-evolution-map and publish it – GitHub Pages via merge to master, and optionally the Claude artifact. Use when asked to publish, deploy, release or update the live page.
license: MIT
---

# Release

## GitHub Pages (normal path)

1. `npm run check` on the branch; open the PR; owner merges.
2. The `Deploy to GitHub Pages` workflow deploys `dist/` (page, Excel, coverage). If it fails because Pages is not enabled, tell the owner: Settings → Pages → Source: GitHub Actions.

## Claude artifact (optional, when the owner uses it)

1. `npm run build:site`.
2. Publish `dist/index.html` as `index.html` to the existing artifact (find it with the artifact list tool by title "Java 8 → 25: bản đồ tiến hóa"; republish with its slug and current version) – do not create a second artifact.
3. Tell the owner what changed in one sentence.

## Excel

`npm run build:excel` produces `dist/java-evolution-checklist.xlsx`; send it to the owner if they ask. Never edit it by hand – it is regenerated from content.
