import { useEffect, useRef } from 'preact/hooks';
import { PRIORITY_LABEL, SCOPE_LABEL } from '../model/labels';
import { categoryOf, jepUrl, stageAt, STATUS_LABEL } from '../model/stages';
import type { Feature } from '../model/types';
import { useStore } from '../state/store';
import { selectFeature, useApp } from './context';
import { Disclosure } from './Disclosure';

export function StageChip({ f, version }: { f: Feature; version: number }) {
  const st = stageAt(f, version);
  if (!st) return null;
  return <span class={`chip cat-${categoryOf(st.status)}`}>{`${version} · ${STATUS_LABEL[st.status]}`}</span>;
}

export function ImpactBadge({ f, version }: { f: Feature; version?: number }) {
  if (f.migration.impact !== 'adjust') return null;
  if (version !== undefined && !f.migration.at?.includes(version)) return null;
  return (
    <span class={`impact prio-${f.migration.priority}`} title="Needs adjustment when migrating">
      ⚠ {SCOPE_LABEL[f.migration.scope!]}
    </span>
  );
}

/** Accordion node for one feature. `version` narrows the header chip to one release (version view). */
export function FeatureItem({
  f,
  nodeKey,
  version,
  versions,
}: {
  f: Feature;
  nodeKey: string;
  version?: number;
  /** Releases to show as chips (migration view: where the adjustment is due in this hop). */
  versions?: number[];
}) {
  const ctx = useApp();
  const { store } = ctx;
  const selected = useStore(store, (s) => s.selected === f.id);
  const focusTick = useStore(store, (s) => s.focusTick);
  // Only the place a navigation went to is highlighted and scrolled to (a change can be listed in several releases).
  const target = useStore(store, (s) => s.focusKey === nodeKey || (s.focusKey === null && s.selected === f.id));
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (selected && target && focusTick > 0) ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [focusTick]);

  const chips = versions ?? (version !== undefined ? [version] : [...new Set(f.stages.map((s) => s.version))]);
  const badgeVersion = versions ? versions[0] : version;
  return (
    <div ref={ref} class="feature-anchor">
      <Disclosure
        nodeKey={nodeKey}
        level={3}
        highlight={selected && target}
        header={
          <span class="feature-header">
            <span class="feature-title" dangerouslySetInnerHTML={{ __html: f.html.title }} />
            <span class="chips">
              {chips.map((v) => (
                <StageChip key={v} f={f} version={v} />
              ))}
            </span>
            <ImpactBadge f={f} version={badgeVersion} />
          </span>
        }
      >
        {() => <FeatureDetail f={f} />}
      </Disclosure>
    </div>
  );
}

export function FeatureDetail({ f }: { f: Feature }) {
  const ctx = useApp();
  const m = f.migration;
  return (
    <div class="feature-detail">
      <p class="summary" dangerouslySetInnerHTML={{ __html: f.html.summary }} />
      <ol class="timeline">
        {f.stages.map((s, i) => (
          <li key={i} class={`cat-${categoryOf(s.status)} ${s.tentative ? 'tentative' : ''}`}>
            <b>Java {s.version}</b> · {STATUS_LABEL[s.status]}
            {s.jep && (
              <>
                {' · '}
                <a href={jepUrl(s.jep)} target="_blank" rel="noopener">
                  JEP {s.jep}
                </a>
              </>
            )}
            {s.note && <span class="note"> · {s.note}</span>}
            {s.tentative && <span class="note"> (expected)</span>}
          </li>
        ))}
      </ol>
      {m.impact === 'adjust' ? (
        <div class={`migration adjust prio-${m.priority}`}>
          <div class="migration-head">
            ⚠ Adjust when upgrading to Java {m.at!.join(', ')} · {SCOPE_LABEL[m.scope!]} · Priority{' '}
            {PRIORITY_LABEL[m.priority]}
          </div>
          <div dangerouslySetInnerHTML={{ __html: f.html.action }} />
        </div>
      ) : (
        m.note && <div class="migration aware" dangerouslySetInnerHTML={{ __html: `ℹ ${f.html.note}` }} />
      )}
      {f.backports?.length ? (
        <div class="backports">
          Backported to Java 8: {f.backports.map((b) => `${b.release} (${b.date.slice(0, 7)})`).join(', ')} – may
          already be in the Java 8 update you run.
        </div>
      ) : null}
      <section class="prose">
        <h4>Why</h4>
        <div dangerouslySetInnerHTML={{ __html: f.html.why }} />
        {f.html.code && (
          <>
            <h4>Before / after</h4>
            <div dangerouslySetInnerHTML={{ __html: f.html.code }} />
          </>
        )}
        {f.html.notes && (
          <>
            <h4>Notes</h4>
            <div dangerouslySetInnerHTML={{ __html: f.html.notes }} />
          </>
        )}
      </section>
      {f.related?.length ? (
        <div class="related">
          Related:{' '}
          {f.related.map((id) => {
            const r = ctx.data.features.find((x) => x.id === id);
            return r ? (
              <button
                key={id}
                class="link-chip"
                onClick={() => selectFeature(ctx, id)}
                dangerouslySetInnerHTML={{ __html: r.html.title }}
              />
            ) : null;
          })}
        </div>
      ) : null}
    </div>
  );
}
