import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { loadContent } from '../scripts/lib/content';
import { releaseStatus } from '../src/model/releases';
import { STATUS_HELP, STATUS_LABEL, isSilentChange } from '../src/model/stages';
import type { StageStatus } from '../src/model/types';

describe('isSilentChange', () => {
  it('marks behaviour and default changes only', () => {
    const marked = (Object.keys(STATUS_LABEL) as StageStatus[]).filter(isSilentChange);
    expect(marked.sort()).toEqual(['behavior-change', 'default-change']);
  });
});

describe('releaseStatus', () => {
  const { versions } = loadContent().content;

  it('treats versions released before the build date as covered', () => {
    expect(releaseStatus(versions, '2026-12-11T07:00:00Z')).toEqual({ lastReleased: 27, planned: [28] });
  });

  it('treats a version whose GA date is still ahead as planned', () => {
    expect(releaseStatus(versions, '2026-08-01')).toEqual({ lastReleased: 26, planned: [27, 28] });
  });
});

describe('reading guide', () => {
  it('explains every stage status that the glossary defines', () => {
    const glossary = readFileSync('docs/domain/glossary.md', 'utf8');
    for (const status of Object.keys(STATUS_LABEL)) {
      expect(glossary).toContain(`\`${status}\``);
      expect(STATUS_HELP[status as StageStatus]).toBeTruthy();
    }
  });
});
