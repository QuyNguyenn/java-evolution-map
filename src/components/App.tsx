import { useEffect, useState } from 'preact/hooks';
import { isFiltering, matches, revealKeys } from '../model/filter';
import { releaseStatus } from '../model/releases';
import { useStore } from '../state/store';
import { focusSearch, showMap, startMigration, useApp } from './context';
import { DetailsSection } from './DetailsSection';
import { Footer } from './Footer';
import { MetroMap } from './MetroMap';
import { ReadingGuide } from './ReadingGuide';
import { Toolbar } from './Toolbar';

export function App() {
  const ctx = useApp();
  const { data, store } = ctx;
  const filters = useStore(store, (s) => [s.query, s.hiddenGroups, s.hiddenCategories, s.migrateOnly, s.view] as const);
  const [guideOpen, setGuideOpen] = useState(false);
  // Reveal matches once the reader pauses typing: open the nodes that hold them, then let the map scroll.
  useEffect(() => {
    const t = setTimeout(() => {
      // A search or filter that hides the selected change also drops the selection.
      const st = store.get();
      const sel = st.selected ? data.features.find((f) => f.id === st.selected) : undefined;
      if (sel && !matches(sel, st, data)) store.set({ selected: null, focusKey: null });
      if (store.get().revealSkip) {
        store.set({ revealSkip: false });
        return;
      }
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
  const adjustLink = (
    <button class="link-btn" onClick={() => startMigration(ctx)}>
      {adjust} need adjustment when migrating
    </button>
  );

  return (
    <main>
      <header class="page-header">
        <div class="intro">
          <h1>
            Java {lts[0].id} → {lastLts}: evolution map
          </h1>
          <p class="lead">
            <span class="lead-long">
              {total} changes from Java {lts[0].id} to {lastLts}, the latest LTS, covering releases up to Java{' '}
              {lastReleased}
              {planned.length > 0 && ` (${planned.join(', ')} planned)`} – by OpenJDK project, guiding principle and
              continuous improvement.{' '}
            </span>
            <span class="lead-short">
              {total} changes, releases up to Java {lastReleased}.{' '}
            </span>
            {adjustLink}.
          </p>
        </div>
        <div class="start">
          <span class="overline">Start here</span>
          <div class="start-row">
            <nav class="start-here" aria-label="Start here">
              <button class="entry" onClick={() => startMigration(ctx)}>
                <b>Migrating from Java {lts[0].id}</b>
                <span>Only what you must change, LTS by LTS</span>
              </button>
              <button class="entry" onClick={showMap}>
                <b>What's new in Java</b>
                <span>Projects and changes over time</span>
              </button>
              <button class="entry" onClick={focusSearch}>
                <b>Look something up</b>
                <span>Search by name, JEP or keyword</span>
              </button>
            </nav>
            <button
              class="link-btn guide-toggle"
              aria-expanded={guideOpen}
              aria-controls="reading-guide"
              onClick={() => setGuideOpen(!guideOpen)}
            >
              {guideOpen ? 'Hide the reading guide ↑' : 'How to read this map →'}
            </button>
          </div>
        </div>
        {guideOpen && (
          <div class="guide-panel" id="reading-guide">
            <ReadingGuide />
          </div>
        )}
      </header>
      <Toolbar />
      <MetroMap />
      <DetailsSection />
      <Footer />
    </main>
  );
}
