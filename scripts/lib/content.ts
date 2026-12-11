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

export const REQUIRED_SECTIONS = ['Why'] as const;
export const KNOWN_SECTIONS = ['Why', 'Before / after', 'Notes'] as const;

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
      if (seen.has(k)) out.push({ file, message: `duplicate ${what}: ${k}` });
      seen.add(k);
    }
  };
  dup(c.versions, (v) => v.id, 'content/versions.yml', 'version id');
  dup(c.groups, (g) => g.id, 'content/tracks.yml', 'group id');
  dup(c.tracks, (t) => t.id, 'content/tracks.yml', 'track id');

  const sorted = [...c.versions].sort((a, b) => a.id - b.id);
  sorted.forEach((v, i) => {
    if (i > 0 && v.ga <= sorted[i - 1].ga)
      out.push({ file: 'content/versions.yml', message: `GA date of ${v.id} must be after ${sorted[i - 1].id}` });
  });
  for (const t of c.tracks)
    if (!groupIds.has(t.group))
      out.push({ file: 'content/tracks.yml', message: `track ${t.id}: unknown group: ${t.group}` });

  for (const f of c.features) {
    const { meta, file } = f;
    if (featureIds.has(meta.id))
      out.push({ file, message: `duplicate feature id, also in ${featureIds.get(meta.id)}` });
    featureIds.set(meta.id, file);
    if (basename(file, '.md') !== meta.id) out.push({ file, message: `file name must be ${meta.id}.md` });
    if (basename(dirname(file)) !== meta.track) out.push({ file, message: `file must be in features/${meta.track}/` });
    if (!trackIds.has(meta.track)) out.push({ file, message: `unknown track: ${meta.track}` });

    let prev = 0;
    for (const s of meta.stages) {
      if (!versionIds.has(s.version)) out.push({ file, message: `stage version ${s.version} is not in versions.yml` });
      if (s.version < prev) out.push({ file, message: 'stages must be in ascending version order' });
      prev = s.version;
    }
    for (const v of meta.migration.at ?? [])
      if (!meta.stages.some((s) => s.version === v))
        out.push({ file, message: `migration.at contains ${v} but no stage has that version` });
    for (const r of meta.migration.restore ?? []) {
      if (!meta.stages.some((st) => st.version === r.at))
        out.push({ file, message: `migration.restore "${r.how}" has at ${r.at} but no stage has that version` });
      if (r.until !== undefined && r.until < r.at)
        out.push({ file, message: `migration.restore "${r.how}" has until ${r.until} earlier than at ${r.at}` });
    }
    for (const name of REQUIRED_SECTIONS)
      if (!f.sections[name]) out.push({ file, message: `missing required section "## ${name}"` });
    for (const name of Object.keys(f.sections))
      if (!(KNOWN_SECTIONS as readonly string[]).includes(name))
        out.push({ file, message: `unknown section "## ${name}" (allowed: ${KNOWN_SECTIONS.join(', ')})` });
  }

  for (const f of c.features)
    for (const r of f.meta.related ?? []) {
      if (r === f.meta.id) out.push({ file: f.file, message: 'related must not point to the feature itself' });
      else if (!featureIds.has(r)) out.push({ file: f.file, message: `related points to an unknown feature: ${r}` });
    }
  return out;
}
