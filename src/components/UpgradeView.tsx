import { useMemo, useState } from 'preact/hooks';
import { matches } from '../model/filter';
import { plainTitle } from '../model/hops';
import { SCOPE_LABEL } from '../model/labels';
import type { Restore } from '../model/types';
import {
  checklistMarkdown,
  KIND_HINT,
  KIND_LABEL,
  upgradePlan,
  whatToDo,
  type UpgradeLine,
  type WayBack,
} from '../model/upgrade';
import { useStore } from '../state/store';
import { useApp } from './context';
import { Disclosure } from './Disclosure';
import { FeatureDetail } from './FeatureItem';

const WHERE_LABEL: Record<Restore['where'], string> = {
  java: 'JVM options',
  javac: 'javac options',
  security: 'java.security edits',
};

function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      class="text-btn"
      onClick={() =>
        navigator.clipboard?.writeText(text).then(
          () => {
            setDone(true);
            setTimeout(() => setDone(false), 1500);
          },
          () => setDone(false),
        )
      }
    >
      {done ? 'Copied' : label}
    </button>
  );
}

/** Upgrade from Java A to B: what to handle, grouped by kind of change, with temporary ways back. */
export function UpgradeView() {
  const { data, store } = useApp();
  const state = useStore(store, (s) => s);
  const { from, to, mode } = state.upgrade;
  const versions = [...data.versions].sort((a, b) => a.id - b.id);
  const lts = versions.filter((v) => v.lts).map((v) => v.id);
  // Search and the group / category filters apply; "Migration only" is replaced by the mode here.
  const visible = useMemo(
    () => data.features.filter((f) => matches(f, { ...state, migrateOnly: false }, data)),
    [data, state.query, state.hiddenGroups, state.hiddenCategories],
  );
  const plan = useMemo(() => upgradePlan(visible, from, to, mode), [visible, from, to, mode]);
  const set = (patch: Partial<typeof state.upgrade>) => store.set((s) => ({ upgrade: { ...s.upgrade, ...patch } }));
  const presets = [...lts.slice(1).map((v, i) => [lts[i], v]), [lts[0], lts[lts.length - 1]]];
  const total = plan.groups.reduce((n, g) => n + g.lines.length, 0);
  const anyWayBack = Object.values(plan.waysBack).some((l) => l.length) || plan.expired.length > 0;

  return (
    <div class="upgrade">
      <div class="upgrade-controls">
        <label>
          From
          <select value={from} onChange={(e) => set({ from: Number((e.target as HTMLSelectElement).value) })}>
            {versions.map((v) => (
              <option key={v.id} value={v.id}>
                Java {v.id}
                {v.lts ? ' (LTS)' : ''}
              </option>
            ))}
          </select>
        </label>
        <span aria-hidden="true">→</span>
        <label>
          To
          <select value={to} onChange={(e) => set({ to: Number((e.target as HTMLSelectElement).value) })}>
            {versions.map((v) => (
              <option key={v.id} value={v.id}>
                Java {v.id}
                {v.lts ? ' (LTS)' : ''}
                {v.status === 'upcoming' ? ' (planned)' : ''}
              </option>
            ))}
          </select>
        </label>
        <div class="presets" role="group" aria-label="LTS upgrades">
          {presets.map(([a, b]) => (
            <button
              key={`${a}-${b}`}
              class={`toggle ${a === from && b === to ? 'on' : 'off-plain'}`}
              aria-pressed={a === from && b === to}
              onClick={() => set({ from: a, to: b })}
            >
              {a} → {b}
            </button>
          ))}
        </div>
        <div class="seg" role="group" aria-label="What to list">
          <button class={mode === 'run' ? 'on' : ''} aria-pressed={mode === 'run'} onClick={() => set({ mode: 'run' })}>
            Keep it compiling and running
          </button>
          <button class={mode === 'all' ? 'on' : ''} aria-pressed={mode === 'all'} onClick={() => set({ mode: 'all' })}>
            Everything that changed
          </button>
        </div>
      </div>

      {to <= from ? (
        <p class="upgrade-empty">Pick a To release later than Java {from}.</p>
      ) : (
        <>
          <div class="upgrade-summary">
            <span>
              <b>{total}</b> {mode === 'run' ? 'changes to handle' : 'changes'} from Java {from} to {to}
              {total > 0 && ': '}
              {plan.groups.map((g) => `${g.lines.length} ${KIND_LABEL[g.kind].toLowerCase()}`).join(' · ')}
            </span>
            <CopyButton text={checklistMarkdown(plan)} label="Copy checklist (Markdown)" />
          </div>

          {anyWayBack && <WaysBack plan={plan} />}

          {plan.groups.map((g) => (
            <section key={g.kind} class={`upgrade-group kind-${g.kind}`} aria-labelledby={`kind-${g.kind}`}>
              <h3 id={`kind-${g.kind}`}>
                <span class={`kind-tag kind-${g.kind}`}>{KIND_LABEL[g.kind]}</span>
                <span class="count">{g.lines.length}</span>
                <span class="kind-hint">{KIND_HINT[g.kind]}</span>
              </h3>
              {g.lines.map((l) => (
                <Line key={l.feature.id} l={l} to={to} />
              ))}
            </section>
          ))}
          {total === 0 && <p class="upgrade-empty">Nothing to handle in this range for the current search.</p>}
        </>
      )}
    </div>
  );
}

