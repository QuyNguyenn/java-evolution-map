import { describe, expect, it } from 'vitest';
import { loadContent } from '../scripts/lib/content';
import { computeLayout, L } from '../src/model/layout';
import type { Dataset } from '../src/model/types';

function dataset(): Dataset {
  const { content } = loadContent();
  return {
    versions: content.versions,
    groups: content.groups,
    tracks: content.tracks,
    features: content.features.map((f) => ({
      ...f.meta,
      html: { title: '', summary: '', action: '', note: '', why: '', code: '', notes: '' },
      text: '',
    })),
    builtAt: '',
  };
}

describe('computeLayout', () => {
  const data = dataset();
  const layout = computeLayout(data, new Set());

  it('places every stage version of every feature', () => {
    const expected = data.features.reduce((n, f) => n + new Set(f.stages.map((s) => s.version)).size, 0);
    expect(layout.stations.length).toBe(expected);
  });

  it('keeps each feature on a single lane (same y for all its stations)', () => {
    const ys = new Map<string, Set<number>>();
    for (const s of layout.stations) ys.set(s.featureId, (ys.get(s.featureId) ?? new Set()).add(s.y));
    for (const [id, set] of ys) expect(set.size, id).toBe(1);
  });

  it('never overlaps two pills', () => {
    const byY = new Map<number, number[]>();
    for (const s of layout.stations) byY.set(s.y, [...(byY.get(s.y) ?? []), s.x]);
    for (const xs of byY.values()) {
      xs.sort((a, b) => a - b);
      for (let i = 1; i < xs.length; i++) expect(xs[i] - xs[i - 1]).toBeGreaterThanOrEqual(L.pillW);
    }
  });

  it('orders columns by release date', () => {
    const xs = layout.columns.map((c) => c.x);
    expect([...xs].sort((a, b) => a - b)).toEqual(xs);
  });

  it('collapsing a track shrinks the map', () => {
    const collapsed = computeLayout(data, new Set(data.tracks.map((t) => t.id)));
    expect(collapsed.height).toBeLessThan(layout.height);
  });
});
