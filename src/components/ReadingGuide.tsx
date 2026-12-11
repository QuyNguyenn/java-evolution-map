import { CATEGORIES, CATEGORY_LABEL, STATUS_HELP, STATUS_LABEL, categoryOf } from '../model/stages';
import type { StageStatus } from '../model/types';
import { useApp } from './context';

const STATUSES = Object.keys(STATUS_LABEL) as StageStatus[];

/** The reading guide: how the map works and what every colour, mark and name means – no hover needed. */
export function ReadingGuide() {
  const { data } = useApp();
  return (
    <div class="guide">
      <ul>
        <li>
          The horizontal axis is time. The 3.5-year wait between Java 8 and 9 – the reason Java moved to a six-month
          release cadence – is drawn shortened and marked with its real length, so the map spends its width on releases.
        </li>
        <li>
          A large feature passes through several stations: incubator → preview (several rounds) → final. Stations of the
          same feature are joined by a thin line.
        </li>
        <li>
          The "Backported to Java 8" lane shows changes already shipped in 8uXXX updates – a project's real baseline is
          its specific Java 8 update.
        </li>
        <li>
          Below the map: browse by project (read across) or by release (read down). Each LTS release summarises its hop:
          what you gain and what you must fix.
        </li>
      </ul>

      <h4>Colours and stage statuses</h4>
      <dl class="guide-statuses">
        {CATEGORIES.map((c) => (
          <div key={c}>
            <dt>
              <span class={`legend-swatch cat-${c}`} /> {CATEGORY_LABEL[c]}
            </dt>
            {STATUSES.filter((st) => categoryOf(st) === c).map((st) => (
              <dd key={st}>
                <b>{STATUS_LABEL[st]}</b> – {STATUS_HELP[st]}
              </dd>
            ))}
          </div>
        ))}
      </dl>
      <p>
        <svg class="mark-sample" width="14" height="14" aria-hidden="true">
          <circle class="silent-mark" cx="7" cy="7" r="4.5" />
        </svg>{' '}
        A ring on a station's corner marks a <b>behaviour or default change</b>: your code does not change, but what it
        does may. These are easy to miss when upgrading. A dashed outline marks a stage that is <b>expected</b> but not
        yet confirmed. Deprecated and removed stations have <b>square corners</b>, so they stand out without colour.
      </p>

      <h4>Migration impact</h4>
      <ul>
        <li>
          <span class="impact">⚠</span> <b>Adjust</b> – upgrading past the listed version requires a change in source
          code, build and dependencies, JVM flags and runtime configuration, or tests.
        </li>
        <li>
          <b>Aware</b> – nothing to change; a capability to adopt later or behaviour worth knowing.
        </li>
        <li>
          <b>Preview</b> features need <code>--enable-preview</code> at compile and run time and may change or be
          withdrawn in the next release, so production code should not depend on them.
        </li>
      </ul>

      <h4>Projects and principles</h4>
      {data.groups.map((g) => (
        <div key={g.id} class="guide-group">
          <p>
            <b>{g.title}</b> – {g.description}
          </p>
          <ul>
            {data.tracks
              .filter((t) => t.group === g.id)
              .map((t) => (
                <li key={t.id}>
                  <b>{t.title}</b> – {t.why}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
