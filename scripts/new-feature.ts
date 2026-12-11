/**
 * `npm run new-feature -- --track loom --id my-feature [--title "..."] [--version 26]`
 * Creates content/features/<track>/<id>.md from the template, after checking
 * that the track exists and the id is free. Fill in every TODO, then run `npm run validate`.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { loadContent, ROOT } from './lib/content';

const { values } = parseArgs({
  options: {
    track: { type: 'string' },
    id: { type: 'string' },
    title: { type: 'string' },
    version: { type: 'string' },
  },
});
const fail = (m: string): never => {
  console.error(`✗ ${m}`);
  process.exit(1);
};

const { content } = loadContent();
const track = values.track ?? fail('thiếu --track');
const id = values.id ?? fail('thiếu --id');
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) fail('id phải là kebab-case');
if (!content.tracks.some((t) => t.id === track))
  fail(`track không tồn tại: ${track}. Có: ${content.tracks.map((t) => t.id).join(', ')}`);
if (content.features.some((f) => f.meta.id === id)) fail(`id đã tồn tại: ${id}`);
const version = Number(
  values.version ?? Math.max(...content.versions.filter((v) => v.status === 'released').map((v) => v.id)),
);

const file = join(ROOT, 'content', 'features', track, `${id}.md`);
if (existsSync(file)) fail(`file đã tồn tại: ${file}`);
mkdirSync(join(ROOT, 'content', 'features', track), { recursive: true });
writeFileSync(
  file,
  `---
id: ${id}
title: "${values.title ?? 'TODO tiêu đề'}"
short: "TODO"
track: ${track}
summary: "TODO một câu mô tả thay đổi."
stages:
  - { version: ${version}, status: preview, jep: 0 }
migration:
  impact: aware
  priority: low
---

## Vì sao

TODO: vấn đề mà Java gặp phải trước thay đổi này, và vì sao giải pháp được chọn. Ghi nguồn (JEP/release notes).

## Trước / sau

**Trước**

\`\`\`java
// TODO
\`\`\`

**Sau (Java ${version})**

\`\`\`java
// TODO
\`\`\`
`,
);
console.log(`✓ đã tạo ${file}\n  Sửa mọi TODO (jep: 0 là placeholder), rồi chạy: npm run validate`);
