import { createContext } from 'preact';
import { useContext } from 'preact/hooks';
import type { Dataset } from '../model/types';
import type { Store } from '../state/store';
import { toggled } from '../state/store';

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
  const v = version ?? f.stages[f.stages.length - 1].version;
  store.set((s) => {
    let open = new Set(s.open);
    if (s.view === 'track') {
      open = toggled(toggled(toggled(open, `g:${track.group}`, true), `t:${track.id}`, true), `f:${f.id}`, true);
    } else {
      open = toggled(toggled(open, `v:${v}`, true), `vf:${v}:${f.id}`, true);
    }
    return { open, selected: f.id, focusTick: s.focusTick + 1 };
  });
  history.replaceState(null, '', `#${f.id}`);
}
