import { useEffect, useMemo, useRef } from 'preact/hooks';
import { isFiltering, matches } from '../model/filter';
import { computeLayout, L } from '../model/layout';
import { CATEGORIES, CATEGORY_LABEL } from '../model/stages';
import { useStore, toggled } from '../state/store';
import { selectFeature, useApp } from './context';

export function MetroMap() {
  const ctx = useApp();
  const { data, store } = ctx;
  const state = useStore(store, (s) => s);
  const layout = useMemo(() => computeLayout(data, state.collapsedTracks), [data, state.collapsedTracks]);
  const filtering = isFiltering(state);
  const visible = useMemo(
    () => new Set(data.features.filter((f) => matches(f, state, data)).map((f) => f.id)),
    [data, state.query, state.hiddenGroups, state.hiddenCategories, state.migrateOnly],
  );
  const selected = state.selected;
  const related = new Set(data.features.find((f) => f.id === selected)?.related ?? []);
  const dim = (id: string) => (filtering && !visible.has(id) ? 0.12 : 1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  // Bring the selected feature's stations into view on the map, too.
  useEffect(() => {
    if (!selected || state.focusTick === 0) return;
    const pts = layout.stations.filter((st) => st.featureId === selected);
    if (!pts.length) return;
    const last = pts[pts.length - 1];
    scrollRef.current?.scrollTo({ left: Math.max(0, last.x - 360), behavior: 'smooth' });
    bodyRef.current?.scrollTo({ top: Math.max(0, last.y - 140), behavior: 'smooth' });
  }, [state.focusTick]);
  const today = new Date().toISOString().slice(0, 10);
  const todayX = layout.xOfDate(today);

  return (
    <section class="map" aria-label="Java evolution map">
      <div class="map-legend">
        {CATEGORIES.map((c) => (
          <span key={c} class="legend-item">
            <span class={`legend-swatch cat-${c}`} /> {CATEGORY_LABEL[c]}
          </span>
        ))}
        <span class="legend-item">
          <span class="legend-swatch tentative" /> Expected
        </span>
        <span class="legend-hint">Click a station for details · click a line name to collapse/expand</span>
      </div>
      <div class="map-body" ref={bodyRef}>
        <div class="map-labels" style={{ height: `${layout.height}px` }}>
          <div style={{ height: `${L.axisH}px` }} />
          {layout.rows.map((r) =>
            r.kind === 'track' ? (
              <button
                key={r.id}
                class={`row-label track ${r.collapsed ? 'collapsed' : ''}`}
                style={{ top: `${r.y}px`, height: `${r.h}px` }}
                title={data.tracks.find((t) => t.id === r.id)?.why}
                onClick={() => store.set((s) => ({ collapsedTracks: toggled(s.collapsedTracks, r.id) }))}
              >
                <span class="caret">{r.collapsed ? '▸' : '▾'}</span> {r.title}
              </button>
            ) : (
              <div key={r.id} class={`row-label ${r.kind}`} style={{ top: `${r.y}px`, height: `${r.h}px` }}>
                {r.title}
              </div>
            ),
          )}
        </div>
        <div class="map-scroll" ref={scrollRef}>
          <svg width={layout.width} height={layout.height} role="img" aria-label="Metro map of Java releases">
            {layout.columns.map((c) =>
              c.lts ? (
                <rect key={`lts${c.version}`} class="lts-band" x={c.x - 48} y={0} width={96} height={layout.height} />
              ) : null,
            )}
            {layout.rows
              .filter((r) => r.kind !== 'group')
              .map((r) => (
                <line key={`rl${r.id}`} class="row-line" x1={0} x2={layout.width} y1={r.y + r.h} y2={r.y + r.h} />
              ))}
            {layout.columns.map((c) => (
              <g key={`ax${c.version}`} class={`axis ${c.upcoming ? 'upcoming' : ''}`}>
                <line class="col-line" x1={c.x} x2={c.x} y1={L.axisH - 8} y2={layout.height} />
                <text class="axis-version" x={c.x} y={20}>
                  {c.version}
                </text>
                <text class="axis-meta" x={c.x} y={36}>
                  {c.lts ? 'LTS · ' : ''}
                  {c.ga.slice(0, 7)}
                </text>
              </g>
            ))}
            {todayX < layout.width && (
              <g class="today">
                <line x1={todayX} x2={todayX} y1={L.axisH - 14} y2={layout.height} />
                <text x={todayX + 4} y={L.axisH - 4}>
                  Today
                </text>
              </g>
            )}
            {layout.links.map((l) => (
              <polyline
                key={`ln${l.featureId}`}
                class={`link ${l.featureId === selected ? 'selected' : ''}`}
                points={l.points.map((p) => p.join(',')).join(' ')}
                opacity={dim(l.featureId)}
              />
            ))}
            {layout.stations.map((s) => {
              const sel = s.featureId === selected;
              const rel = related.has(s.featureId);
              const cls = `station cat-${s.category} ${s.tentative ? 'tentative' : ''} ${sel ? 'selected' : ''} ${rel ? 'related' : ''}`;
              const onClick = () => selectFeature(ctx, s.featureId, s.version);
              return s.dot ? (
                <circle
                  key={`${s.featureId}-${s.version}`}
                  class={cls}
                  cx={s.x}
                  cy={s.y}
                  r={5}
                  opacity={dim(s.featureId)}
                  onClick={onClick}
                >
                  <title>{s.tooltip}</title>
                </circle>
              ) : (
                <g key={`${s.featureId}-${s.version}`} class={cls} opacity={dim(s.featureId)} onClick={onClick}>
                  <title>{s.tooltip}</title>
                  <rect x={s.x - L.pillW / 2} y={s.y - L.pillH / 2} width={L.pillW} height={L.pillH} rx={9} />
                  <text x={s.x} y={s.y + 4}>
                    {s.label}
                  </text>
                </g>
              );
            })}
            {layout.backports.map((b) => (
              <g
                key={`bp${b.featureId}${b.release}`}
                class={`station backport ${b.featureId === selected ? 'selected' : ''}`}
                opacity={dim(b.featureId)}
                onClick={() => selectFeature(ctx, b.featureId)}
              >
                <title>{`${data.features.find((f) => f.id === b.featureId)?.title} → ${b.release} (${b.date})`}</title>
                <rect x={b.x - L.pillW / 2} y={b.y - L.pillH / 2} width={L.pillW} height={L.pillH} rx={9} />
                <text x={b.x} y={b.y + 4}>
                  {`${b.release} · ${data.features.find((f) => f.id === b.featureId)?.short}`.slice(0, 16)}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
