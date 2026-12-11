# Design

## Context

Stage statuses map to four colour categories; migration data has `impact`, `at`, `scope`, `priority`, `action`. The release view plus "Migration only" already groups adjustments by LTS hop (`migration-by-lts-hop`). Ways back to old defaults exist only in prose for about six features.

## Goals / Non-Goals

**Goals:** any A → B range; plain kinds; a "keep it running" lens that includes silent default changes; switches with expiry; copyable output.

**Non-Goals:** modernisation advice; replacing the LTS-hop migration view (it stays for the release view + Migration only); Excel output for arbitrary ranges (later).

## Decisions

1. **Kind from stage status**, derived in `src/model/upgrade.ts`: removed, withdrawn → Removed; default-change → Default changed; behavior-change, ecosystem → Behaviour changed; deprecated, deprecated-for-removal → Deprecated; final, preview, incubator, experimental → New. A change with several stages in the range is listed once, under its most severe kind (Removed > Default > Behaviour > Deprecated > New), with every release of the range on its line.
2. **"Keep it compiling and running"** = adjustments with `at` in (From, To] (any scope; the scope is shown, tests are labelled) ∪ every feature with a default-change stage in range. For an adjustment, the kind comes from its stage at the first `at` in range, so "Strong encapsulation" (adjust at 16, 17) reads Default changed then Removed by severity.
3. **`migration.restore` is a list** (`g1-default` has two default changes). `where` decides the box (`java` → JVM options, `javac` → javac options, `security` → `java.security` edits). `until` is the last release where the switch works; expired when `until < To`.
4. **State**: `view: 'upgrade'`, `upgrade: { from, to, mode }` in the store; the view's own controls; "Migration only" is hidden in this view (the mode replaces it). Expand keys `u:<id>`.
5. **One line per change**: release chips, kind tag (text, not only colour), title, scope label, first sentence of `action` (or the summary), and a "Quick fix" or "No way back in Java B" line when a switch exists.
6. **Validation** in `scripts/lib/content.ts`: `at` ∈ stage versions, `until ≥ at`.

## Risks / Trade-offs

- [Switches tempt readers to stop at the quick fix] → each switch is labelled "temporary", and expired ones are prominent.
- [Kinds derived from statuses can be coarse] → the line also shows the release and the scope; details are one click away.
