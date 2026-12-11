import { matches } from '../model/filter';
import { useStore } from '../state/store';
import { useApp } from './context';
import { Disclosure } from './Disclosure';
import { FeatureItem } from './FeatureItem';

/** Accordion: Group → Track → Feature. Reads the map horizontally. */
export function TrackView() {
  const { data, store } = useApp();
  const state = useStore(store, (s) => s);
  const visible = data.features.filter((f) => matches(f, state, data));

  return (
    <div class="accordion">
      {data.groups.map((g) => {
        const tracks = data.tracks.filter((t) => t.group === g.id);
        const count = visible.filter((f) => tracks.some((t) => t.id === f.track)).length;
        if (!count) return null;
        return (
          <Disclosure
            key={g.id}
            nodeKey={`g:${g.id}`}
            level={1}
            header={
              <>
                {g.title} <span class="count">{count}</span>
                <span class="muted"> – {g.description}</span>
              </>
            }
          >
            {() =>
              tracks.map((t) => {
                const fs = visible.filter((f) => f.track === t.id);
                if (!fs.length) return null;
                const adjust = fs.filter((f) => f.migration.impact === 'adjust').length;
                return (
                  <Disclosure
                    key={t.id}
                    nodeKey={`t:${t.id}`}
                    level={2}
                    header={
                      <>
                        {t.title} <span class="count">{fs.length}</span>
                        {adjust > 0 && <span class="impact-count">⚠ {adjust}</span>}
                      </>
                    }
                  >
                    {() => (
                      <>
                        <p class="track-why">{t.why}</p>
                        {fs.map((f) => (
                          <FeatureItem key={f.id} f={f} nodeKey={`f:${f.id}`} />
                        ))}
                      </>
                    )}
                  </Disclosure>
                );
              })
            }
          </Disclosure>
        );
      })}
    </div>
  );
}
