import { useStore } from '../state/store';
import { useApp } from './context';
import { TrackView } from './TrackView';
import { VersionView } from './VersionView';

/** The views below the map, as one section with a heading and its own expand controls. */
export function DetailsSection() {
  const { data, store } = useApp();
  const view = useStore(store, (s) => s.view);

  const expandAll = () =>
    store.set((st) => {
      const keys =
        st.view === 'track'
          ? [
              ...data.groups.map((g) => `g:${g.id}`),
              ...data.tracks.map((t) => `t:${t.id}`),
              ...data.features.map((f) => `f:${f.id}`),
            ]
          : data.versions.flatMap((v) => [
              `v:${v.id}`,
              ...data.features.filter((f) => f.stages.some((x) => x.version === v.id)).map((f) => `vf:${v.id}:${f.id}`),
            ]);
      return { open: new Set([...st.open, ...keys]) };
    });
  const expandLevels = () =>
    store.set((st) => ({
      open: new Set([
        ...st.open,
        ...(st.view === 'track'
          ? [...data.groups.map((g) => `g:${g.id}`), ...data.tracks.map((t) => `t:${t.id}`)]
          : data.versions.map((v) => `v:${v.id}`)),
      ]),
    }));

  return (
    <section id="details" class="details" aria-labelledby="details-heading">
      <div class="section-head">
        <h2 id="details-heading">Details by {view === 'track' ? 'project' : 'release'}</h2>
        <p class="section-sub">
          {view === 'track'
            ? 'Group → line → change. Switch to “By release” to read one release at a time.'
            : 'Release → change. Each LTS release sums up its hop: what you gain and what you must fix.'}
        </p>
        <div class="section-actions">
          <button class="text-btn" onClick={expandLevels}>
            {view === 'track' ? 'Expand groups' : 'Expand releases'}
          </button>
          <button class="text-btn" onClick={expandAll}>
            Expand all
          </button>
          <button class="text-btn" onClick={() => store.set({ open: new Set() })}>
            Collapse all
          </button>
        </div>
      </div>
      {view === 'track' ? <TrackView /> : <VersionView />}
    </section>
  );
}
