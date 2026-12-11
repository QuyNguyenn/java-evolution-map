/**
 * Pure layout of the metro map. Nothing here is hand-placed: x comes from GA
 * dates, y from track order and how many stations share a (track, version).
 * Adding a version or a feature therefore needs no layout change.
 */
import { plainTitle } from './hops';
import { categoryOf, stageAt, versionsOf, type Category, isSilentChange, STATUS_LABEL } from './stages';
import type { Dataset } from './types';

export const L = {
  pxPerMonth: 16,
  axisH: 52,
  pillW: 90,
  pillH: 18,
  pillGap: 4,
  rowPad: 9,
  collapsedH: 26,
  groupGapH: 26,
  lanePad: 14,
  /** Width of a shortened stretch of the time axis (about nine months). */
  breakW: 144,
} as const;

/** Releases further apart than this are drawn closer together, with a labelled break on the axis. */
export const BREAK_AFTER_MONTHS = 12;

/** A shortened stretch of the time axis between two releases. */
export interface AxisBreak {
  from: number;
  to: number;
  /** Band drawn between the two columns' stations. */
  x1: number;
  x2: number;
  /** Real length, e.g. "≈ 3.5 years". */
  label: string;
}

export interface Column {
  version: number;
  x: number;
  lts: boolean;
  upcoming: boolean;
  ga: string;
}
export interface Row {
  kind: 'group' | 'track' | 'backports';
  id: string;
  title: string;
  y: number;
  h: number;
  collapsed?: boolean;
}
export interface Station {
  featureId: string;
  version: number;
  track: string;
  x: number; // centre
  y: number; // centre
  category: Category;
  tentative: boolean;
  label: string;
  tooltip: string;
  dot: boolean;
  /** Behaviour or default change: drawn with an extra marker. */
  silent: boolean;
}
export interface Link {
  featureId: string;
  points: [number, number][];
}
export interface BackportMark {
  featureId: string;
  release: string;
  date: string;
  x: number;
  y: number;
}
export interface MapLayout {
  width: number;
  height: number;
  columns: Column[];
  rows: Row[];
  stations: Station[];
  links: Link[];
  backports: BackportMark[];
  breaks: AxisBreak[];
  xOfDate: (iso: string) => number;
  /** Sizes used for this layout (they depend on the zoom). */
  geom: Geometry;
}

/** Below this zoom (and always at Fit), stations are drawn as unnamed bars. */
export const BAR_SCALE = 0.5;

export interface Geometry {
  scale: number;
  pxPerMonth: number;
  axisH: number;
  pillW: number;
  pillH: number;
  pillGap: number;
  rowPad: number;
  collapsedH: number;
  groupGapH: number;
  lanePad: number;
  breakW: number;
  /** Stations drawn as bars without names. */
  bars: boolean;
  /** Longest station label that fits its pill at this zoom. */
  labelChars: number;
}

/** Map sizes at a zoom level (1 = 100 %). Everything horizontal scales; heights shrink only for bars. */
export function geometry(scale = 1, bars = scale < BAR_SCALE): Geometry {
  const pillW = Math.round(L.pillW * scale);
  return {
    scale,
    pxPerMonth: L.pxPerMonth * scale,
    axisH: bars ? 40 : L.axisH,
    pillW,
    pillH: bars ? 9 : L.pillH,
    pillGap: bars ? 3 : L.pillGap,
    rowPad: bars ? 5 : L.rowPad,
    collapsedH: bars ? 16 : L.collapsedH,
    groupGapH: bars ? 20 : L.groupGapH,
    lanePad: bars ? 6 : L.lanePad,
    breakW: L.breakW * scale,
    bars,
    labelChars: scale >= 1 ? Infinity : Math.max(3, Math.floor((pillW - 8) / 6)),
  };
}

const MONTH_MS = 1000 * 60 * 60 * 24 * 30.4375;

