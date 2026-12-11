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

/** What each status means, for the reading guide (kept in step with docs/domain/glossary.md). */
export const STATUS_HELP: Record<StageStatus, string> = {
  incubator: 'API in a jdk.incubator module; may change or disappear',
  experimental: 'VM feature behind -XX:+UnlockExperimentalVMOptions',
  preview: 'behind --enable-preview; may change between rounds or be withdrawn',
  final: 'permanent part of Java SE / JDK',
  'default-change': 'a default value or default component changed (GC, charset, locale data…)',
  'behavior-change': 'existing code behaves differently without an API change',
  ecosystem: 'not a JDK change, but a platform event that affects migration (framework baselines, licensing)',
  deprecated: 'marked @Deprecated',
  'deprecated-for-removal': '@Deprecated(forRemoval = true) – will be removed',
  removed: 'gone from the JDK (or permanently disabled)',
  withdrawn: 'a preview feature taken out before finalisation',
};

/**
 * Statuses that change what existing code does without the code changing. They share the
 * "in effect" colour with final features, so the map marks them separately.
 */
export function isSilentChange(status: StageStatus): boolean {
  return status === 'behavior-change' || status === 'default-change';
}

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
