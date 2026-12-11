import { createContext } from 'preact';
import { useContext } from 'preact/hooks';
import type { Dataset } from '../model/types';
import type { Store } from '../state/store';
import { toggled } from '../state/store';
import { hopsOf } from '../model/hops';
import { upgradePlan } from '../model/upgrade';

export interface AppCtx {
  data: Dataset;
  store: Store;
}

export const Ctx = createContext<AppCtx | null>(null);

export function useApp(): AppCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error('Ctx missing');
  return c;
}

/** Select a feature from anywhere (map, chip, link): opens its path in the current view and scrolls to it. */
export function selectFeature(ctx: AppCtx, featureId: string, version?: number) {
  const { data, store } = ctx;
  const f = data.features.find((x) => x.id === featureId);
  if (!f) return;
  const track = data.tracks.find((t) => t.id === f.track)!;
  // In the full-screen map the details open beside the map: no list, hash or scroll changes behind it.
  if (store.get().mapFull) {
    store.set({ selected: f.id });
    return;
  }
  const v = version ?? f.stages[f.stages.length - 1].version;
  store.set((s) => {
    let open = new Set(s.open);
    let focusKey: string;
    let migrateOnly = s.migrateOnly;
    // Migration view: go to the hop that holds the chosen release (else the first hop holding the change).
    const hops = s.view === 'version' && s.migrateOnly ? hopsOf(data.versions, data.features) : [];
    const inHops = hops.filter((h) => h.adjust.some((e) => e.feature.id === f.id));
    const hop =
      inHops.find((h) => h.adjust.find((e) => e.feature.id === f.id)!.at.includes(v)) ?? inHops[0] ?? undefined;
    const inUpgrade =
      s.view === 'upgrade' &&
      upgradePlan(data.features, s.upgrade.from, s.upgrade.to, s.upgrade.mode).groups.some((g) =>
        g.lines.some((l) => l.feature.id === f.id),
      );
    if (inUpgrade) {
      focusKey = `u:${f.id}`;
      open = toggled(open, focusKey, true);
      return { open, selected: f.id, focusKey, focusTick: s.focusTick + 1 };
    }
    if (s.view === 'track') {
      focusKey = `f:${f.id}`;
      open = toggled(toggled(toggled(open, `g:${track.group}`, true), `t:${track.id}`, true), focusKey, true);
    } else if (hop) {
      focusKey = `hf:${hop.key}:${f.id}`;
      open = toggled(toggled(open, hop.key, true), focusKey, true);
    } else {
      // Not an adjustment (e.g. a "You gain" chip): it lives in the plain release view.
      migrateOnly = false;
      focusKey = `vf:${v}:${f.id}`;
      open = toggled(toggled(open, `v:${v}`, true), focusKey, true);
    }
    return {
      view: s.view === 'upgrade' ? ('version' as const) : s.view,
      open,
      selected: f.id,
      focusKey,
      migrateOnly,
      focusTick: s.focusTick + 1,
      revealSkip: migrateOnly !== s.migrateOnly,
    };
  });
  history.replaceState(null, '', `#${f.id}`);
}

function scrollToViews() {
  setTimeout(() => document.getElementById('details')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 50);
}

/** "Migrating from Java 8": only adjustments, release by release, first LTS hop open. */
export function startMigration(ctx: AppCtx) {
  const lts = ctx.data.versions.filter((v) => v.lts).sort((a, b) => a.id - b.id);
  // The Upgrade view from Java 8 to the latest LTS, keeping only what blocks compiling or running.
  ctx.store.set({
    view: 'upgrade',
    upgrade: { from: lts[0].id, to: lts[lts.length - 1].id, mode: 'run' },
    migrateOnly: false,
    revealSkip: true,
    selected: null,
  });
  scrollToViews();
}

/** "What's new in Java": the map. */
export function showMap() {
  document.querySelector('.map')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

/** "Look something up": the search box. */
export function focusSearch() {
  const input = document.querySelector<HTMLInputElement>('.toolbar input[type="search"]');
  input?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  input?.focus({ preventScroll: true });
}