export function computeLayout(
  data: Dataset,
  collapsedTracks: ReadonlySet<string>,
  scale = 1,
  bars = scale < BAR_SCALE,
): MapLayout {
  const g = geometry(scale, bars);
  const versions = [...data.versions].sort((a, b) => a.id - b.id);
  const start = Date.parse(versions[0].ga) - 4 * MONTH_MS;
  const end = Date.parse(versions[versions.length - 1].ga) + 5 * MONTH_MS;
  // The axis is piecewise linear between release dates: proportional to time, except that a
  // stretch longer than BREAK_AFTER_MONTHS is drawn g.breakW wide and marked as a break.
  const knots: { t: number; x: number }[] = [{ t: start, x: 0 }];
  const longGaps: { from: number; to: number; months: number }[] = [];
  let kx = 4 * g.pxPerMonth;
  knots.push({ t: Date.parse(versions[0].ga), x: kx });
  for (let i = 1; i < versions.length; i++) {
    const months = (Date.parse(versions[i].ga) - Date.parse(versions[i - 1].ga)) / MONTH_MS;
    const long = months > BREAK_AFTER_MONTHS;
    kx += long ? g.breakW : months * g.pxPerMonth;
    knots.push({ t: Date.parse(versions[i].ga), x: kx });
    if (long) longGaps.push({ from: versions[i - 1].id, to: versions[i].id, months });
  }
  const xOfTime = (t: number) => {
    const last = knots[knots.length - 1];
    if (t >= last.t) return last.x + ((t - last.t) / MONTH_MS) * g.pxPerMonth;
    const i = Math.max(
      1,
      knots.findIndex((k) => k.t > t),
    );
    const a = knots[i - 1];
    const b = knots[i];
    return a.x + ((t - a.t) / (b.t - a.t)) * (b.x - a.x);
  };
  const xOfDate = (iso: string) => Math.round(xOfTime(Date.parse(iso)));
  const width = Math.round(xOfTime(end));
  const columns: Column[] = versions.map((v) => ({
    version: v.id,
    x: xOfDate(v.ga),
    lts: v.lts,
    upcoming: v.status === 'upcoming',
    ga: v.ga,
  }));
  // Keep columns at least one station apart: planned GA dates (day 01 of the month) can sit
  // closer than six months to the previous release, which would make stations overlap.
  for (let i = 1; i < columns.length; i++) {
    columns[i].x = Math.max(columns[i].x, columns[i - 1].x + g.pillW + 6);
  }
  const colX = new Map(columns.map((c) => [c.version, c.x]));
  const breaks: AxisBreak[] = longGaps.map((gap) => ({
    from: gap.from,
    to: gap.to,
    x1: colX.get(gap.from)! + g.pillW / 2 + 6,
    x2: colX.get(gap.to)! - g.pillW / 2 - 6,
    label: `≈ ${Math.round(gap.months / 6) / 2} years`,
  }));

  const rows: Row[] = [];
  const stations: Station[] = [];
  const links: Link[] = [];
  let y = g.axisH;

  for (const group of data.groups) {
    rows.push({ kind: 'group', id: group.id, title: group.title, y, h: g.groupGapH });
    y += g.groupGapH;
    for (const track of data.tracks.filter((t) => t.group === group.id)) {
      const collapsed = collapsedTracks.has(track.id);
      const features = data.features.filter((f) => f.track === track.id);
      // Each feature keeps ONE lane across all its versions (so its stages read as a straight line).
      // Lanes are packed greedily by horizontal extent, like interval scheduling.
      const laneEnds: number[] = [];
      const placed: { f: (typeof features)[number]; v: number; slot: number }[] = [];
      const byStart = [...features].sort((a, b) => versionsOf(a)[0] - versionsOf(b)[0]);
      for (const f of byStart) {
        const vs = versionsOf(f);
        const left = colX.get(vs[0])! - g.pillW / 2;
        const right = colX.get(vs[vs.length - 1])! + g.pillW / 2;
        let slot = laneEnds.findIndex((end) => end + 6 <= left);
        if (slot === -1) slot = laneEnds.length;
        laneEnds[slot] = right;
        for (const v of vs) placed.push({ f, v, slot });
      }
      const depth = Math.max(1, laneEnds.length);
      const h = collapsed ? g.collapsedH : depth * (g.pillH + g.pillGap) - g.pillGap + 2 * g.rowPad;
      rows.push({ kind: 'track', id: track.id, title: track.title, y, h, collapsed });

      const centres = new Map<string, [number, number][]>();
      for (const { f, v, slot } of placed) {
        const st = stageAt(f, v)!;
        const cx = colX.get(v)!;
        const cy = collapsed ? y + h / 2 : y + g.rowPad + slot * (g.pillH + g.pillGap) + g.pillH / 2;
        stations.push({
          featureId: f.id,
          version: v,
          track: track.id,
          x: cx,
          y: cy,
          category: categoryOf(st.status),
          tentative: f.stages.some((s) => s.version === v && s.tentative),
          label: f.short,
          tooltip: `${plainTitle(f)} · Java ${v} · ${STATUS_LABEL[st.status]}${st.jep ? ` · JEP ${st.jep}` : ''}${st.note ? ` · ${st.note}` : ''}`,
          dot: collapsed,
          silent: isSilentChange(st.status),
        });
        const list = centres.get(f.id) ?? [];
        list.push([cx, cy]);
        centres.set(f.id, list);
      }
      for (const [featureId, pts] of centres) if (pts.length > 1) links.push({ featureId, points: pts });
      y += h;
    }
  }

  // Java 8 update lane: features back-ported to 8uXX, placed at the update's date.
  const marks = data.features.flatMap((f) => (f.backports ?? []).map((b) => ({ f, b })));
  const backports: BackportMark[] = [];
  if (marks.length) {
    rows.push({ kind: 'group', id: 'updates', title: 'Java 8 updates', y, h: g.groupGapH });
    y += g.groupGapH;
    const laneH = 2 * (g.pillH + g.pillGap) + 2 * g.lanePad;
    rows.push({ kind: 'backports', id: 'java8-updates', title: 'Backported to Java 8', y, h: laneH });
    marks
      .sort((a, b) => a.b.date.localeCompare(b.b.date))
      .forEach(({ f, b }, i) => {
        backports.push({
          featureId: f.id,
          release: b.release,
          date: b.date,
          x: xOfDate(b.date),
          y: y + g.lanePad + (i % 2) * (g.pillH + g.pillGap) + g.pillH / 2,
        });
      });
    y += laneH;
  }

  const fullWidth = Math.max(width, columns[columns.length - 1].x + g.pillW);
  return { width: fullWidth, height: y + 12, columns, rows, stations, links, backports, breaks, xOfDate, geom: g };
}

/**
 * Changes in reading order: line by line as drawn, and along each line by the time of its first
 * station (then by lane). Used to step to the previous / next change.
 */
export function readingOrder(layout: MapLayout, keep: (featureId: string) => boolean = () => true): string[] {
  const trackIndex = new Map(layout.rows.filter((r) => r.kind === 'track').map((r, i) => [r.id, i]));
  const first = new Map<string, { t: number; x: number; y: number }>();
  for (const s of layout.stations) {
    const cur = first.get(s.featureId);
    if (!cur || s.x < cur.x) first.set(s.featureId, { t: trackIndex.get(s.track) ?? 0, x: s.x, y: s.y });
  }
  return [...first.entries()]
    .filter(([id]) => keep(id))
    .sort(([, a], [, b]) => a.t - b.t || a.x - b.x || a.y - b.y)
    .map(([id]) => id);
}
