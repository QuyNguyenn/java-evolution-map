import { matches } from '../model/filter';
import type { Feature, Version } from '../model/types';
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
                {v.status === 'upcoming' && <span class="upcoming-tag">dự kiến</span>}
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
                {v.lts && prevLts && <HopSummary from={prevLts} to={v} features={visible} />}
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

/** Derived summary of an LTS-to-LTS hop: what you gain and what you must fix. No hand-written content. */
function HopSummary({ from, to, features }: { from: Version; to: Version; features: Feature[] }) {
  const ctx = useApp();
  const inHop = (f: Feature) => (f.migration.at ?? []).some((v) => v > from.id && v <= to.id);
  const gains = features.filter(
    (f) =>
      f.migration.impact === 'aware' &&
      f.stages.some((s) => s.version > from.id && s.version <= to.id && s.status === 'final'),
  );
  const fixes = features.filter((f) => f.migration.impact === 'adjust' && inHop(f));
  const chip = (f: Feature) => (
    <button key={f.id} class="link-chip" title={f.summary} onClick={() => selectFeature(ctx, f.id)}>
      {f.short}
    </button>
  );
  return (
    <div class="hop">
      <div class="hop-title">
        Chặng Java {from.id} → {to.id}
      </div>
      <div class="hop-col">
        <b>Nhận được ({gains.length})</b>
        <div>{gains.map((f) => chip(f))}</div>
      </div>
      <div class="hop-col">
        <b>⚠ Phải điều chỉnh ({fixes.length})</b>
        <div>{fixes.map((f) => chip(f))}</div>
      </div>
    </div>
  );
}
