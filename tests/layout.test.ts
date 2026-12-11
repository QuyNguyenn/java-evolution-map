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

describe('time axis', () => {
  const data = dataset();
  const layout = computeLayout(data, new Set());
  const x = (v: number) => layout.columns.find((c) => c.version === v)!.x;

  it('shortens the 3.5-year gap between Java 8 and 9 and labels it', () => {
    expect(x(9) - x(8)).toBe(L.breakW);
    expect(layout.breaks).toEqual([expect.objectContaining({ from: 8, to: 9, label: '≈ 3.5 years' })]);
  });

  it('keeps six-month releases proportional to time', () => {
    expect(x(10) - x(9)).toBeGreaterThanOrEqual(6 * L.pxPerMonth - 2);
    expect(x(10) - x(9)).toBeLessThanOrEqual(6 * L.pxPerMonth + 2);
  });

  it('places a Java 8 update inside the shortened gap in date order', () => {
    const bp = layout.backports.find((b) => b.release === '8u121')!;
    expect(bp.x).toBeGreaterThan(x(8));
    expect(bp.x).toBeLessThan(x(9));
    const xs = [...layout.backports].sort((a, b) => a.date.localeCompare(b.date)).map((b) => b.x);
    expect([...xs].sort((a, b) => a - b)).toEqual(xs);
  });
});