function Line({ l, to }: { l: UpgradeLine; to: number }) {
  const { store } = useApp();
  const target = useStore(store, (s) => s.focusKey === `u:${l.feature.id}`);
  const f = l.feature;
  return (
    <div class="feature-anchor" id={`u-${f.id}`}>
      <Disclosure
        nodeKey={`u:${f.id}`}
        level={3}
        highlight={target}
        header={
          <span class="upgrade-line">
            <span class="upgrade-line-main">
              <span class="upgrade-versions">Java {l.versions.join(', ')}</span>
              <span class="feature-title" dangerouslySetInnerHTML={{ __html: f.html.title }} />
              {l.adjust && <span class="impact">⚠ {SCOPE_LABEL[f.migration.scope!]}</span>}
              {l.check && (
                <span class="check-tag" title="No adjustment recorded, but a default changed: check your application">
                  Check
                </span>
              )}
            </span>
            <span class="upgrade-todo">{whatToDo(l)}</span>
            {l.restore.map((r) =>
              r.expired ? (
                <span key={r.how} class="way-back expired">
                  No way back in Java {to}: <code>{r.how}</code> worked up to Java {r.until} – fix required.
                </span>
              ) : (
                <span key={r.how} class="way-back">
                  Temporary way back ({r.where === 'security' ? 'java.security' : r.where}): <code>{r.how}</code>
                  {r.until !== undefined ? ` – works up to Java ${r.until}` : ''}
                </span>
              ),
            )}
          </span>
        }
      >
        {() => <FeatureDetail f={f} />}
      </Disclosure>
    </div>
  );
}

function WaysBack({ plan }: { plan: ReturnType<typeof upgradePlan> }) {
  const lists = (Object.keys(WHERE_LABEL) as Restore['where'][]).filter((w) => plan.waysBack[w].length);
  const item = (w: WayBack) => (
    <li key={`${w.feature.id}${w.restore.how}`}>
      <code>{w.restore.how}</code> <span class="muted">– {plainTitle(w.feature)}</span>
    </li>
  );
  return (
    <div class="ways-back">
      <div class="ways-back-head">
        <b>Ways back to the old defaults</b>
        <span class="muted">
          Temporary: they keep Java {plan.from} behaviour while you fix the cause. Each works in Java {plan.to}.
        </span>
      </div>
      <div class="ways-back-cols">
        {lists.map((w) => (
          <div key={w} class="ways-back-col">
            <div class="ways-back-title">
              <span class="overline">{WHERE_LABEL[w]}</span>
              {w !== 'security' && (
                <CopyButton text={plan.waysBack[w].map((x) => x.restore.how).join(' ')} label="Copy" />
              )}
            </div>
            <ul>{plan.waysBack[w].map(item)}</ul>
          </div>
        ))}
        {plan.expired.length > 0 && (
          <div class="ways-back-col expired">
            <div class="ways-back-title">
              <span class="overline">No longer work in Java {plan.to}</span>
            </div>
            <ul>
              {plan.expired.map((w) => (
                <li key={`${w.feature.id}${w.restore.how}`}>
                  <code>{w.restore.how}</code>{' '}
                  <span class="muted">
                    – {plainTitle(w.feature)}, last in Java {w.restore.until}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
