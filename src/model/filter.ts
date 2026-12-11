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
