/**
 * Coverage report: a machine-generated view of what the content still lacks.
 * It never goes stale because it is recomputed on every build.
 */
import type { Content } from './content';

/** Tracks whose features should show code before/after. */
export const CODE_EXPECTED_TRACKS = ['amber-syntax', 'amber-data', 'amber-onramp', 'loom', 'core-api'];

export interface Coverage {
  perVersion: { version: number; features: number; adjust: number }[];
  perTrack: { track: string; features: number; withCode: number }[];
  missingCode: string[];
  stagesWithoutJep: number;
  totalFeatures: number;
  adjustFeatures: number;
}

export function coverage(c: Content): Coverage {
  const perVersion = c.versions.map((v) => {
    const fs = c.features.filter((f) => f.meta.stages.some((s) => s.version === v.id));
    return {
      version: v.id,
      features: fs.length,
      adjust: fs.filter((f) => f.meta.migration.impact === 'adjust').length,
    };
  });
  const perTrack = c.tracks.map((t) => {
    const fs = c.features.filter((f) => f.meta.track === t.id);
    return { track: t.id, features: fs.length, withCode: fs.filter((f) => f.sections['Before / after']).length };
  });
  const missingCode = c.features
    .filter((f) => CODE_EXPECTED_TRACKS.includes(f.meta.track) && !f.sections['Before / after'])
    .map((f) => f.meta.id);
  return {
    perVersion,
    perTrack,
    missingCode,
    stagesWithoutJep: c.features.flatMap((f) => f.meta.stages).filter((s) => s.jep === undefined).length,
    totalFeatures: c.features.length,
    adjustFeatures: c.features.filter((f) => f.meta.migration.impact === 'adjust').length,
  };
}

export function formatCoverage(cov: Coverage): string {
  const lines = [
    '# Coverage report',
    '',
    `Total: ${cov.totalFeatures} features, ${cov.adjustFeatures} need adjustment when migrating, ${cov.stagesWithoutJep} stages without a JEP.`,
    '',
    '## By version',
    '',
    '| Version | Features | Adjust |',
    '|---|---|---|',
    ...cov.perVersion.map((v) => `| ${v.version} | ${v.features} | ${v.adjust} |`),
    '',
    '## By track',
    '',
    '| Track | Features | With code example |',
    '|---|---|---|',
    ...cov.perTrack.map((t) => `| ${t.track} | ${t.features} | ${t.withCode} |`),
    '',
    `## Missing code examples (tracks: ${CODE_EXPECTED_TRACKS.join(', ')})`,
    '',
    cov.missingCode.length ? cov.missingCode.map((id) => `- ${id}`).join('\n') : '_None._',
  ];
  return lines.join('\n') + '\n';
}
