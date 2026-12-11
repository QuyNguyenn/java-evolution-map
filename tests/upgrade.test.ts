import { describe, expect, it } from 'vitest';
import { loadContent } from '../scripts/lib/content';
import { checklistMarkdown, upgradePlan, type UpgradePlan } from '../src/model/upgrade';
import type { Feature } from '../src/model/types';

const { content } = loadContent();
const features = content.features.map((f) => ({ ...f.meta, summary: f.meta.summary }) as unknown as Feature);
const kindOf = (plan: UpgradePlan, id: string) =>
  plan.groups.find((g) => g.lines.some((l) => l.feature.id === id))?.kind;
const line = (plan: UpgradePlan, id: string) => plan.groups.flatMap((g) => g.lines).find((l) => l.feature.id === id);

describe('upgradePlan', () => {
  it('8 → 17, keep it running: removals, default changes, no new features', () => {
    const plan = upgradePlan(features, 8, 17, 'run');
    expect(kindOf(plan, 'java-ee-corba-removal')).toBe('removed');
    expect(kindOf(plan, 'cldr-locale-data')).toBe('default');
    expect(kindOf(plan, 'records')).toBeUndefined();
  });

  it('lists a default change without adjustment as a check', () => {
    const plan = upgradePlan(features, 8, 11, 'run');
    expect(line(plan, 'g1-default')).toMatchObject({ kind: 'default', check: true, adjust: false });
  });

  it('everything that changed includes new features', () => {
    expect(kindOf(upgradePlan(features, 8, 17, 'all'), 'records')).toBe('new');
  });

  it('orders groups by risk and lists nothing for an empty range', () => {
    const plan = upgradePlan(features, 8, 25, 'all');
    expect(plan.groups.map((g) => g.kind)).toEqual(['removed', 'default', 'behaviour', 'deprecated', 'new']);
    expect(upgradePlan(features, 17, 17, 'run').groups).toEqual([]);
  });

  it('marks ways back that no longer work in the target release', () => {
    const plan = upgradePlan(features, 8, 25, 'run');
    expect(plan.expired.map((w) => w.restore.how)).toContain('-Djava.locale.providers=COMPAT,CLDR');
    expect(line(plan, 'cldr-locale-data')!.restore[0]).toMatchObject({ expired: true, until: 22 });
  });

  it('collects ways back that still work, by where they are set', () => {
    const plan = upgradePlan(features, 17, 21, 'run');
    expect(plan.waysBack.java.map((w) => w.restore.how)).toContain('-Dfile.encoding=COMPAT');
    expect(upgradePlan(features, 21, 25, 'run').waysBack.javac.map((w) => w.restore.how)).toEqual(['-proc:full']);
  });

  it('exports a Markdown checklist', () => {
    const md = checklistMarkdown(upgradePlan(features, 8, 11, 'run'));
    expect(md.startsWith('# Upgrade Java 8 → 11 (keep it compiling and running)')).toBe(true);
    expect(md).toMatch(/- \[ \] Java 11 · Java EE & CORBA modules removed · build – /);
  });
  it('offers one way back per kind: the one that restores the From release', () => {
    const g1 = (from: number, to: number) =>
      line(upgradePlan(features, from, to, 'run'), 'g1-default')!.restore.map((r) => r.how);
    expect(g1(8, 27)).toEqual(['-XX:+UseParallelGC']);
    expect(g1(17, 27)).toEqual(['-XX:+UseSerialGC']);
  });
});
