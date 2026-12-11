import { useEffect, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import { CATEGORIES, CATEGORY_LABEL } from '../model/stages';
import { useStore, toggled, type ViewMode } from '../state/store';
import { useApp } from './context';

const NARROW = '(max-width: 720px)';

/** Whether the screen is phone-narrow; follows rotation and window resizes. */
function useNarrow(): boolean {
  const [narrow, setNarrow] = useState(() => window.matchMedia(NARROW).matches);
  useEffect(() => {
    const mq = window.matchMedia(NARROW);
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return narrow;
}

/** Bring the top of the views into sight after a view switch, if the reader had scrolled past it. */
function showViewTop() {
  requestAnimationFrame(() => {
    const views = document.querySelector('.accordion');
    if (views && views.getBoundingClientRect().top < 0) views.scrollIntoView({ block: 'start' });
  });
}

export function Toolbar() {
  const { data, store } = useApp();
  const s = useStore(store, (x) => x);
  const narrow = useNarrow();
  const active = s.hiddenGroups.size + s.hiddenCategories.size + (s.migrateOnly ? 1 : 0);
  const fold = (children: ComponentChildren) =>
    narrow ? (
      <details class="filters-fold">
        <summary>Filters{active > 0 && ` (${active})`}</summary>
        {children}
      </details>
    ) : (
      children
    );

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
    <div class="toolbar">
      <input
        type="search"
        placeholder="Search: records, JEP 444, jakarta, UTF-8…"
        value={s.query}
        onInput={(e) => store.set({ query: (e.target as HTMLInputElement).value })}
      />
      <div class="seg" role="group" aria-label="View">
        {(['track', 'version'] as ViewMode[]).map((v) => (
          <button
            key={v}
            class={s.view === v ? 'on' : ''}
            onClick={() => {
              store.set({ view: v });
              showViewTop();
            }}
          >
            {v === 'track' ? 'By project' : 'By release'}
          </button>
        ))}
      </div>
      {fold(
        <>
          <div class="filters">
            {data.groups.map((g) => (
              <button
                key={g.id}
                class={`toggle ${s.hiddenGroups.has(g.id) ? 'off' : 'on'}`}
                onClick={() => store.set((st) => ({ hiddenGroups: toggled(st.hiddenGroups, g.id) }))}
              >
                {g.title}
              </button>
            ))}
            <span class="sep" />
            {CATEGORIES.map((c) => (
              <button
                key={c}
                class={`toggle cat-${c} ${s.hiddenCategories.has(c) ? 'off' : 'on'}`}
                onClick={() => store.set((st) => ({ hiddenCategories: toggled(st.hiddenCategories, c) }))}
              >
                {CATEGORY_LABEL[c]}
              </button>
            ))}
            <span class="sep" />
            <button
              class={`toggle migrate ${s.migrateOnly ? 'on' : 'off'}`}
              onClick={() => store.set({ migrateOnly: !s.migrateOnly })}
            >
              ⚠ Migration only
            </button>
          </div>
          <div class="actions">
            <button onClick={expandLevels}>Expand groups</button>
            <button onClick={expandAll}>Expand all</button>
            <button onClick={() => store.set({ open: new Set() })}>Collapse all</button>
          </div>
        </>,
      )}
    </div>
  );
}
