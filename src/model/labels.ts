import type { MigrationScope, Priority } from './types';

export const SCOPE_LABEL: Record<MigrationScope, string> = {
  source: 'Source code',
  build: 'Build & dependency',
  runtime: 'JVM flags / runtime',
  test: 'Test',
};

export const PRIORITY_LABEL: Record<Priority, string> = { high: 'High', medium: 'Medium', low: 'Low' };

/** Longest text that fits a station pill at the map's font size. */
export const PILL_CHARS = 16;

/** Shorten a pill label to fit, ending with "…" when something was cut. */
export function fitLabel(text: string, max = PILL_CHARS): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}
