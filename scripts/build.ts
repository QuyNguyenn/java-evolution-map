/**
 * `npm run build` – content/ + src/ → dist/index.html (one self-contained file)
 * plus dist/coverage.md. Markdown and code highlighting are done here, at build
 * time, so the page needs no network and no runtime Markdown parser.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';
import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import javaLang from 'highlight.js/lib/languages/java';
import xml from 'highlight.js/lib/languages/xml';
import { Marked } from 'marked';
import type { Dataset, Feature } from '../src/model/types';
import { loadContent, ROOT } from './lib/content';
import { coverage, formatCoverage } from './lib/coverage';

hljs.registerLanguage('java', javaLang);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('bash', bash);

const marked = new Marked({
  renderer: {
    code({ text, lang }) {
      // `text` (or an unknown language) is shown as-is: error output and logs must not be coloured as Java.
      if (!lang || !hljs.getLanguage(lang))
        return `<pre><code class="language-text">${escapeHtml(text)}</code></pre>\n`;
      const html = hljs.highlight(text, { language: lang }).value;
      return `<pre><code class="hljs language-${lang}">${html}</code></pre>\n`;
    },
  },
});

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = (s: string | undefined) => (s ? (marked.parse(s) as string) : '');
const plain = (s: string) => s.replace(/[`*_#>]/g, ' ').replace(/\s+/g, ' ');

export async function buildSite(outDir = join(ROOT, 'dist')): Promise<{ file: string; bytes: number }> {
  const { content, problems } = loadContent();
  if (problems.length) {
    for (const p of problems) console.error(`  ${p.file}: ${p.message}`);
    throw new Error(`${problems.length} problem(s) in content/ – run npm run validate`);
  }

  const order = new Map(content.tracks.map((t, i) => [t.id, i]));
  const features: Feature[] = content.features
    .map(({ meta, sections }) => ({
      ...meta,
      html: {
        title: marked.parseInline(meta.title) as string,
        summary: marked.parseInline(meta.summary) as string,
        action: marked.parseInline(meta.migration.action ?? '') as string,
        note: marked.parseInline(meta.migration.note ?? '') as string,
        why: md(sections['Why']),
        code: md(sections['Before / after']),
        notes: md(sections['Notes']),
      },
      text: plain(
        [
          meta.id,
          meta.title,
          meta.short,
          meta.summary,
          ...meta.stages.map((s) => (s.jep ? `jep ${s.jep}` : '')),
          sections['Why'],
          sections['Before / after'],
          sections['Notes'],
          meta.migration.action ?? '',
        ].join(' '),
      ).toLowerCase(),
    }))
    .sort((a, b) => order.get(a.track)! - order.get(b.track)! || a.stages[0].version - b.stages[0].version);

  const dataset: Dataset = {
    versions: content.versions,
    groups: content.groups,
    tracks: content.tracks,
    features,
    builtAt: new Date().toISOString(),
  };

  const bundle = await build({
    entryPoints: [join(ROOT, 'src/main.tsx')],
    bundle: true,
    minify: true,
    write: false,
    outdir: 'out',
    format: 'iife',
    target: 'es2020',
    jsx: 'automatic',
    jsxImportSource: 'preact',
    loader: { '.css': 'css' },
    logLevel: 'silent',
  });
  const js = bundle.outputFiles.find((f) => f.path.endsWith('.js'))!.text;
  const css = bundle.outputFiles.find((f) => f.path.endsWith('.css'))?.text ?? '';
  const json = JSON.stringify(dataset).replace(/</g, '\\u003c');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Java 8 → 25: evolution map</title>
<meta name="claude:search" content="Interactive map of how Java changed from Java 8 to Java 25, with direction for 26–28. A metro map by OpenJDK project (Amber, Loom, Panama, Valhalla, Leyden, Jigsaw) and by release, with details for each feature, before/after code and markers for what a migration must change. Works like a JEP roadmap or release timeline with search and filters.">
<style>${css}</style>
</head>
<body>
<div id="app"></div>
<script id="data" type="application/json">${json}</script>
<script>${js.replace(/<\/script/gi, '<\\/script')}</script>
</body>
</html>
`;
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, 'index.html');
  writeFileSync(file, html);
  writeFileSync(join(outDir, 'coverage.md'), formatCoverage(coverage(content)));
  return { file, bytes: Buffer.byteLength(html) };
}

if (process.argv[1]?.endsWith('build.ts')) {
  buildSite()
    .then(({ file, bytes }) => console.log(`✓ ${file} (${(bytes / 1024).toFixed(0)} KB)`))
    .catch((e: Error) => {
      console.error(`✗ ${e.message}`);
      process.exit(1);
    });
}
