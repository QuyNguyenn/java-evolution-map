import { describe, expect, it } from 'vitest';
import { loadContent } from '../scripts/lib/content';
import { REVEAL_FEATURE_LIMIT, matches, revealKeys } from '../src/model/filter';
import type { Dataset } from '../src/model/types';
import type { UiState } from '../src/state/store';

function dataset(): Dataset {
  const { content } = loadContent();
  return {
    versions: content.versions,
    groups: content.groups,
    tracks: content.tracks,
    features: content.features.map((f) => ({
      ...f.meta,
      html: { title: '', summary: '', action: '', note: '', why: '', code: '', notes: '' },
      text: [f.meta.title, ...f.meta.stages.map((s) => (s.jep ? `jep ${s.jep}` : ''))].join(' ').toLowerCase(),
    })),
    builtAt: '',
  };
}

const base: UiState = {
  view: 'track',
  query: '',
  hiddenGroups: new Set(),
  hiddenCategories: new Set(),
  migrateOnly: false,
  collapsedTracks: new Set(),
  open: new Set(),
  selected: null,
  focusTick: 0,
  revealTick: 0,
  mapFull: false,
  zoom: 1,
  revealSkip: false,
  focusKey: null,
  upgrade: { from: 8, to: 25, mode: 'run' },
};

describe('revealKeys', () => {
  const data = dataset();

  it('opens the path down to a single matching feature in the project view', () => {
    const keys = revealKeys(data, { ...base, query: 'JEP 444' });
    expect(keys).toEqual(expect.arrayContaining(['g:projects', 't:loom', 'f:virtual-threads']));
  });

  it('opens the latest release of a matching feature in the release view', () => {
    const keys = revealKeys(data, { ...base, view: 'version', query: 'JEP 444' });
    expect(keys).toEqual(['v:21', 'vf:21:virtual-threads']);
  });

  it('stops at the track level when there are many matches', () => {
    const s = { ...base, migrateOnly: true };
    expect(data.features.filter((f) => matches(f, s, data)).length).toBeGreaterThan(REVEAL_FEATURE_LIMIT);
    const keys = revealKeys(data, s);
    expect(keys.some((k) => k.startsWith('f:'))).toBe(false);
    expect(keys.some((k) => k.startsWith('t:'))).toBe(true);
  });
});

describe('fitLabel', () => {
  it('keeps short labels and ends cut ones with an ellipsis', async () => {
    const { fitLabel } = await import('../src/model/labels');
    expect(fitLabel('8u191 · JFR')).toBe('8u191 · JFR');
    const cut = fitLabel('8u121 · Serial filter');
    expect(cut.endsWith('…')).toBe(true);
    expect(cut.length).toBeLessThanOrEqual(16);
  });
});

describe('revealKeys in the migration view', () => {
  const data = dataset();

  it('opens the LTS hop where the adjustment is due', () => {
    const keys = revealKeys(data, { ...base, view: 'version', migrateOnly: true, query: 'applet' });
    expect(keys).toEqual(expect.arrayContaining(['h:17', 'hf:h:17:applet-api']));
    expect(keys.some((k) => k.startsWith('v:'))).toBe(false);
  });
});
