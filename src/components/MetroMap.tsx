import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { isFiltering, matches } from '../model/filter';
import { fitLabel } from '../model/labels';
import { computeLayout, readingOrder, type Geometry, type MapLayout } from '../model/layout';
import { CATEGORIES, CATEGORY_LABEL } from '../model/stages';
import { useStore, toggled, type Store, type Zoom } from '../state/store';
import { selectFeature, useApp, type AppCtx } from './context';
import { MapDetails } from './MapDetails';
import { plainTitle } from '../model/hops';
import { FiltersControl, MigrateToggle, SearchBox, useNarrow } from './Toolbar';

/** Scroll the map so that a point of the layout sits near the top-left of the visible stations. */
function scrollMapTo(el: HTMLElement | null, g: Geometry, x: number, y: number, behavior: ScrollBehavior = 'smooth') {
  el?.scrollTo({ left: Math.max(0, x - 360), top: Math.max(0, y - g.axisH - 90), behavior });
}

/** Squeeze a pill label that would overflow its pill (font metrics differ per platform). */
function fitText(el: SVGTextElement | null, pillW: number) {
  if (!el) return;
  el.removeAttribute('textLength');
  if (el.getComputedTextLength() > pillW - 8) {
    el.setAttribute('textLength', String(pillW - 8));
    el.setAttribute('lengthAdjust', 'spacingAndGlyphs');
  }
}

// --- Full screen: history, so that Back and Esc close it --------------------------------------

/** Set when we pushed the #map history entry ourselves; a callback to run once it is popped. */
let afterClose: (() => void) | null = null;

export function openMapFull(store: Store) {
  // Full screen starts fresh: details open only for a station chosen there.
  store.set({ mapFull: true, selected: null });
  if (location.hash !== '#map') history.pushState({ evolutionMap: true }, '', '#map');
}

export function closeMapFull(store: Store, then?: () => void) {
  if (document.fullscreenElement) void document.exitFullscreen();
  store.set({ mapFull: false });
  if ((history.state as { evolutionMap?: boolean } | null)?.evolutionMap) {
    afterClose = then ?? null;
    history.back();
  } else {
    if (location.hash === '#map') history.replaceState(null, '', location.pathname + location.search);
    then?.();
  }
}

/** Close full screen when the reader goes Back past the #map entry. */
export function watchMapHistory(store: Store) {
  window.addEventListener('hashchange', () => {
    if (location.hash === '#map' && !store.get().mapFull) store.set({ mapFull: true });
  });
  window.addEventListener('popstate', () => {
    if (location.hash !== '#map' && store.get().mapFull) store.set({ mapFull: false });
    if (location.hash !== '#map' && afterClose) {
      const run = afterClose;
      afterClose = null;
      setTimeout(run, 0);
    }
  });
}

const STEPS: Zoom[] = [0.5, 0.75, 1];
const ZOOM_LABEL = (z: Zoom) => (z === 'fit' ? 'Fit' : `${Math.round(z * 100)}%`);

function useWindowWidth(): number {
  const [w, setW] = useState(window.innerWidth);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return w;
}

