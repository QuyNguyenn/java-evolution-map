import { matches } from '../model/filter';
import { byPriority, hopsOf, plainTitle } from '../model/hops';
import { PRIORITY_LABEL } from '../model/labels';
import type { Feature } from '../model/types';
import { useStore } from '../state/store';
import { selectFeature, useApp } from './context';
import { Disclosure } from './Disclosure';
import { FeatureItem } from './FeatureItem';

/** Accordion: Version → Track → Feature. Reads the map vertically, one release at a time. */
export function VersionView() {
  const { data, store } = useApp();
  const state = useStore(store, (s) => s);
  const visible = data.features.filter((f) => matches(f, state, data));
  const versions = [...data.versions].sort((a, b) => a.id - b.id);
  if (state.migrateOnly) return <HopView visible={visible} />;

  return (
    <div class="accordion">
      {versions.map((v, i) => {
        const fs = visible.filter((f) => f.stages.some((s) => s.version === v.id));
        const prevLts = [...versions.slice(0, i)].reverse().find((x) => x.lts);
        if (!fs.length && !(v.lts && prevLts)) return null;
        const adjust = fs.filter((f) => f.migration.at?.includes(v.id)).length;
        return (
          <Disclosure
            key={v.id}
            nodeKey={`v:${v.id}`}
            level={1}
            header={
              <>
                Java {v.id}
                {v.lts && <span class="lts-tag">LTS</span>}
                {v.status === 'upcoming' && <span class="upcoming-tag">upcoming</span>}
                <span class="muted">
                  {' '}
                  · {v.ga} · class file {v.classFile}
                </span>
                <span class="count">{fs.length}</span>
                {adjust > 0 && <span class="impact-count">⚠ {adjust}</span>}
              </>
            }
          >
            {() => (
              <>
                <p class="track-why">{v.highlights}</p>
                {v.lts && prevLts && <HopSummary from={prevLts.id} to={v.id} />}
                {data.tracks.map((t) => {
                  const inTrack = fs.filter((f) => f.track === t.id);
                  if (!inTrack.length) return null;
                  return (
                    <div key={t.id} class="version-track">
                      <h4>{t.title}</h4>
                      {inTrack.map((f) => (
                        <FeatureItem key={f.id} f={f} version={v.id} nodeKey={`vf:${v.id}:${f.id}`} />
                      ))}
                    </div>
                  );
                })}
              </>
            )}
          </Disclosure>
        );
      })}
    </div>
  );
}

/** Migration view: adjustments grouped by the LTS upgrade where they are due, most urgent first. */
function HopView({ visible }: { visible: Feature[] }) {
  const { data } = useApp();
  const versions = [...data.versions].sort((a, b) => a.id - b.id);
  const hops = hopsOf(versions, visible);
  return (
    <div class="accordion">
      {hops.map((hop) => (
        <Disclosure
          key={hop.key}
          id={`hop-${hop.to ?? 'later'}`}
          nodeKey={hop.key}
          level={1}
          header={
            <>
              {hop.label}
              {hop.to !== null && <span class="lts-tag">LTS</span>}
              {hop.adjust.length > 0 ? (
                <span class="impact-count">⚠ {hop.adjust.length}</span>
              ) : (
                <span class="count">0</span>
              )}
            </>
          }
        >
          {() => (
            <>
              {hop.to !== null && <HopSummary from={hop.from} to={hop.to} countsOnly />}
              {hop.adjust.length === 0 && (
                <p class="track-why">Nothing to change in this hop for the current search.</p>
              )}
              {(['high', 'medium', 'low'] as const).map((prio) => {
                const entries = hop.adjust.filter((e) => e.feature.migration.priority === prio);
                if (!entries.length) return null;
                return (
                  <div key={prio} class="version-track">
                    <h4>{PRIORITY_LABEL[prio]} priority</h4>
                    {entries.map((e) => (
                      <FeatureItem
                        key={e.feature.id}
                        f={e.feature}
                        versions={e.at}
                        nodeKey={`hf:${hop.key}:${e.feature.id}`}
                      />
                    ))}
                  </div>
                );
              })}
            </>
          )}
        </Disclosure>
      ))}
    </div>
  );
}

/**
 * Derived summary of an LTS-to-LTS hop: what you gain and what you must fix. It always counts from all
 * changes, whatever the search and filters, so it stays true in the migration view.
 */
/** `countsOnly`: the adjustments are listed right below (migration view), so only their numbers are given here. */
function HopSummary({ from, to, countsOnly }: { from: number; to: number; countsOnly?: boolean }) {
  const ctx = useApp();
  const all = ctx.data.features;
  const inHop = (v: number) => v > from && v <= to;
  const gains = all
    .filter((f) => f.migration.impact === 'aware' && f.stages.some((s) => inHop(s.version) && s.status === 'final'))
    .sort((a, b) => plainTitle(a).localeCompare(plainTitle(b)));
  const fixes = all
    .filter((f) => f.migration.impact === 'adjust' && (f.migration.at ?? []).some(inHop))
    .sort(byPriority);
  // The release inside this hop to go to: where the adjustment is due, else where it became final.
  const versionIn = (f: Feature) =>
    (f.migration.at ?? []).find(inHop) ??
    f.stages.find((s) => inHop(s.version) && s.status === 'final')?.version ??
    f.stages.find((s) => inHop(s.version))?.version;
  const chip = (f: Feature, prio?: boolean) => (
    <button
      key={f.id}
      class={`link-chip ${prio ? `prio-${f.migration.priority}` : ''}`}
      title={f.summary}
      aria-label={prio ? `${plainTitle(f)}, ${f.migration.priority} priority` : plainTitle(f)}
      onClick={() => selectFeature(ctx, f.id, versionIn(f))}
    >
      {prio && f.migration.priority === 'high' && <span class="prio-mark">!</span>}
      {plainTitle(f)}
    </button>
  );
  return (
    <div class="hop">
      <div class="hop-title">
        Hop Java {from} → {to}
      </div>
      <div class="hop-col">
        <b>You gain ({gains.length})</b>
        <div>{gains.map((f) => chip(f))}</div>
      </div>
      <div class="hop-col">
        <b>⚠ You must adjust ({fixes.length})</b>
        {countsOnly ? (
          <p class="hop-counts">
            Listed below, most urgent first:{' '}
            {(['high', 'medium', 'low'] as const)
              .map((p) => [p, fixes.filter((f) => f.migration.priority === p).length] as const)
              .filter(([, n]) => n > 0)
              .map(([p, n]) => `${n} ${p}`)
              .join(' · ')}
            .
          </p>
        ) : (
          <div>{fixes.map((f) => chip(f, true))}</div>
        )}
        {!countsOnly && fixes.some((f) => f.migration.priority === 'high') && (
          <p class="hop-note">
            <span class="prio-mark">!</span> high priority, listed first
          </p>
        )}
      </div>
    </div>
  );
}
