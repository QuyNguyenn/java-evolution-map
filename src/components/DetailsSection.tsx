import { hopsOf } from '../model/hops';
import { useStore } from '../state/store';
import { UpgradeView } from './UpgradeView';
import { useApp } from './context';
import { TrackView } from './TrackView';
import { VersionView } from './VersionView';

/** The views below the map, as one section with a heading and its own expand controls. */
export function DetailsSection() {
  const { data, store } = useApp();
  const view = useStore(store, (s) => s.view);
  const upgrade = useStore(store, (s) => s.upgrade);
  const migration = useStore(store, (s) => s.view === 'version' && s.migrateOnly);
  const hops = hopsOf(data.versions, data.features);

  const expandAll = () =>
    store.set((st) => {
      const keys =
        st.view === 'upgrade'
          ? data.features.map((f) => `u:${f.id}`)
          : migration
            ? hops.flatMap((h) => [h.key, ...h.adjust.map((e) => `hf:${h.key}:${e.feature.id}`)])
            : st.view === 'track'
              ? [
                  ...data.groups.map((g) => `g:${g.id}`),
                  ...data.tracks.map((t) => `t:${t.id}`),
                  ...data.features.map((f) => `f:${f.id}`),
                ]
              : data.versions.flatMap((v) => [
                  `v:${v.id}`,
                  ...data.features
                    .filter((f) => f.stages.some((x) => x.version === v.id))
                    .map((f) => `vf:${v.id}:${f.id}`),
                ]);
      return { open: new Set([...st.open, ...keys]) };
    });
  const expandLevels = () =>
    store.set((st) => ({
      open: new Set([
        ...st.open,
        ...(migration
          ? hops.map((h) => h.key)
          : st.view === 'track'
            ? [...data.groups.map((g) => `g:${g.id}`), ...data.tracks.map((t) => `t:${t.id}`)]
            : data.versions.map((v) => `v:${v.id}`)),
      ]),
    }));

  return (
    <section id="details" class="details" aria-labelledby="details-heading">
      <div class="section-head">
        <h2 id="details-heading">
          {view === 'upgrade'
            ? `Upgrade from Java ${upgrade.from} to ${upgrade.to}`
            : migration
              ? 'Migration, LTS by LTS'
              : `Details by ${view === 'track' ? 'project' : 'release'}`}
        </h2>
        <p class="section-sub">
          {view === 'upgrade'
            ? 'What changes between two releases, grouped by kind – riskiest first. Choose “Keep it compiling and running” for the minimum.'
            : migration
              ? 'Only what you must change, grouped by the LTS upgrade where it bites – most urgent first. Upgrading 8 → 17 directly? Read the first two hops. Turn off ⚠ Migration only to see every release.'
              : view === 'track'
                ? 'Group → line → change. Switch to “By release” to read one release at a time.'
                : 'Release → change. Each LTS release sums up its hop: what you gain and what you must fix.'}
        </p>
        <div class="section-actions">
          {view !== 'upgrade' && (
            <button class="text-btn" onClick={expandLevels}>
              {migration ? 'Expand hops' : view === 'track' ? 'Expand groups' : 'Expand releases'}
            </button>
          )}
          <button class="text-btn" onClick={expandAll}>
            Expand all
          </button>
          <button class="text-btn" onClick={() => store.set({ open: new Set() })}>
            Collapse all
          </button>
        </div>
      </div>
      {view === 'track' ? <TrackView /> : view === 'version' ? <VersionView /> : <UpgradeView />}
    </section>
  );
}
