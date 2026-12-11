import type { Version } from './types';

export interface ReleaseStatus {
  /** Latest version that had shipped when the page was built. */
  lastReleased: number;
  /** Later versions in the data that had not shipped yet, ascending. */
  planned: number[];
}

/** Which versions had shipped by the build date (ISO date or timestamp); versions marked upcoming never count. */
export function releaseStatus(versions: readonly Version[], builtAt: string): ReleaseStatus {
  const today = builtAt.slice(0, 10);
  const sorted = [...versions].sort((a, b) => a.id - b.id);
  const shipped = sorted.filter((v) => v.status === 'released' && v.ga <= today);
  const lastReleased = shipped.length ? shipped[shipped.length - 1].id : sorted[0].id;
  return { lastReleased, planned: sorted.filter((v) => v.id > lastReleased).map((v) => v.id) };
}
