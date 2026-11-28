# Theme Governance

## Purpose

Each community page may have a distinct color theme, but no theme is allowed to make unsupported claims about a community or reduce it to a generic visual stereotype. Themes support the learning experience; they do not define cultural identity.

## Evidence-informed theme workflow

1. A professional reviewer identifies suitable source material: research papers, museum/archive records, community-approved materials, and properly licensed images.
2. The reviewer records the visual basis: for example, a documented textile palette, architectural material, landscape, art practice, or archival design reference.
3. A curator proposes a theme using semantic design tokens rather than component-specific hex values.
4. The proposal records linked source IDs, the rationale, reviewer, and status.
5. Automated and manual checks confirm readable text, keyboard focus, charts, and media captions meet contrast requirements.
6. A theme is approved, versioned, and assigned to a community page. It may be withdrawn or corrected when evidence changes.

## V1 constraints

- The shared page layout remains the same across communities.
- Themes may change approved color tokens, image treatment, and a bounded motion profile.
- Themes do not introduce arbitrary custom CSS, bespoke page layouts, or unreviewed decorative motifs.
- Light mode only in v1.
- No AI-generated imagery representing communities.
- Research facts and citation content are never altered to fit a visual theme.

## Required theme record

Each `ThemeAssignment` requires:

- a stable theme ID;
- semantic background, surface, text, muted-text, accent, and accent-contrast tokens;
- an approved `quiet` or `immersive` motion profile;
- written rationale;
- linked visual/research sources in the eventual editorial record;
- accessibility approval;
- curator and review dates.

## Accessibility rules

- Normal body text must meet at least 4.5:1 contrast against its background.
- Color cannot be the sole way to communicate state, meaning, chart series, or citations.
- Focus indicators must remain visible with every approved palette.
- Charts, maps, and food-wheel interactions require labels and non-interactive textual alternatives.
- Motion must respect reduced-motion and low-bandwidth modes.
