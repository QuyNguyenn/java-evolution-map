import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { isFiltering, matches } from '../model/filter';
import { fitLabel } from '../model/labels';
import { computeLayout, L } from '../model/layout';
import { CATEGORIES, CATEGORY_LABEL } from '../model/stages';
import { useStore, toggled } from '../state/store';
import { selectFeature, useApp } from './context';

/** Scroll the map so that a point of the layout sits near the top-left of the visible stations. */
function scrollMapTo(el: HTMLElement | null, x: number, y: number) {
  el?.scrollTo({ left: Math.max(0, x - 360), top: Math.max(0, y - L.axisH - 90), behavior: 'smooth' });
}

/** Squeeze a pill label that would overflow its pill (font metrics differ per platform). */
function fitText(el: SVGTextElement | null) {
  if (!el) return;
  el.removeAttribute('textLength');
  if (el.getComputedTextLength() > L.pillW - 8) {
    el.setAttribute('textLength', String(L.pillW - 8));
    el.setAttribute('lengthAdjust', 'spacingAndGlyphs');
  }
}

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
  const bodyRef = useRef<HTMLDivElement>(null);
  // Bring the selected feature's stations into view on the map, too.
  useEffect(() => {
    if (!selected || state.focusTick === 0) return;
    const pts = layout.stations.filter((st) => st.featureId === selected);
    if (!pts.length) return;
    const last = pts[pts.length - 1];
    scrollMapTo(bodyRef.current, last.x, last.y);
  }, [state.focusTick]);
  // After a search or filter change, bring the earliest matching station into view.
  useEffect(() => {
    if (state.revealTick === 0) return;
    const hits = layout.stations.filter((st) => visible.has(st.featureId));
    if (!hits.length) return;
    const first = hits.reduce((a, b) => (b.x < a.x || (b.x === a.x && b.y < a.y) ? b : a));
    scrollMapTo(bodyRef.current, first.x, first.y);
  }, [state.revealTick]);
  // Show a cue while part of the map lies beyond the right edge.
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const check = () => setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
    check();
    el.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      el.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [layout.width]);
  const [legendOpen, setLegendOpen] = useState(false);
  const today = new Date().toISOString().slice(0, 10);
  const todayX = layout.xOfDate(today);

  return (
    <section class="map" aria-label="Java evolution map">
      <div class={`map-legend ${legendOpen ? 'open' : ''}`}>
        {CATEGORIES.map((c) => (
          <span key={c} class="legend-item">
            <span class={`legend-swatch cat-${c}`} /> <span class="legend-label">{CATEGORY_LABEL[c]}</span>
          </span>
        ))}
        <span class="legend-item legend-extra">
          <span class="legend-swatch tentative" /> Expected
        </span>
        <span class="legend-item legend-extra">
          <svg class="mark-sample" width="14" height="14" aria-hidden="true">
            <circle class="silent-mark" cx="7" cy="7" r="4.5" />
          </svg>{' '}
          Behaviour / default change
        </span>
        <span class="legend-hint">Click a station for details</span>
        <button class="text-btn legend-toggle" aria-expanded={legendOpen} onClick={() => setLegendOpen(!legendOpen)}>
          Legend {legendOpen ? '▴' : '▾'}
        </button>
      </div>
      <div class="map-frame">
        <div class="map-body" ref={bodyRef} style={{ gridTemplateColumns: `var(--labels-w) ${layout.width}px` }}>
          <div class="map-corner" />
          <svg class="map-axis" width={layout.width} height={L.axisH} aria-hidden="true">
            <defs>
              <pattern id="axis-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line class="hatch-line" x1="0" y1="0" x2="0" y2="8" />
              </pattern>
            </defs>
            {layout.breaks.map((b) => (
              <g key={`br${b.from}`} class="axis-break">
                <text x={(b.x1 + b.x2) / 2} y={20}>
                  {b.label.split(' ').slice(0, 2).join(' ')}
                </text>
                <text x={(b.x1 + b.x2) / 2} y={34}>
                  {b.label.split(' ').slice(2).join(' ')}
                </text>
              </g>
            ))}
            {layout.columns.map((c) =>
              c.lts ? (
                <rect key={`lts${c.version}`} class="lts-band" x={c.x - 48} y={0} width={96} height={L.axisH} />
              ) : null,
            )}
            {layout.columns.map((c) => (
              <g key={`ax${c.version}`} class={`axis ${c.upcoming ? 'upcoming' : ''}`}>
                <line class="col-line" x1={c.x} x2={c.x} y1={L.axisH - 8} y2={L.axisH} />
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
                <line x1={todayX} x2={todayX} y1={L.axisH - 14} y2={L.axisH} />
                <text x={todayX + 4} y={L.axisH - 4}>
                  Today
                </text>
              </g>
            )}
          </svg>
          <div class="map-labels" style={{ height: `${layout.height - L.axisH}px` }}>
            {layout.rows.map((r) =>
              r.kind === 'track' ? (
                <button
                  key={r.id}
                  class={`row-label track ${r.collapsed ? 'collapsed' : ''}`}
                  style={{ top: `${r.y - L.axisH}px`, height: `${r.h}px` }}
                  title={data.tracks.find((t) => t.id === r.id)?.why}
                  onClick={() => store.set((s) => ({ collapsedTracks: toggled(s.collapsedTracks, r.id) }))}
                >
                  <span class="caret">{r.collapsed ? '▸' : '▾'}</span> {r.title}
                </button>
              ) : (
                <div key={r.id} class={`row-label ${r.kind}`} style={{ top: `${r.y - L.axisH}px`, height: `${r.h}px` }}>
                  {r.title}
                </div>
              ),
            )}
          </div>
          <svg
            class="map-stations"
            width={layout.width}
            height={layout.height - L.axisH}
            viewBox={`0 ${L.axisH} ${layout.width} ${layout.height - L.axisH}`}
            role="img"
            aria-label="Metro map of Java releases"
          >
            {layout.columns.map((c) =>
              c.lts ? (
                <rect key={`lts${c.version}`} class="lts-band" x={c.x - 48} y={0} width={96} height={layout.height} />
              ) : null,
            )}
            {layout.breaks.map((b) => (
              <g key={`brb${b.from}`} class="axis-break">
                <rect x={b.x1} y={L.axisH} width={b.x2 - b.x1} height={layout.height - L.axisH} />
              </g>
            ))}
            {layout.rows
              .filter((r) => r.kind !== 'group')
              .map((r) => (
                <line key={`rl${r.id}`} class="row-line" x1={0} x2={layout.width} y1={r.y + r.h} y2={r.y + r.h} />
              ))}
            {layout.columns.map((c) => (
              <line
                key={`cl${c.version}`}
                class={`col-line ${c.upcoming ? 'upcoming' : ''}`}
                x1={c.x}
                x2={c.x}
                y1={L.axisH}
                y2={layout.height}
              />
            ))}
            {todayX < layout.width && (
              <g class="today">
                <line x1={todayX} x2={todayX} y1={L.axisH} y2={layout.height} />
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
                <g key={`${s.featureId}-${s.version}`} class={cls} opacity={dim(s.featureId)} onClick={onClick}>
                  <title>{s.tooltip}</title>
                  <circle cx={s.x} cy={s.y} r={5} />
                  {s.silent && <circle class="silent-mark" cx={s.x + 5} cy={s.y - 5} r={2.5} />}
                </g>
              ) : (
                <g key={`${s.featureId}-${s.version}`} class={cls} opacity={dim(s.featureId)} onClick={onClick}>
                  <title>{s.tooltip}</title>
                  <rect x={s.x - L.pillW / 2} y={s.y - L.pillH / 2} width={L.pillW} height={L.pillH} rx={9} />
                  <text x={s.x} y={s.y + 4} ref={fitText}>
                    {s.label}
                  </text>
                  {s.silent && (
                    <circle class="silent-mark" cx={s.x - L.pillW / 2 + 3} cy={s.y - L.pillH / 2 + 2} r={4} />
                  )}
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
                <text x={b.x} y={b.y + 4} ref={fitText}>
                  {fitLabel(`${b.release} · ${data.features.find((f) => f.id === b.featureId)?.short}`)}
                </text>
              </g>
            ))}
          </svg>
        </div>
        {!atEnd && (
          <div class="scroll-cue" aria-hidden="true">
            <span>scroll →</span>
          </div>
        )}
      </div>
      <a class="map-foot" href="#details">
        ↓ Details by {state.view === 'track' ? 'project' : 'release'} ·{' '}
        {filtering ? `${visible.size} of ${data.features.length}` : data.features.length} changes
      </a>
    </section>
  );
}
