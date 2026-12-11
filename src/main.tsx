import { render } from 'preact';
import { App } from './components/App';
import { Ctx, selectFeature } from './components/context';
import { watchMapHistory } from './components/MetroMap';
import type { Dataset } from './model/types';
import { createStore } from './state/store';
import './styles/app.css';

const data = JSON.parse(document.getElementById('data')!.textContent!) as Dataset;

const store = createStore({
  view: 'track',
  query: '',
  hiddenGroups: new Set(),
  hiddenCategories: new Set(),
  migrateOnly: false,
  collapsedTracks: new Set(),
  open: new Set(data.groups.map((g) => `g:${g.id}`)),
  selected: null,
  focusTick: 0,
  revealTick: 0,
  mapFull: location.hash === '#map',
  zoom: 1,
  revealSkip: false,
  focusKey: null,
  upgrade: { from: 8, to: Math.max(...data.versions.filter((v) => v.lts).map((v) => v.id)), mode: 'run' },
});

const ctx = { data, store };
render(
  <Ctx.Provider value={ctx}>
    <App />
  </Ctx.Provider>,
  document.getElementById('app')!,
);

// Deep link: #<feature-id> (a plain hash, so it survives hosts that only pass #name).
const fromHash = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  if (id && data.features.some((f) => f.id === id)) selectFeature(ctx, id);
};
setTimeout(fromHash, 50);
window.addEventListener('hashchange', fromHash);
watchMapHistory(store);
