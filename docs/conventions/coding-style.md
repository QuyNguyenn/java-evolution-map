# Coding style

Formatting and most rules are enforced by tools – do not argue with them, run `npm run format`.

- **TypeScript strict** (`tsconfig.json`), ESLint (`eslint.config.js`), Prettier (120 cols, single quotes, trailing commas).
- **Layers**: `src/model/` is pure (no DOM, no Preact) and unit-tested; `src/state/` holds the store; `src/components/` renders. Scripts in `scripts/` may import `src/model/` but never components.
- **Types first**: shapes live in `src/model/types.ts`; the JSON Schemas mirror them and `tests/content.test.ts` checks enums stay in sync. Change both together.
- **Derive, don't store**: anything computable from content (layout, counts, hop summaries, Excel) is computed, never hand-maintained.
- **Components**: one exported component per file, named like the file; read state through `useStore` with a selector; change state only with `store.set`; no component keeps a copy of content data.
- **Accessibility**: interactive things are `<button>`/`<a>`; disclosure headers carry `aria-expanded`.
- **CSS**: one stylesheet `src/styles/app.css`; colours only through tokens in `:root` (`light-dark()`), four stage-category colours reused everywhere; no inline colours in TSX.
- **Comments** explain why, not what. Each module starts with one short comment saying its responsibility.
- **Tests**: Vitest in `tests/`. New model logic ships with tests; content rules ship with a semantic check and a test case.
- **Dependencies**: add only with a reason recorded in the OpenSpec design; prefer build-time over runtime dependencies (the page must stay a single offline file).
