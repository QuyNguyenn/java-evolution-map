import type { Feature, Priority, Version } from './types';

/** One adjustment inside a hop: the feature and the releases of that hop where it must be made. */
export interface HopEntry {
  feature: Feature;
  at: number[];
}

/** An LTS upgrade (or the releases after the last LTS) and the adjustments it brings. */
export interface Hop {
  from: number;
  /** The LTS reached, or null for the group after the last LTS. */
  to: number | null;
  /** Accordion key of the hop. */
  key: string;
  label: string;
  adjust: HopEntry[];
}

export const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

/** Plain text of a title written with Markdown code marks. */
export const plainTitle = (f: Pick<Feature, 'title'>) => f.title.replace(/`/g, '');

/** Order: high priority first, then by title. */
export function byPriority(a: Feature, b: Feature): number {
  return (
    PRIORITY_ORDER[a.migration.priority] - PRIORITY_ORDER[b.migration.priority] ||
    plainTitle(a).localeCompare(plainTitle(b))
  );
}

/**
 * Group adjustments by the LTS upgrade where they bite: 8 → 11, 11 → 17, …, then one group for
 * releases after the last LTS when any adjustment falls there. A feature appears in every hop that
 * contains one of its `migration.at` releases.
 */
export function hopsOf(versions: readonly Version[], features: readonly Feature[]): Hop[] {
  const lts = versions
    .filter((v) => v.lts)
    .map((v) => v.id)
    .sort((a, b) => a - b);
  const last = lts[lts.length - 1];
  const ranges: { from: number; to: number | null }[] = lts.slice(1).map((to, i) => ({ from: lts[i], to }));
  if (features.some((f) => f.migration.impact === 'adjust' && (f.migration.at ?? []).some((v) => v > last))) {
    ranges.push({ from: last, to: null });
  }
  return ranges.map(({ from, to }) => {
    const inHop = (v: number) => v > from && (to === null || v <= to);
    const adjust = features
      .filter((f) => f.migration.impact === 'adjust' && (f.migration.at ?? []).some(inHop))
      .sort(byPriority)
      .map((feature) => ({ feature, at: (feature.migration.at ?? []).filter(inHop) }));
    return {
      from,
      to,
      key: `h:${to ?? 'later'}`,
      label: to === null ? `After Java ${from}` : `Java ${from} → ${to}`,
      adjust,
    };
  });
}
