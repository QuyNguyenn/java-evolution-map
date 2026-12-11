/**
 * Loads and validates everything under content/.
 * Two layers of checks:
 *  1. JSON Schema (shape of each file) – schema/*.schema.json
 *  2. Semantic rules (references between files, ordering, required sections)
 * Any problem is collected; callers decide whether to fail.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import matter from 'gray-matter';
import YAML from 'yaml';
import type { FeatureMeta, Group, Track, Version } from '../../src/model/types';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const CONTENT = join(ROOT, 'content');

export const REQUIRED_SECTIONS = ['Vì sao'] as const;
export const KNOWN_SECTIONS = ['Vì sao', 'Trước / sau', 'Lưu ý'] as const;

export interface RawFeature {
  meta: FeatureMeta;
  /** Markdown body split by `## ` heading. */
  sections: Record<string, string>;
  file: string;
}

export interface Content {
  versions: Version[];
  groups: Group[];
  tracks: Track[];
  features: RawFeature[];
}

export interface Problem {
  file: string;
  message: string;
}

function readYaml(path: string): unknown {
  return YAML.parse(readFileSync(path, 'utf8'));
}

function loadSchema(name: string): object {
  return JSON.parse(readFileSync(join(ROOT, 'schema', name), 'utf8')) as object;
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : [];
  });
}

export function splitSections(body: string): Record<string, string> {
  const sections: Record<string, string> = {};
  let current: string | null = null;
  for (const line of body.split('\n')) {
    const h = /^## (.+?)\s*$/.exec(line);
    if (h) {
      current = h[1];
      sections[current] = '';
    } else if (current !== null) {
      sections[current] += line + '\n';
    }
  }
  for (const k of Object.keys(sections)) sections[k] = sections[k].trim();
  return sections;
}

export function loadContent(): { content: Content; problems: Problem[] } {
  const ajv = new Ajv({ allErrors: true, strict: false });
  addFormats(ajv);
  const problems: Problem[] = [];
  const rel = (p: string) => relative(ROOT, p);

  const compiled = new Map<string, ReturnType<typeof ajv.compile>>();
  const check = (schemaName: string, data: unknown, file: string): boolean => {
    let validate = compiled.get(schemaName);
    if (!validate) {
      validate = ajv.compile(loadSchema(schemaName));
      compiled.set(schemaName, validate);
    }
    if (validate(data)) return true;
    for (const e of validate.errors ?? []) {
      problems.push({ file, message: `${e.instancePath || '/'} ${e.message ?? ''}`.trim() });
    }
    return false;
  };

  const versionsFile = join(CONTENT, 'versions.yml');
  const versions = readYaml(versionsFile) as Version[];
  check('versions.schema.json', versions, rel(versionsFile));

  const tracksFile = join(CONTENT, 'tracks.yml');
  const tracksDoc = readYaml(tracksFile) as { groups: Group[]; tracks: Track[] };
  check('tracks.schema.json', tracksDoc, rel(tracksFile));

  const features: RawFeature[] = [];
  for (const file of walk(join(CONTENT, 'features')).sort()) {
    const parsed = matter(readFileSync(file, 'utf8'), {
      engines: { yaml: (s: string) => YAML.parse(s) as object },
    });
    const meta = parsed.data as FeatureMeta;
    if (!check('feature.schema.json', meta, rel(file))) continue;
    features.push({ meta, sections: splitSections(parsed.content), file: rel(file) });
  }

  problems.push(...semanticChecks({ versions, ...tracksDoc, features }));
  return { content: { versions, groups: tracksDoc.groups, tracks: tracksDoc.tracks, features }, problems };
}

export function semanticChecks(c: Content): Problem[] {
  const out: Problem[] = [];
  const versionIds = new Set(c.versions.map((v) => v.id));
  const groupIds = new Set(c.groups.map((g) => g.id));
  const trackIds = new Set(c.tracks.map((t) => t.id));
  const featureIds = new Map<string, string>();

  const dup = <T>(items: T[], key: (t: T) => string | number, file: string, what: string) => {
    const seen = new Set<string | number>();
    for (const it of items) {
      const k = key(it);
      if (seen.has(k)) out.push({ file, message: `${what} trùng: ${k}` });
      seen.add(k);
    }
  };
  dup(c.versions, (v) => v.id, 'content/versions.yml', 'version id');
  dup(c.groups, (g) => g.id, 'content/tracks.yml', 'group id');
  dup(c.tracks, (t) => t.id, 'content/tracks.yml', 'track id');

  const sorted = [...c.versions].sort((a, b) => a.id - b.id);
  sorted.forEach((v, i) => {
    if (i > 0 && v.ga <= sorted[i - 1].ga)
      out.push({ file: 'content/versions.yml', message: `ngày GA của ${v.id} phải sau ${sorted[i - 1].id}` });
  });
  for (const t of c.tracks)
    if (!groupIds.has(t.group))
      out.push({ file: 'content/tracks.yml', message: `track ${t.id}: group không tồn tại: ${t.group}` });

  for (const f of c.features) {
    const { meta, file } = f;
    if (featureIds.has(meta.id)) out.push({ file, message: `feature id trùng với ${featureIds.get(meta.id)}` });
    featureIds.set(meta.id, file);
    if (basename(file, '.md') !== meta.id) out.push({ file, message: `tên file phải là ${meta.id}.md` });
    if (basename(dirname(file)) !== meta.track)
      out.push({ file, message: `file phải nằm trong thư mục features/${meta.track}/` });
    if (!trackIds.has(meta.track)) out.push({ file, message: `track không tồn tại: ${meta.track}` });

    let prev = 0;
    for (const s of meta.stages) {
      if (!versionIds.has(s.version))
        out.push({ file, message: `stage version ${s.version} không có trong versions.yml` });
      if (s.version < prev) out.push({ file, message: 'stages phải sắp xếp tăng dần theo version' });
      prev = s.version;
    }
    for (const v of meta.migration.at ?? [])
      if (!meta.stages.some((s) => s.version === v))
        out.push({ file, message: `migration.at chứa ${v} nhưng không có stage nào ở version đó` });
    for (const name of REQUIRED_SECTIONS)
      if (!f.sections[name]) out.push({ file, message: `thiếu mục bắt buộc "## ${name}"` });
    for (const name of Object.keys(f.sections))
      if (!(KNOWN_SECTIONS as readonly string[]).includes(name))
        out.push({ file, message: `mục không hợp lệ "## ${name}" (chỉ dùng: ${KNOWN_SECTIONS.join(', ')})` });
  }

  for (const f of c.features)
    for (const r of f.meta.related ?? []) {
      if (r === f.meta.id) out.push({ file: f.file, message: 'related không được trỏ tới chính nó' });
      else if (!featureIds.has(r)) out.push({ file: f.file, message: `related trỏ tới feature không tồn tại: ${r}` });
    }
  return out;
}
