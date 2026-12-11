import { useEffect, useState } from 'preact/hooks';
import { CATEGORIES, CATEGORY_LABEL } from '../model/stages';
import { useStore, toggled, type ViewMode } from '../state/store';
import { useApp } from './context';

const NARROW = '(max-width: 720px)';

/** Whether the screen is phone-narrow; follows rotation and window resizes. */
export function useNarrow(): boolean {
  const [narrow, setNarrow] = useState(() => window.matchMedia(NARROW).matches);
  useEffect(() => {
    const mq = window.matchMedia(NARROW);
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return narrow;
}

/** Bring the top of the details section into sight after a view switch, if the reader had scrolled past it. */
function showDetailsTop() {
  requestAnimationFrame(() => {
    const details = document.getElementById('details');
    if (details && details.getBoundingClientRect().top < 0) details.scrollIntoView({ block: 'start' });
  });
}

/** The Filters button and its panel (groups, stage categories, and on phones the migration toggle). */
export function FiltersControl({ narrow }: { narrow: boolean }) {
  const { data, store } = useApp();
  const s = useStore(store, (x) => x);
  const [open, setOpen] = useState(false);
  const upgrade = s.view === 'upgrade';
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      setOpen(false);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open]);
  // On phones the migration toggle lives in the panel, so it counts as one of its filters there.
  const active = s.hiddenGroups.size + s.hiddenCategories.size + (narrow && s.migrateOnly ? 1 : 0);
  return (
    <>
      <button class="control" aria-expanded={open} aria-controls="filters-panel" onClick={() => setOpen(!open)}>
        Filters <span class={`badge ${active ? 'on' : ''}`}>{active}</span>
      </button>
      {open && (
        <div class="filters-panel" id="filters-panel">
          <div class="filter-group">
            <span class="overline">Groups</span>
            <div class="filter-chips">
              {data.groups.map((g) => (
                <button
                  key={g.id}
                  class={`toggle ${s.hiddenGroups.has(g.id) ? 'off' : 'on'}`}
                  aria-pressed={!s.hiddenGroups.has(g.id)}
                  onClick={() => store.set((st) => ({ hiddenGroups: toggled(st.hiddenGroups, g.id) }))}
                >
                  {g.title}
                </button>
              ))}
            </div>
          </div>
          <div class="filter-group">
            <span class="overline">Stages</span>
            <div class="filter-chips">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  class={`toggle cat-${c} ${s.hiddenCategories.has(c) ? 'off' : 'on'}`}
                  aria-pressed={!s.hiddenCategories.has(c)}
                  onClick={() => store.set((st) => ({ hiddenCategories: toggled(st.hiddenCategories, c) }))}
                >
                  {CATEGORY_LABEL[c]}
                </button>
              ))}
            </div>
          </div>
          {narrow && !upgrade && (
            <div class="filter-group">
              <span class="overline">Migration</span>
              <div class="filter-chips">
                <MigrateToggle />
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export function MigrateToggle() {
  const { store } = useApp();
  const on = useStore(store, (x) => x.migrateOnly);
  return (
    <button class="control migrate" aria-pressed={on} onClick={() => store.set({ migrateOnly: !on })}>
      ⚠ Migration only
    </button>
  );
}

export function SearchBox({ placeholder }: { placeholder: string }) {
  const { store } = useApp();
  const query = useStore(store, (x) => x.query);
  return (
    <input
      type="search"
      aria-label="Search changes"
      placeholder={placeholder}
      value={query}
      onInput={(e) => store.set({ query: (e.target as HTMLInputElement).value })}
    />
  );
}

/** One row: search, view switch, Filters (groups and stage categories) and the migration-only toggle. */
export function Toolbar() {
  const { store } = useApp();
  const view = useStore(store, (x) => x.view);
  const narrow = useNarrow();
  return (
    <div class="toolbar">
      <div class="toolbar-row">
        <SearchBox placeholder="Search: records, JEP 444, jakarta, UTF-8…" />
        <div class="seg" role="group" aria-label="View">
          {(['track', 'version', 'upgrade'] as ViewMode[]).map((v) => (
            <button
              key={v}
              class={view === v ? 'on' : ''}
              aria-pressed={view === v}
              onClick={() => {
                store.set({ view: v });
                showDetailsTop();
              }}
            >
              {v === 'track' ? 'By project' : v === 'version' ? 'By release' : 'Upgrade A → B'}
            </button>
          ))}
        </div>
        <FiltersControl narrow={narrow} />
        {!narrow && view !== 'upgrade' && <MigrateToggle />}
      </div>
    </div>
  );
}
