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
const track = values.track ?? fail('missing --track');
const id = values.id ?? fail('missing --id');
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) fail('id must be kebab-case');
if (!content.tracks.some((t) => t.id === track))
  fail(`unknown track: ${track}. Available: ${content.tracks.map((t) => t.id).join(', ')}`);
if (content.features.some((f) => f.meta.id === id)) fail(`id already exists: ${id}`);
const version = Number(
  values.version ?? Math.max(...content.versions.filter((v) => v.status === 'released').map((v) => v.id)),
);

const file = join(ROOT, 'content', 'features', track, `${id}.md`);
if (existsSync(file)) fail(`file already exists: ${file}`);
mkdirSync(join(ROOT, 'content', 'features', track), { recursive: true });
writeFileSync(
  file,
  `---
id: ${id}
title: "${values.title ?? 'TODO title'}"
short: "TODO"
track: ${track}
summary: "TODO one sentence describing the change."
stages:
  - { version: ${version}, status: preview, jep: 0 }
migration:
  impact: aware
  priority: low
---

## Why

TODO: the problem Java had before this change, and why this solution was chosen. Cite sources (JEP/release notes).

## Before / after

**Before**

\`\`\`java
// TODO
\`\`\`

**After (Java ${version})**

\`\`\`java
// TODO
\`\`\`
`,
);
console.log(`✓ created ${file}\n  Fill in every TODO (jep: 0 is a placeholder), then run: npm run validate`);
