# Tribes of India — Living Project Report

> This document is maintained alongside the project. It is the source for the final written report and presentation. Every milestone should update the relevant sections and add a dated entry to the change history.

## 1. Project introduction

Tribes of India is a multilingual, visual educational archive about the communities of India. It combines research-backed editorial content with cinematic interaction so students, young people, general readers, and researchers can learn through a more memorable format than a conventional catalogue.

The public experience is designed as a light, museum-like website with community-specific color themes, shared page structure, story chapters, interactive maps, historical timelines, carefully selected media, and optional sound.

V1 includes five communities: Dogra, Gond, Bhil, Santhal, and Toda. Each has a separate canonical page and is presented under the public “tribes” library as decided during discovery.

## 2. Problem statement

Information about Indian communities is distributed across books, archives, academic work, government sources, museums, media, and community knowledge. It is often difficult for students and general readers to discover, compare, understand, and remember.

The project addresses this by creating a readable and immersive archive where:

- factual claims are linked to sources;
- each community follows a consistent learning structure;
- maps, timelines, media, and data support the written story;
- multilingual content is planned from the beginning;
- cultural privacy, consent, attribution, and licensing are treated as first-class requirements;
- public reading remains available even when JavaScript or bandwidth is limited.

## 3. Goals and non-goals

### V1 goals

- Publish five reviewed community pages.
- Launch English, Hindi, and Marathi content.
- Make public pages directly accessible, searchable, printable, shareable, and research-citable.
- Provide claim-level citations and source metadata.
- Use cinematic moments without making every section animation-dependent.
- Establish a reusable content, component, layout, theme, and motion system.
- Support professional editorial review and protected research downloads.

### Deferred scope

- A library of 4,000+ communities.
- India-wide civilization, war, treaty, and artefact coverage.
- Fully custom contributor-created layouts or animations.
- WebGL/3D experiences unless a measured future use case justifies them.
- Public self-service content publishing.

## 4. Users

- Students and young learners.
- General readers who want an approachable introduction.
- Researchers who need traceable sources and downloadable research material.
- Professional researchers and reviewers who create and approve content.
- Open-source contributors focused on code, UI, accessibility, and infrastructure.

## 5. Product experience

The expected journey is:

`India-wide context → search/discovery → community page → story chapters → timeline/map → sources and research materials`

Community pages use a normal reading flow with cinematic moments at selected points:

- reverse-scrolling image columns at the opening;
- chapter transitions;
- regional geography and historical timeline animation;
- image layouts and galleries;
- optional ambience, wildlife/language sound, or appropriately licensed speech;
- food wheels, charts, and graphs only where evidence supports them.

Audio is opt-in, never surprising, and must include captions/transcripts when it carries information.

## 6. Architecture

### Public frontend

The approved direction is an Astro static site with React interactive islands. Static HTML provides SEO, stable citations, printing, sharing, slow-JavaScript resilience, and low-bandwidth reading. React is reserved for maps, timelines, galleries, charts, search, audio, and motion scenes.

### Backend

Django and Django REST Framework remain responsible for researcher applications, institutional-email verification, professional editing/review, protected download authorization, and audit records. PostgreSQL is the planned production database. Private object storage holds originals and restricted media.

### Content flow

`validated content package → semantic modules → fixed page blueprint → approved theme → approved motion scene → static publication`

Content and visual systems are intentionally separated so researchers do not need to edit frontend code.

## 7. Content and data model

The source contract is implemented in [src/content/schema.ts](../src/content/schema.ts). It currently models:

- communities and aliases;
- English, Hindi, and Marathi locales;
- editorial status;
- claims and source links;
- media attribution, consent, licensing, and download status;
- historical timeline events;
- sourced datasets;
- curator-approved theme assignments;
- localized chapter content.

The v1 chapter order is fixed:

1. Identity and overview
2. Origin and history
3. Geography and distribution
4. Language and scripts
5. Livelihood, occupation, and trade
6. Food and diet
7. Art, music, dance, dress, and architecture
8. Beliefs and festivals
9. Timeline and historical geography
10. Contemporary life and current issues
11. People and relationships
12. Sources and coverage notes

Missing evidence is shown honestly as a coverage state. It is never filled with invented or uncited material.

## 8. Design system and concepts used

- Semantic design tokens: consistent meaning for background, surface, text, accent, and contrast colors.
- Curator-approved themes: communities may receive different color systems, but not arbitrary CSS.
- Evidence-informed theme governance: colors and visual treatment are selected from reviewed research/community material and licensed references, then tested for accessibility.
- Fixed layout blueprint: comparable learning journeys across communities.
- Component registry: content selects approved modules rather than injecting code.
- Progressive enhancement: static story first, enhanced motion second.
- Source-linked claims: supports research, verification, and corrections.
- Responsive media derivatives: appropriate image size for device and network.
- Controlled vocabularies: scalable search and filtering beyond free-text tags.
- Content packages: portable, versioned editorial units that can be validated and reviewed.

