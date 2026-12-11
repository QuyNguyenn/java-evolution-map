import { byPriority, plainTitle } from './hops';
import type { Feature, Restore, StageStatus } from './types';

/** Plain change kinds, in order of risk for an upgrade. */
export type Kind = 'removed' | 'default' | 'behaviour' | 'deprecated' | 'new';
export const KINDS: Kind[] = ['removed', 'default', 'behaviour', 'deprecated', 'new'];
export const KIND_LABEL: Record<Kind, string> = {
  removed: 'Removed',
  default: 'Default changed',
  behaviour: 'Behaviour changed',
  deprecated: 'Deprecated',
  new: 'New',
};
export const KIND_HINT: Record<Kind, string> = {
  removed: 'Gone: code, build or startup fails until you change something.',
  default: 'Compiles and starts, but a default is different – often switchable back for a while.',
  behaviour: 'Compiles and starts, but behaves differently – no switch back.',
  deprecated: 'Still works, with warnings: plan the replacement.',
  new: 'Optional: available to adopt later.',
};

export function kindOf(status: StageStatus): Kind {
  switch (status) {
    case 'removed':
    case 'withdrawn':
      return 'removed';
    case 'default-change':
      return 'default';
    case 'behavior-change':
    case 'ecosystem':
      return 'behaviour';
    case 'deprecated':
    case 'deprecated-for-removal':
      return 'deprecated';
    default:
      return 'new';
  }
}

/** 'run': keep it compiling and running; 'all': everything that changed. */
export type UpgradeMode = 'run' | 'all';

export interface UpgradeLine {
  feature: Feature;
  kind: Kind;
  /** Releases in the range that this line is about. */
  versions: number[];
  /** An adjustment is due in the range. */
  adjust: boolean;
  /** A default change with no adjustment recorded: worth a check (keep-running mode). */
  check: boolean;
  /** Ways back for this change's default changes in the range. */
  restore: (Restore & { expired: boolean })[];
}

export interface WayBack {
  feature: Feature;
  restore: Restore;
}

export interface UpgradePlan {
  from: number;
  to: number;
  mode: UpgradeMode;
  groups: { kind: Kind; lines: UpgradeLine[] }[];
  /** Ways back that still work in `to`, by where they are set. */
  waysBack: Record<Restore['where'], WayBack[]>;
  /** Ways back that no longer work in `to`. */
  expired: WayBack[];
}

const severity = (k: Kind) => KINDS.indexOf(k);
const mostSevere = (kinds: Kind[]) => kinds.reduce((a, b) => (severity(b) < severity(a) ? b : a));

/** What an upgrade from `from` to `to` involves: changes after `from` up to and including `to`. */
export function upgradePlan(features: readonly Feature[], from: number, to: number, mode: UpgradeMode): UpgradePlan {
  const inRange = (v: number) => v > from && v <= to;
  const lines: UpgradeLine[] = [];
  for (const f of features) {
    const stages = f.stages.filter((s) => inRange(s.version));
    if (!stages.length) continue;
    const dueAt = f.migration.impact === 'adjust' ? (f.migration.at ?? []).filter(inRange) : [];
    const defaults = stages.filter((s) => s.status === 'default-change');
    let relevant = stages;
    if (mode === 'run') {
      if (!dueAt.length && !defaults.length) continue;
      relevant = stages.filter((s) => dueAt.includes(s.version) || s.status === 'default-change');
    }
    // Several ways back of one kind (e.g. two GC flags) are alternatives: the earliest in range
    // brings back the From release's behaviour, and combining them would conflict.
    const restore = (f.migration.restore ?? [])
      .filter((r) => inRange(r.at))
      .sort((x, y) => x.at - y.at)
      .filter((r, i, all) => all.findIndex((o) => o.where === r.where) === i)
      .map((r) => ({ ...r, expired: r.until !== undefined && r.until < to }));
    lines.push({
      feature: f,
      kind: mostSevere(relevant.map((s) => kindOf(s.status))),
      versions: [...new Set(relevant.map((s) => s.version))],
      adjust: dueAt.length > 0,
      check: dueAt.length === 0 && defaults.length > 0,
      restore,
    });
  }
  const groups = KINDS.map((kind) => ({
    kind,
    lines: lines
      .filter((l) => l.kind === kind)
      .sort((a, b) => Number(b.adjust) - Number(a.adjust) || byPriority(a.feature, b.feature)),
  })).filter((g) => g.lines.length > 0);
  const waysBack: UpgradePlan['waysBack'] = { java: [], javac: [], security: [] };
  const expired: WayBack[] = [];
  for (const l of lines)
    for (const r of l.restore) {
      const { expired: gone, ...restoreOnly } = r;
      (gone ? expired : waysBack[r.where]).push({ feature: l.feature, restore: restoreOnly });
    }
  return { from, to, mode, groups, waysBack, expired };
}

/** First sentence of the action (or the summary): what to do, on one line. */
export function whatToDo(l: UpgradeLine): string {
  const text = (l.adjust && l.feature.migration.action) || l.feature.summary;
  const plain = text.replace(/`/g, '');
  const end = plain.search(/[.:;](\s|$)/);
  return end > 0 ? plain.slice(0, end + 1) : plain;
}

/** The plan as a Markdown checklist to paste into a ticket or a wiki. */
export function checklistMarkdown(plan: UpgradePlan): string {
  const out = [
    `# Upgrade Java ${plan.from} → ${plan.to} (${plan.mode === 'run' ? 'keep it compiling and running' : 'everything that changed'})`,
    '',
  ];
  for (const g of plan.groups) {
    out.push(`## ${KIND_LABEL[g.kind]}`, '');
    for (const l of g.lines) {
      const tag = l.adjust ? ` · ${l.feature.migration.scope ?? 'adjust'}` : l.check ? ' · check' : '';
      out.push(`- [ ] Java ${l.versions.join(', ')} · ${plainTitle(l.feature)}${tag} – ${whatToDo(l)}`);
      for (const r of l.restore)
        out.push(
          r.expired
            ? `  - No way back in Java ${plan.to}: \`${r.how}\` worked up to Java ${r.until}`
            : `  - Temporary way back: \`${r.how}\``,
        );
    }
    out.push('');
  }
  return out.join('\n');
}
