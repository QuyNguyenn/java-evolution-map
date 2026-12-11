/**
 * Single source of UI state with unidirectional flow:
 * components read via useStore(selector) and change it only through actions.
 */
import { useEffect, useState } from 'preact/hooks';
import type { Category } from '../model/stages';

export type ViewMode = 'track' | 'version' | 'upgrade';
export interface UpgradeRange {
  from: number;
  to: number;
  /** 'run': keep it compiling and running; 'all': everything that changed. */
  mode: 'run' | 'all';
}
export type Zoom = 'fit' | 0.5 | 0.75 | 1;

export interface UiState {
  view: ViewMode;
  query: string;
  hiddenGroups: ReadonlySet<string>;
  hiddenCategories: ReadonlySet<Category>;
  migrateOnly: boolean;
  collapsedTracks: ReadonlySet<string>;
  /** Keys of open accordion nodes: g:<group>, t:<track>, v:<version>, f:<feature>, vf:<version>:<feature>. */
  open: ReadonlySet<string>;
  selected: string | null;
  /** Bumped to ask the accordion to scroll to the selection. */
  focusTick: number;
  /** Bumped after a filter change has opened the matching nodes, so the map can scroll to the first match. */
  revealTick: number;
  /** The map is open over the whole window. */
  mapFull: boolean;
  /** Zoom of the full-screen map: 'fit' or a scale (0.5, 0.75, 1). The inline map is always 100 %. */
  zoom: Zoom;
  /** Set by an entry point that opens nodes itself, so the next filter reveal leaves them as they are. */
  revealSkip: boolean;
  /** Accordion key of the place a navigation went to; only that place is highlighted and scrolled to. */
  focusKey: string | null;
  /** Range and mode of the Upgrade view. */
  upgrade: UpgradeRange;
}

type Listener = () => void;

export function createStore(initial: UiState) {
  let state = initial;
  const listeners = new Set<Listener>();
  return {
    get: () => state,
    set(patch: Partial<UiState> | ((s: UiState) => Partial<UiState>)) {
      state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) };
      listeners.forEach((l) => l());
    },
    subscribe(l: Listener) {
      listeners.add(l);
      return () => listeners.delete(l);
    },
  };
}

export type Store = ReturnType<typeof createStore>;

export function useStore<T>(store: Store, select: (s: UiState) => T): T {
  const [value, setValue] = useState(() => select(store.get()));
  useEffect(() => store.subscribe(() => setValue(() => select(store.get()))), [store]);
  return value;
}

export function toggled<T>(set: ReadonlySet<T>, item: T, on?: boolean): Set<T> {
  const next = new Set(set);
  const add = on ?? !next.has(item);
  if (add) next.add(item);
  else next.delete(item);
  return next;
}
