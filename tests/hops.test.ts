import { describe, expect, it } from 'vitest';
import { loadContent } from '../scripts/lib/content';
import { hopsOf, PRIORITY_ORDER } from '../src/model/hops';
import type { Feature } from '../src/model/types';

const { content } = loadContent();
const features = content.features.map((f) => ({ ...f.meta }) as unknown as Feature);
const hops = hopsOf(content.versions, features);
const hop = (to: number) => hops.find((h) => h.to === to)!;
const ids = (to: number) => hop(to).adjust.map((e) => e.feature.id);

describe('hopsOf', () => {
  it('builds one group per LTS upgrade, in order', () => {
    expect(hops.map((h) => h.label)).toEqual(['Java 8 → 11', 'Java 11 → 17', 'Java 17 → 21', 'Java 21 → 25']);
  });

  it('lists an adjustment in every hop where it is due, with that hop’s releases', () => {
    expect(hop(11).adjust.find((e) => e.feature.id === 'clock-precision')?.at).toEqual([9]);
    expect(hop(17).adjust.find((e) => e.feature.id === 'clock-precision')?.at).toEqual([15]);
  });

  it('leaves out changes whose adjustment is due in another hop', () => {
    const applet = features.find((f) => f.title === 'Applet API')!;
    expect(ids(11)).not.toContain(applet.id);
    expect(ids(17)).toContain(applet.id);
  });

  it('lists only adjustments, high priority first', () => {
    for (const h of hops) {
      expect(h.adjust.every((e) => e.feature.migration.impact === 'adjust')).toBe(true);
      const order = h.adjust.map((e) => PRIORITY_ORDER[e.feature.migration.priority]);
      expect([...order].sort((a, b) => a - b)).toEqual(order);
    }
  });

  it('adds a group after the last LTS only when an adjustment falls there', () => {
    const later = { ...features[0], migration: { impact: 'adjust', priority: 'low', at: [27] } } as unknown as Feature;
    const withLater = hopsOf(content.versions, [...features, later]);
    expect(withLater[withLater.length - 1]).toMatchObject({ to: null, label: 'After Java 25' });
  });
});