export function MetroMap() {
  const ctx = useApp();
  const { data, store } = ctx;
  const state = useStore(store, (s) => s);
  const full = state.mapFull;
  const narrow = useNarrow();
  const winW = useWindowWidth();
  const selected = state.selected;
  const detailFeature = full && selected ? data.features.find((f) => f.id === selected) : undefined;

  // Zoom: the inline map is always 100 %; in full screen Fit fits every release into the width left.
  const base = useMemo(() => computeLayout(data, state.collapsedTracks), [data, state.collapsedTracks]);
  const labelsW = narrow ? 112 : 200;
  // At Fit on a small window the panel would keep the history from fitting: it then lies over the map.
  const overlay = !!detailFeature && !narrow && state.zoom === 'fit' && (winW - 400 - labelsW - 24) / base.width < 0.33;
  const sideW = detailFeature && !narrow && !overlay ? 400 : 0;
  const avail = winW - sideW - labelsW - 24;
  const fitScale = useMemo(() => {
    // Width is not quite proportional to the scale (pills keep a minimum gap), so refine twice.
    const clamp = (x: number) => Math.min(1, Math.max(0.3, x));
    let fs = clamp(avail / base.width);
    for (let i = 0; i < 3; i++) {
      const w = computeLayout(data, state.collapsedTracks, fs, true).width;
      if (w <= avail) break;
      fs = clamp((fs * avail) / w);
    }
    return fs;
  }, [avail, base]);
  const scale = !full ? 1 : state.zoom === 'fit' ? fitScale : state.zoom;
  const asBars = full && state.zoom === 'fit';
  const layout: MapLayout = useMemo(
    () => (scale === 1 && !asBars ? base : computeLayout(data, state.collapsedTracks, scale, asBars || undefined)),
    [base, scale, asBars],
  );
  const g = layout.geom;
  // Levels smaller than Fit would only leave the window half empty, so they are left out.
  const steps = STEPS.filter((z) => (z as number) > fitScale + 0.02).map((z) => ({ z, s: z as number }));
  const levels = ([{ z: 'fit', s: fitScale }, ...steps] as { z: Zoom; s: number }[]).sort((a, b) => a.s - b.s);
  const levelIndex = Math.max(
    0,
    levels.findIndex((l) => l.z === state.zoom),
  );
  const zoomTo = (i: number) => store.set({ zoom: levels[Math.min(levels.length - 1, Math.max(0, i))].z });

  const filtering = isFiltering(state);
  const visible = useMemo(
    () => new Set(data.features.filter((f) => matches(f, state, data)).map((f) => f.id)),
    [data, state.query, state.hiddenGroups, state.hiddenCategories, state.migrateOnly],
  );
  const related = new Set(data.features.find((f) => f.id === selected)?.related ?? []);
  const dim = (id: string) => (filtering && !visible.has(id) ? 0.12 : 1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  // Bring the selected feature's stations into view on the map, too.
  useEffect(() => {
    if (!selected || state.focusTick === 0) return;
    const pts = layout.stations.filter((st) => st.featureId === selected);
    if (!pts.length) return;
    const last = pts[pts.length - 1];
    scrollMapTo(bodyRef.current, g, last.x, last.y);
  }, [state.focusTick]);
  // After a search or filter change, bring the earliest matching station into view.
  useEffect(() => {
    if (state.revealTick === 0) return;
    const hits = layout.stations.filter((st) => visible.has(st.featureId));
    if (!hits.length) return;
    const first = hits.reduce((a, b) => (b.x < a.x || (b.x === a.x && b.y < a.y) ? b : a));
    // Immediate, so that no other scroll can cut it short.
    scrollMapTo(bodyRef.current, g, first.x, first.y, 'auto');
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
  }, [layout.width, full, sideW]);

  // Full screen: lock the page behind, keep Tab inside, Esc closes, ← / → step through changes.
  const wasFull = useRef(full);
  useEffect(() => {
    if (!full) {
      if (wasFull.current) openerRef.current?.focus();
      wasFull.current = false;
      return;
    }
    wasFull.current = true;
    document.body.style.overflow = 'hidden';
    sectionRef.current?.querySelector<HTMLElement>('.map-bar .bar-close')?.focus();
    const order = readingOrder(layout, (id) => !filtering || visible.has(id));
    const onKey = (e: KeyboardEvent) => {
      // Typing, or moving between stations (the map handles its own arrows): leave the keys alone.
      const typing =
        (e.target as Element).matches?.('input, textarea') || !!(e.target as Element).closest?.('.station');
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMapFull(store);
      } else if (e.key === 'Tab') {
        const focusables = [
          ...(sectionRef.current?.querySelectorAll<HTMLElement>('button, input, a[href], [tabindex="0"]') ?? []),
        ].filter((el) => el.offsetParent !== null || el instanceof SVGElement);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      } else if (!typing && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && store.get().selected) {
        const i = order.indexOf(store.get().selected!);
        const next = order[i + (e.key === 'ArrowRight' ? 1 : -1)];
        if (next) {
          e.preventDefault();
          store.set({ selected: next });
          const pt = layout.stations.find((s) => s.featureId === next);
          if (pt) scrollMapTo(bodyRef.current, g, pt.x, pt.y);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [full, layout, filtering, visible]);

  const [legendOpen, setLegendOpen] = useState(false);
  const [tip, setTip] = useState<{ x: number; y: number; text: string } | null>(null);
  const showTip = (x: number, y: number, text: string) => {
    const el = bodyRef.current;
    if (!el || !g.bars) return;
    setTip({ x: labelsW + x - el.scrollLeft + g.pillW / 2 + 8, y: y - el.scrollTop - 12, text });
  };
  const today = new Date().toISOString().slice(0, 10);
  const todayX = layout.xOfDate(today);
  const canBrowserFull = typeof document !== 'undefined' && document.fullscreenEnabled;
  // Below 100 % the axis has room only for short labels.
  const compact = g.bars || g.scale < 0.9;
  const label = (text: string) => (Number.isFinite(g.labelChars) ? fitLabel(text, g.labelChars) : text);

  return (
    <section
      ref={sectionRef}
      class={`map ${full ? 'map--full' : ''} ${g.bars ? 'bars' : ''}`}
      aria-label={full ? 'Java evolution map, full screen' : 'Java evolution map'}
      role={full ? 'dialog' : undefined}
      aria-modal={full ? true : undefined}
    >
      {full && (
        <div class="map-bar">
          <b class="bar-title">Java evolution map</b>
          <div class="bar-search">
            <SearchBox placeholder="Search: records, JEP 444…" />
          </div>
          <FiltersControl narrow={narrow} />
          {!narrow && <MigrateToggle />}
          <button class="text-btn bar-legend" aria-expanded={legendOpen} onClick={() => setLegendOpen(!legendOpen)}>
            Legend {legendOpen ? '▴' : '▾'}
          </button>
          <span class="bar-break" />
          <div class="zoom" role="group" aria-label="Zoom">
            <button aria-label="Zoom out" disabled={levelIndex === 0} onClick={() => zoomTo(levelIndex - 1)}>
              −
            </button>
            {levels.map((l) => (
              <button
                key={String(l.z)}
                class={l.z === state.zoom ? 'on' : ''}
                aria-pressed={l.z === state.zoom}
                onClick={() => store.set({ zoom: l.z })}
              >
                {ZOOM_LABEL(l.z)}
              </button>
            ))}
            <button
              aria-label="Zoom in"
              disabled={levelIndex === levels.length - 1}
              onClick={() => zoomTo(levelIndex + 1)}
            >
              +
            </button>
          </div>
          {canBrowserFull && (
            <button
              class="control icon"
              aria-label="Browser full screen"
              title="Browser full screen"
              onClick={() =>
                document.fullscreenElement
                  ? void document.exitFullscreen()
                  : void sectionRef.current?.requestFullscreen()
              }
            >
              ⛶
            </button>
          )}
          <button class="control bar-close" onClick={() => closeMapFull(store)}>
            ✕ Close <span class="kbd">Esc</span>
          </button>
        </div>
      )}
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
        <span class="legend-hint">
          {g.bars ? 'Hover a mark for its name · click for details' : 'Click a station for details'}
        </span>
        {!full && (
          <>
            <button
              class="text-btn legend-toggle"
              aria-expanded={legendOpen}
              onClick={() => setLegendOpen(!legendOpen)}
            >
              Legend {legendOpen ? '▴' : '▾'}
            </button>
            <button ref={openerRef} class="control control-sm" onClick={() => openMapFull(store)}>
              ⤢ Full screen
            </button>
          </>
        )}
      </div>
      <div class="map-main">
        <div class="map-frame">
          <div
            class="map-body"
            ref={bodyRef}
            style={{ gridTemplateColumns: `var(--labels-w) ${layout.width}px` }}
            onScroll={() => tip && setTip(null)}
          >
            <div class="map-corner" />
            <svg class="map-axis" width={layout.width} height={g.axisH} aria-hidden="true">
              <defs>
                <pattern
                  id="axis-hatch"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <line class="hatch-line" x1="0" y1="0" x2="0" y2="8" />
                </pattern>
              </defs>
              {layout.breaks.map((b) =>
                compact ? (
                  <g key={`br${b.from}`} class="axis-break">
                    <text x={(b.x1 + b.x2) / 2} y={16}>
                      {b.label.replace('≈ ', '≈').replace(' years', 'y')}
                    </text>
                  </g>
                ) : (
                  <g key={`br${b.from}`} class="axis-break">
                    <text x={(b.x1 + b.x2) / 2} y={20}>
                      {b.label.split(' ').slice(0, 2).join(' ')}
                    </text>
                    <text x={(b.x1 + b.x2) / 2} y={34}>
                      {b.label.split(' ').slice(2).join(' ')}
                    </text>
                  </g>
                ),
              )}
              {layout.columns.map((c) =>
                c.lts ? (
                  <rect
                    key={`lts${c.version}`}
                    class="lts-band"
                    x={c.x - (g.pillW + 6) / 2}
                    y={0}
                    width={g.pillW + 6}
                    height={g.axisH}
                  />
                ) : null,
              )}
              {layout.columns.map((c) => (
                <g key={`ax${c.version}`} class={`axis ${c.upcoming ? 'upcoming' : ''}`}>
                  <line class="col-line" x1={c.x} x2={c.x} y1={g.axisH - 8} y2={g.axisH} />
                  <text class="axis-version" x={c.x} y={g.bars ? 16 : 20}>
                    {c.version}
                  </text>
                  <text class="axis-meta" x={c.x} y={g.bars ? 30 : 36}>
                    {g.bars
                      ? c.lts
                        ? 'LTS'
                        : ''
                      : compact
                        ? c.lts
                          ? 'LTS'
                          : c.ga.slice(0, 4)
                        : `${c.lts ? 'LTS · ' : ''}${c.ga.slice(0, 7)}`}
                  </text>
                </g>
              ))}
              {todayX < layout.width && (
                <g class="today">
                  <line x1={todayX} x2={todayX} y1={g.axisH - 14} y2={g.axisH} />
                  {!g.bars && (
                    <text x={todayX + 4} y={g.axisH - 4}>
                      Today
                    </text>
                  )}
                </g>
              )}
            </svg>
            {/* Stations come before the line names in the DOM, so Tab reaches the map first; the grid places them. */}
            <svg
              class="map-stations"
              width={layout.width}
              height={layout.height - g.axisH}
              viewBox={`0 ${g.axisH} ${layout.width} ${layout.height - g.axisH}`}
              role="group"
              aria-label="Map stations – Tab here, arrow keys to move, Enter to open"
              tabIndex={0}
              onFocus={(e) => {
                if (e.target !== e.currentTarget) return;
                // Enter the map at the selected station, else at the first one in view.
                const svg = e.currentTarget as SVGSVGElement;
                const body = bodyRef.current!.getBoundingClientRect();
                const all = [...svg.querySelectorAll<SVGGElement>('.station')];
                const pick =
                  all.find((el) => el.classList.contains('selected')) ??
                  all.find((el) => {
                    const r = el.getBoundingClientRect();
                    return (
                      r.left >= body.left + labelsW &&
                      r.right <= body.right &&
                      r.top >= body.top &&
                      r.bottom <= body.bottom
                    );
                  }) ??
                  all[0];
                pick?.focus();
              }}
              onKeyDown={(e) => {
                const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
                if (!keys.includes(e.key)) return;
                const all = [...(e.currentTarget as SVGSVGElement).querySelectorAll<SVGGElement>('.station')];
                const i = all.indexOf((e.target as Element).closest('.station') as SVGGElement);
                const next =
                  e.key === 'Home'
                    ? 0
                    : e.key === 'End'
                      ? all.length - 1
                      : i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1);
                if (next < 0 || next >= all.length) return;
                e.preventDefault();
                e.stopPropagation();
                all[next].focus();
              }}
            >
              {layout.columns.map((c) =>
                c.lts ? (
                  <rect
                    key={`lts${c.version}`}
                    class="lts-band"
                    x={c.x - (g.pillW + 6) / 2}
                    y={0}
                    width={g.pillW + 6}
                    height={layout.height}
                  />
                ) : null,
              )}
              {layout.breaks.map((b) => (
                <g key={`brb${b.from}`} class="axis-break">
                  <rect x={b.x1} y={g.axisH} width={Math.max(0, b.x2 - b.x1)} height={layout.height - g.axisH} />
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
                  y1={g.axisH}
                  y2={layout.height}
                />
              ))}
              {todayX < layout.width && (
                <g class="today">
                  <line x1={todayX} x2={todayX} y1={g.axisH} y2={layout.height} />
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
              {layout.stations.map((s) => (
                <Station
                  key={`${s.featureId}-${s.version}`}
                  ctx={ctx}
                  s={s}
                  g={g}
                  cls={`station cat-${s.category} ${s.tentative ? 'tentative' : ''} ${s.featureId === selected ? 'selected' : ''} ${related.has(s.featureId) ? 'related' : ''}`}
                  opacity={dim(s.featureId)}
                  text={label(s.label)}
                  onTip={showTip}
                  onTipEnd={() => setTip(null)}
                />
              ))}
              {layout.backports.map((b) => {
                const f = data.features.find((x) => x.id === b.featureId);
                return (
                  <g
                    key={`bp${b.featureId}${b.release}`}
                    class={`station backport ${b.featureId === selected ? 'selected' : ''}`}
                    opacity={dim(b.featureId)}
                    tabIndex={-1}
                    role="button"
                    aria-label={`${f ? plainTitle(f) : ''} → ${b.release} (${b.date})`}
                    onClick={() => selectFeature(ctx, b.featureId)}
                    onKeyDown={(e) =>
                      (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), selectFeature(ctx, b.featureId))
                    }
                    onFocus={() => showTip(b.x, b.y, `${f ? plainTitle(f) : ''} → ${b.release} (${b.date})`)}
                    onBlur={() => setTip(null)}
                    onMouseEnter={() => showTip(b.x, b.y, `${f ? plainTitle(f) : ''} → ${b.release} (${b.date})`)}
                    onMouseLeave={() => setTip(null)}
                  >
                    <title>{`${f?.title} → ${b.release} (${b.date})`}</title>
                    <rect
                      x={b.x - g.pillW / 2}
                      y={b.y - g.pillH / 2}
                      width={g.pillW}
                      height={g.pillH}
                      rx={g.pillH / 2}
                    />
                    {!g.bars && (
                      <text x={b.x} y={b.y + 4} ref={(el) => fitText(el, g.pillW)}>
                        {fitLabel(`${b.release} · ${f?.short}`, Math.min(16, g.labelChars))}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
            <div class="map-labels" style={{ height: `${layout.height - g.axisH}px` }}>
              {layout.rows.map((r) =>
                r.kind === 'track' ? (
                  <button
                    key={r.id}
                    class={`row-label track ${r.collapsed ? 'collapsed' : ''}`}
                    style={{ top: `${r.y - g.axisH}px`, height: `${r.h}px` }}
                    title={data.tracks.find((t) => t.id === r.id)?.why}
                    onClick={() => store.set((s) => ({ collapsedTracks: toggled(s.collapsedTracks, r.id) }))}
                  >
                    <span class="caret">{r.collapsed ? '▸' : '▾'}</span> {r.title}
                  </button>
                ) : (
                  <div
                    key={r.id}
                    class={`row-label ${r.kind}`}
                    style={{ top: `${r.y - g.axisH}px`, height: `${r.h}px` }}
                  >
                    {r.title}
                  </div>
                ),
              )}
            </div>
          </div>
          {tip && (
            <div class="map-tip" role="tooltip" style={{ left: `${tip.x}px`, top: `${tip.y}px` }}>
              {tip.text}
            </div>
          )}
          {!atEnd && (
            <div class="scroll-cue" aria-hidden="true">
              <span>scroll →</span>
            </div>
          )}
        </div>
        {detailFeature && (
          <MapDetails
            f={detailFeature}
            onClose={() => store.set({ selected: null })}
            onOpenInList={() => closeMapFull(store, () => selectFeature(ctx, detailFeature.id))}
            overlay={overlay}
          />
        )}
      </div>
      {!full && (
        <a class="map-foot" href="#details">
          ↓ Details by {state.view === 'track' ? 'project' : 'release'} ·{' '}
          {filtering ? `${visible.size} of ${data.features.length}` : data.features.length} changes
        </a>
      )}
    </section>
  );
}

interface StationProps {
  ctx: AppCtx;
  s: MapLayout['stations'][number];
  g: Geometry;
  cls: string;
  opacity: number;
  text: string;
  onTip: (x: number, y: number, text: string) => void;
  onTipEnd: () => void;
}

/** One station: a named pill, or a bar when zoomed out. Reached with the arrow keys (roving focus). */
function Station({ ctx, s, g, cls, opacity, text, onTip, onTipEnd }: StationProps) {
  const select = () => selectFeature(ctx, s.featureId, s.version);
  const common = {
    class: cls,
    opacity,
    tabIndex: -1,
    role: 'button' as const,
    'aria-label': s.tooltip,
    onClick: select,
    onKeyDown: (e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), select()),
    onFocus: () => onTip(s.x, s.y, s.tooltip),
    onBlur: onTipEnd,
    onMouseEnter: () => onTip(s.x, s.y, s.tooltip),
    onMouseLeave: onTipEnd,
  };
  if (s.dot) {
    return (
      <g {...common}>
        <title>{s.tooltip}</title>
        <circle cx={s.x} cy={s.y} r={g.bars ? 3.5 : 5} />
        {s.silent && <circle class="silent-mark" cx={s.x + 5} cy={s.y - 5} r={2.5} />}
      </g>
    );
  }
  const left = s.x - g.pillW / 2;
  const top = s.y - g.pillH / 2;
  return (
    <g {...common}>
      <title>{s.tooltip}</title>
      {/* Deprecated / removed stations have square corners: a cue that does not rely on colour. */}
      <rect
        x={left}
        y={top}
        width={g.pillW}
        height={g.pillH}
        rx={s.category === 'removal' ? (g.bars ? 1.5 : 3) : g.pillH / 2}
      />
      {!g.bars && (
        <text x={s.x} y={s.y + 4} ref={(el) => fitText(el, g.pillW)}>
          {text}
        </text>
      )}
      {s.silent && <circle class="silent-mark" cx={left - 1} cy={top} r={g.bars ? 2.5 : 4} />}
    </g>
  );
}
