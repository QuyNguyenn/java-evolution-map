import type { Feature, Stage, StageStatus } from './types';

/**
 * The map shows at most four stage categories (one colour each), so that
 * a reader can hold the legend in mind. Every status maps to one category.
 */
export const CATEGORIES = ['early', 'preview', 'effective', 'removal'] as const;
export type Category = (typeof CATEGORIES)[number];

const CATEGORY_OF: Record<StageStatus, Category> = {
  incubator: 'early',
  experimental: 'early',
  preview: 'preview',
  final: 'effective',
  'default-change': 'effective',
  'behavior-change': 'effective',
  ecosystem: 'effective',
  deprecated: 'removal',
  'deprecated-for-removal': 'removal',
  removed: 'removal',
  withdrawn: 'removal',
};

export const CATEGORY_LABEL: Record<Category, string> = {
  early: 'Incubator / experimental',
  preview: 'Preview',
  effective: 'Final / in effect',
  removal: 'Deprecated / removed',
};

export const STATUS_LABEL: Record<StageStatus, string> = {
  incubator: 'Incubator',
  experimental: 'Experimental',
  preview: 'Preview',
  final: 'Final',
  'default-change': 'Default change',
  'behavior-change': 'Behaviour change',
  ecosystem: 'Ecosystem',
  deprecated: 'Deprecated',
  'deprecated-for-removal': 'Deprecated for removal',
  removed: 'Removed',
  withdrawn: 'Withdrawn',
};

export function categoryOf(status: StageStatus): Category {
  return CATEGORY_OF[status];
}

/** Versions a feature appears in, ascending and without duplicates. */
export function versionsOf(feature: Pick<Feature, 'stages'>): number[] {
  return [...new Set(feature.stages.map((s) => s.version))].sort((a, b) => a - b);
}

/** The stage that represents a feature in a given version (the last one listed). */
export function stageAt(feature: Pick<Feature, 'stages'>, version: number): Stage | undefined {
  const at = feature.stages.filter((s) => s.version === version);
  return at[at.length - 1];
}

export function jepUrl(jep: number): string {
  return `https://openjdk.org/jeps/${jep}`;
}
