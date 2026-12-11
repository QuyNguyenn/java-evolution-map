/**
 * Domain types shared by the build scripts and the web page.
 * The JSON Schemas in /schema describe the same shapes for the content files;
 * keep both in sync (tests/schema-sync.test.ts checks the enums).
 */

export const STAGE_STATUSES = [
  'incubator',
  'experimental',
  'preview',
  'final',
  'default-change',
  'behavior-change',
  'ecosystem',
  'deprecated',
  'deprecated-for-removal',
  'removed',
  'withdrawn',
] as const;
export type StageStatus = (typeof STAGE_STATUSES)[number];

export const MIGRATION_SCOPES = ['source', 'build', 'runtime', 'test'] as const;
export type MigrationScope = (typeof MIGRATION_SCOPES)[number];

export const PRIORITIES = ['high', 'medium', 'low'] as const;
export type Priority = (typeof PRIORITIES)[number];

export interface Version {
  id: number;
  ga: string; // ISO date
  lts: boolean;
  classFile: number;
  status: 'released' | 'upcoming';
  highlights: string;
}

export interface Group {
  id: string;
  title: string;
  description: string;
}

export interface Track {
  id: string;
  group: string;
  project?: string;
  title: string;
  why: string;
}

export interface Stage {
  version: number;
  status: StageStatus;
  jep?: number;
  note?: string;
  tentative?: boolean;
}

export interface Migration {
  impact: 'adjust' | 'aware';
  /** Versions at which the action becomes necessary (adjust only). */
  at?: number[];
  scope?: MigrationScope;
  priority: Priority;
  action?: string;
  note?: string;
  /** Ways back to a previous default (temporary). */
  restore?: Restore[];
}

/** A switch that brings a previous default back, for the stage `at`; works up to `until` if given. */
export interface Restore {
  at: number;
  where: 'java' | 'javac' | 'security';
  how: string;
  until?: number;
  note?: string;
}

export interface Backport {
  release: string; // e.g. 8u191
  date: string; // ISO date
}

/** Front matter of a feature file. */
export interface FeatureMeta {
  id: string;
  title: string;
  short: string;
  track: string;
  summary: string;
  stages: Stage[];
  migration: Migration;
  backports?: Backport[];
  related?: string[];
}

/** A feature after the build has rendered its Markdown body. */
export interface Feature extends FeatureMeta {
  html: { title: string; summary: string; action: string; note: string; why: string; code: string; notes: string };
  /** Lower-cased plain text used by the search box. */
  text: string;
}

export interface Dataset {
  versions: Version[];
  groups: Group[];
  tracks: Track[];
  features: Feature[];
  builtAt: string;
}
