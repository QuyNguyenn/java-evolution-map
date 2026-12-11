import { hopsOf } from './hops';
import { categoryOf } from './stages';
import type { Dataset, Feature } from './types';
import type { UiState } from '../state/store';

export function isFiltering(s: UiState): boolean {
  return s.query.trim() !== '' || s.hiddenGroups.size > 0 || s.hiddenCategories.size > 0 || s.migrateOnly;
}

/** Whether a feature passes the toolbar filters. */
export function matches(f: Feature, s: UiState, data: Dataset): boolean {
  const track = data.tracks.find((t) => t.id === f.track);
  if (track && s.hiddenGroups.has(track.group)) return false;
  if (s.migrateOnly && f.migration.impact !== 'adjust') return false;
  if (s.hiddenCategories.size && !f.stages.some((st) => !s.hiddenCategories.has(categoryOf(st.status)))) return false;
  const q = s.query.trim().toLowerCase();
  if (q && !q.split(/\s+/).every((w) => f.text.includes(w))) return false;
  return true;
}

/** Above this many matches, revealing stops at the track (or release) level to keep the views short. */
export const REVEAL_FEATURE_LIMIT = 20;

/**
 * Accordion keys to open so that the features matching the current filters become visible
 * in the current view: down to each feature when there are few matches, otherwise down to
 * the level that groups them (track in the project view, release in the release view).
 */
export function revealKeys(data: Dataset, s: UiState): string[] {
  const hits = data.features.filter((f) => matches(f, s, data));
  const deep = hits.length <= REVEAL_FEATURE_LIMIT;
  const keys = new Set<string>();
  if (s.view === 'upgrade') return deep ? hits.map((f) => `u:${f.id}`) : [];
  if (s.view === 'version' && s.migrateOnly) {
    // Migration view: open the LTS hops that hold the matches.
    for (const hop of hopsOf(data.versions, hits)) {
      if (!hop.adjust.length) continue;
      keys.add(hop.key);
      if (deep) for (const e of hop.adjust) keys.add(`hf:${hop.key}:${e.feature.id}`);
    }
    return [...keys];
  }
  for (const f of hits) {
    if (s.view === 'track') {
      const track = data.tracks.find((t) => t.id === f.track);
      if (!track) continue;
      keys.add(`g:${track.group}`).add(`t:${track.id}`);
      if (deep) keys.add(`f:${f.id}`);
    } else {
      const v = f.stages[f.stages.length - 1].version;
      keys.add(`v:${v}`);
      if (deep) keys.add(`vf:${v}:${f.id}`);
    }
  }
  return [...keys];
}
