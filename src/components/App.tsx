import { useEffect } from 'preact/hooks';
import { isFiltering, revealKeys } from '../model/filter';
import { useStore } from '../state/store';
import { useApp } from './context';
import { MetroMap } from './MetroMap';
import { Toolbar } from './Toolbar';
import { TrackView } from './TrackView';
import { VersionView } from './VersionView';

export function App() {
  const { data, store } = useApp();
  const view = useStore(store, (s) => s.view);
  const filters = useStore(store, (s) => [s.query, s.hiddenGroups, s.hiddenCategories, s.migrateOnly, s.view] as const);
  // Reveal matches once the reader pauses typing: open the nodes that hold them, then let the map scroll.
  useEffect(() => {
    const t = setTimeout(() => {
      if (!isFiltering(store.get())) return;
      store.set((s) => ({ open: new Set([...s.open, ...revealKeys(data, s)]), revealTick: s.revealTick + 1 }));
    }, 300);
    return () => clearTimeout(t);
  }, filters);
  const total = data.features.length;
  const adjust = data.features.filter((f) => f.migration.impact === 'adjust').length;
  const lts = data.versions.filter((v) => v.lts);
  const lastLts = lts[lts.length - 1].id;
  const after = data.versions.filter((v) => v.id > lastLts).map((v) => v.id);

  return (
    <main>
      <header class="page-header">
        <h1>Java 8 → 25: evolution map</h1>
        <p class="lead">
          {total} changes from Java {lts[0].id} to {lastLts}
          {after.length > 0 && ` (plus direction for ${after[0]}–${after[after.length - 1]})`}, organised by{' '}
          <b>OpenJDK project</b>, <b>guiding principle</b> and <b>continuous improvement</b>. Each line is a project;
          each station is one stage in one release. {adjust} changes marked <span class="impact">⚠</span> need
          adjustment when migrating.
        </p>
        <details class="howto">
          <summary>How to read this map</summary>
          <ul>
            <li>
              The horizontal axis is real time: the 3.5-year gap between 8 and 9 is why Java moved to a six-month
              release cadence.
            </li>
            <li>
              A large feature passes through several stations: incubator → preview (several rounds) → final. Stations of
              the same feature are joined by a thin line.
            </li>
            <li>
              The "Backported to Java 8" lane shows changes already shipped in 8uXXX updates – a project's real baseline
              is its specific Java 8 update.
            </li>
            <li>
              Below the map: browse by project (read across) or by release (read down). Each LTS release summarises its
              hop: what you gain and what you must fix.
            </li>
          </ul>
        </details>
      </header>
      <Toolbar />
      <MetroMap />
      {view === 'track' ? <TrackView /> : <VersionView />}
      <footer class="page-footer">
        Sources: openjdk.org (JEPs & JDK project pages), release notes. Data built at{' '}
        {data.builtAt.slice(0, 16).replace('T', ' ')} UTC ·{' '}
        <a href="https://github.com/QuyNguyenn/java-evolution-map" target="_blank" rel="noopener">
          GitHub
        </a>
      </footer>
    </main>
  );
}