## 9. Benefits and advantages

- More memorable learning through visual narrative and interaction.
- More trustworthy research use through claim-level citations and provenance.
- Consistent user experience across many communities.
- Lower contributor complexity because content authors do not need the whole codebase.
- Safer cultural representation through review, consent, licensing, and withdrawal workflows.
- Better performance than a fully client-rendered animation-heavy application.
- Extensible foundation for future communities, translations, layouts, and motion presets.

## 10. Accessibility and performance

The baseline includes keyboard navigation, visible focus, semantic headings, high-contrast-safe themes, captions/transcripts, text alternatives for charts and interactive widgets, printable pages, responsive images, lazy loading, and reduced-motion/data-saver fallbacks.

The site is desktop-first but supports relatively recent mobile devices. Low-bandwidth mode preserves the same content, citations, and navigation while reducing media and continuous effects.

## 11. Hosting, deployment, and cost model

Current stage: localhost development.

Planned launch model:

- public static frontend on a low-cost CDN/static host;
- low-cost managed backend service;
- managed PostgreSQL;
- private S3-compatible object storage for originals and protected downloads;
- transactional email for verification;
- CI builds and validates all locales before deployment.

Exact vendors are intentionally not selected yet. The architecture is provider-agnostic so hosting can be chosen based on traffic, storage, privacy, and budget.

Expected cost categories:

- domain and DNS;
- static hosting/CDN;
- backend compute;
- PostgreSQL;
- private media storage and bandwidth;
- email delivery;
- optional monitoring and analytics.

Traffic and cost measurements should be added here after deployment tests. Visitor analytics are anonymous aggregate traffic only. Researcher application and download records are retained for six months.

## 12. Security, privacy, and licensing

- Public visitor analytics are anonymous and aggregate.
- Researcher accounts store application and download-audit data for a limited period.
- Protected media is delivered through short-lived signed URLs.
- Originals are never placed in the public static build.
- AI-generated images representing communities are prohibited.
- Non-generative restoration must be documented and preserve the original.
- Recommended governance split: an open-source licence for code, a separately stated licence for original written content/data, and per-asset licensing for media. Final terms require legal review.

## 13. Testing and quality assurance

- Schema validation for every content package.
- Citation and translation-parity validation.
- Media rights and alt-text checks.
- Unit tests for components, themes, and access rules.
- Browser tests for search, accessibility, verification, and downloads.
- Visual regression for shared layouts and themes.
- Lighthouse/performance checks.
- Django security and six-month retention tests.
- Human editorial and cultural review before publication.

## 14. Future scope

- Expansion from five communities to thousands.
- Regional chapters where evidence and community review support them.
- More Indian languages.
- Additional approved layouts and motion presets.
- Community-led review partnerships.
- Research datasets and better comparison tools.
- Offline/export packages for classrooms and institutions.
- Optional visual editor for approved content workflows.
- Wider historical geographic layers, only if they remain within the tribes/community scope.

## 15. Traffic and evaluation data

To be filled after deployment or controlled testing:

| Metric | Definition | Source | Baseline | Target | Date |
|---|---|---|---:|---:|---|
| Unique visitors | Anonymous unique sessions | Privacy-preserving analytics | TBD | TBD | TBD |
| Community page views | Public profile views | Aggregate analytics | TBD | TBD | TBD |
| Search completion | Searches leading to a result | Aggregate analytics | TBD | TBD | TBD |
| Research downloads | Approved package downloads | Backend audit | TBD | TBD | TBD |
| Mobile performance | Core Web Vitals by device class | Performance testing | TBD | TBD | TBD |
| Accessibility issues | Open automated/manual findings | QA | TBD | 0 critical | TBD |

## 16. Conclusion

Tribes of India is a research-backed educational archive designed to make cultural knowledge easier to explore without reducing it to decoration. Its central architectural principle is separation: verified content, reusable components, fixed learning layouts, curated themes, bounded motion, and professional editorial governance can evolve independently.

## 17. Change history

| Date | Milestone | Summary |
|---|---|---|
| 2026-09-09 | Discovery and architecture | Approved product, information architecture, content, visual, animation, backend, contributor, performance, cultural-integrity, and governance direction. |
| 2026-09-09 | Milestone 1 | Added the validated multilingual content contract and direct Zod dependency. Existing legacy build errors were recorded in `docs/PROJECT_LOG.md`. |
| 2026-09-09 | Design tooling | Added/verified the `ui-ux-pro-max` Codex skill for future UI, accessibility, responsive-design, typography, chart, and interaction work. It is a design aid, not a runtime application dependency. |
| 2026-09-09 | Security tooling | Installed Strix security-review skills for future API, application, CI, OWASP, and web-app security assessment. These are development-review aids, not production website dependencies. |
| 2026-09-09 | Theme governance | Added the evidence-informed theme rule: community palettes require research/visual-source rationale, curator approval, and contrast validation. |
