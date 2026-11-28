# Project Log

## 2026-09-09 — Milestone 1 started: content contract foundation

### Changes

- Added a versioned Zod content contract at `src/content/schema.ts`.
- Added explicit models for communities, localized content, claims, sources, media rights, timelines, datasets, and curator-approved themes.
- Added English, Hindi, and Marathi as the supported locale contract.
- Added the fixed v1 chapter keys used by every community page.
- Added Zod as a direct application dependency.
- Updated the npm lockfile to keep the dependency manifest reproducible.

### Reasoning

The project needs content, components, layouts, themes, and animation presets to evolve independently. A validated content contract is the boundary between editorial work and rendering code. Existing Markdown and hard-coded data remain draft material until reviewed; no factual content was rewritten in this milestone.

### Verification

- `npm run build` was run.
- The new schema file introduced no reported TypeScript errors.
- The overall build remains blocked by pre-existing errors in the legacy app, including duplicate imports in `src/pages/Tribe.tsx`, an undefined `loading` reference in `src/pages/Home.tsx`, unused imports, and an `IndiaMap` prop mismatch. These are not being hidden or rewritten as part of this foundation milestone.

### Issues / deviations

- The current app still uses its legacy hard-coded data and Vite SPA architecture. Migration to static public rendering is intentionally deferred to the next milestone.

## Reporting requirement

`docs/PROJECT_REPORT.md` is the living report source for the written report and presentation. Update it whenever a milestone changes architecture, dependencies, costs, hosting, specifications, concepts, traffic measurements, future scope, or conclusions.

## 2026-09-09 — Design tooling

- Verified the requested `ui-ux-pro-max` Codex skill is installed at the user skill location.
- Recorded it as a development/design aid only; it is not bundled into the website or production runtime.

## 2026-09-09 — Security tooling

- Installed nine Strix security-review skills in `.agents/skills` using `npx skills add usestrix/strix`.
- They cover API, application, CI, OWASP, vulnerability discovery/fixing, and web-application security assessment.
- These tools are for future review work and do not change the runtime application or its dependencies.

## 2026-09-09 — Theme governance

- Added `docs/THEME_GOVERNANCE.md` to make evidence-informed, curator-approved community themes a documented project requirement.
- The UI/UX Pro Max skill informed the semantic-token, contrast, keyboard-focus, motion, chart, and responsive-design constraints.
- Exact palettes are intentionally deferred until they can be justified with reviewed source material and licensed visual references.
