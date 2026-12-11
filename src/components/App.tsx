import { useEffect } from 'preact/hooks';
import { isFiltering, revealKeys } from '../model/filter';
import { useStore } from '../state/store';
import { focusSearch, showMap, startMigration, useApp } from './context';
import { ReadingGuide } from './ReadingGuide';
import { releaseStatus } from '../model/releases';
import { MetroMap } from './MetroMap';
import { Toolbar } from './Toolbar';
import { TrackView } from './TrackView';
import { VersionView } from './VersionView';

export function App() {
  const ctx = useApp();
  const { data, store } = ctx;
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
  const { lastReleased, planned } = releaseStatus(data.versions, data.builtAt);

  return (
    <main>
      <header class="page-header">
        <h1>
          Java {lts[0].id} → {lastLts}: evolution map
        </h1>
        <p class="lead">
          {total} changes from Java {lts[0].id} to {lastLts}, the latest LTS, covering releases up to Java{' '}
          {lastReleased}
          {planned.length > 0 && ` (Java ${planned.join(', ')} planned)`}. Organised by <b>OpenJDK project</b>,{' '}
          <b>guiding principle</b> and <b>continuous improvement</b>: each line is a project, each station one stage in
          one release.{' '}
          <button class="link-btn" onClick={() => startMigration(ctx)}>
            {adjust} changes marked <span class="impact">⚠</span> need adjustment when migrating
          </button>
          .
        </p>
        <nav class="start-here" aria-label="Start here">
          <span class="start-label">Start here</span>
          <button onClick={() => startMigration(ctx)}>
            <b>Migrating from Java {lts[0].id}</b>
            <span>Only what you must change, LTS by LTS</span>
          </button>
          <button onClick={showMap}>
            <b>What's new in Java</b>
            <span>Projects and changes over time</span>
          </button>
          <button onClick={focusSearch}>
            <b>Look something up</b>
            <span>Search by name, JEP or keyword</span>
          </button>
        </nav>
        <details class="howto">
          <summary>How to read this map</summary>
          <ReadingGuide />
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
