import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadContent, ROOT, semanticChecks, type Content } from '../scripts/lib/content';
import { MIGRATION_SCOPES, PRIORITIES, STAGE_STATUSES } from '../src/model/types';

describe('content/', () => {
  it('has no schema or semantic problems', () => {
    const { problems } = loadContent();
    expect(problems).toEqual([]);
  });

  it('every adjust feature names the versions where action is needed', () => {
    const { content } = loadContent();
    for (const f of content.features.filter((x) => x.meta.migration.impact === 'adjust'))
      expect(f.meta.migration.at?.length, f.meta.id).toBeGreaterThan(0);
  });
});

describe('schema and TypeScript enums stay in sync', () => {
  const schema = JSON.parse(readFileSync(join(ROOT, 'schema/feature.schema.json'), 'utf8'));
  it('stage statuses', () => {
    expect(schema.properties.stages.items.properties.status.enum).toEqual([...STAGE_STATUSES]);
  });
  it('migration scope and priority', () => {
    expect(schema.properties.migration.properties.scope.enum).toEqual([...MIGRATION_SCOPES]);
    expect(schema.properties.migration.properties.priority.enum).toEqual([...PRIORITIES]);
  });
});

describe('semantic checks', () => {
  const base = (): Content => ({
    versions: [
      { id: 8, ga: '2014-03-18', lts: true, classFile: 52, status: 'released', highlights: 'x x x x x' },
      { id: 9, ga: '2017-09-21', lts: false, classFile: 53, status: 'released', highlights: 'x x x x x' },
    ],
    groups: [{ id: 'g', title: 'G', description: '' }],
    tracks: [{ id: 't', group: 'g', title: 'T', why: '' }],
    features: [
      {
        file: 'content/features/t/a.md',
        sections: { 'Vì sao': 'because' },
        meta: {
          id: 'a',
          title: 'A',
          short: 'A',
          track: 't',
          summary: 'summary text',
          stages: [{ version: 9, status: 'final' }],
          migration: { impact: 'aware', priority: 'low' },
        },
      },
    ],
  });

  it('accepts a valid dataset', () => {
    expect(semanticChecks(base())).toEqual([]);
  });
  it('rejects unknown versions, tracks and related ids', () => {
    const c = base();
    c.features[0].meta.stages = [{ version: 30, status: 'final' }];
    c.features[0].meta.track = 'nope';
    c.features[0].meta.related = ['missing'];
    const msgs = semanticChecks(c).map((p) => p.message);
    expect(msgs.some((m) => m.includes('30'))).toBe(true);
    expect(msgs.some((m) => m.includes('track không tồn tại'))).toBe(true);
    expect(msgs.some((m) => m.includes('missing'))).toBe(true);
  });
  it('rejects unsorted stages, missing "Vì sao" and migration.at outside stages', () => {
    const c = base();
    c.features[0].meta.stages = [
      { version: 9, status: 'final' },
      { version: 8, status: 'preview' },
    ];
    c.features[0].sections = {};
    c.features[0].meta.migration = {
      impact: 'adjust',
      at: [11],
      scope: 'source',
      priority: 'low',
      action: 'do something',
    };
    const msgs = semanticChecks(c).map((p) => p.message);
    expect(msgs.some((m) => m.includes('tăng dần'))).toBe(true);
    expect(msgs.some((m) => m.includes('Vì sao'))).toBe(true);
    expect(msgs.some((m) => m.includes('migration.at'))).toBe(true);
  });
});
