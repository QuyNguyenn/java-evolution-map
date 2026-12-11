import type { MigrationScope, Priority } from './types';

export const SCOPE_LABEL: Record<MigrationScope, string> = {
  source: 'Source code',
  build: 'Build & dependency',
  runtime: 'JVM flags / runtime',
  test: 'Test',
};

export const PRIORITY_LABEL: Record<Priority, string> = { high: 'Cao', medium: 'Trung bình', low: 'Thấp' };
