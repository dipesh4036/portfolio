# AGENTS.md: dipeshdev.site

Branch: always work on `dev-main`. Package manager: bun.

## The design system is law
Before any UI, layout, color, type, spacing, animation or component work, read `docs/DESIGN-SYSTEM.md` and follow it exactly. If a task conflicts with it, say so, or update the doc first in a separate commit. Never invent values.

## Hard rules
- Content column is `--col-w` (640px). One 12-column grid over it.
- Colors come only from tokens (`bg-bg text-fg text-hd text-dim border-line border-line-strong bg-box text-acc`). No raw hex in components (illustration artwork excepted).
- All lines are 1px. Dashed `--line` for grid and borders; 1px solid `--hd` above section labels and headings.
- Hatch strips touch the column edge lines. Never put text on the hatch.
- Margin notes: the arrow tip stops 8px before the target element. Never clip or hide notes (no part of a note extends above the top of the page; header note uses textPlacement below).
- Fonts: Instrument Serif (display), Geist (body), Geist Mono (labels and chips), Caveat (notes only).
- Use the shared primitives in `components/ui/` (Chip, SectionLabel, SectionHeading, Row, HatchDivider). Do not copy class strings.
- Motion: draw once on first view, replay only on hover or focus. No infinite loops. Respect reduced motion.
- Every interactive element shows the 2px `--acc` focus ring. Touch targets are at least 40px.
- Say "Software Developer", never "Full Stack Developer".
- All content and text live in typed files under `content/`. Secrets only in env. Never ship copyrighted audio. Every feature must degrade gracefully when env vars are missing.

## Before finishing
Run `bun run lint:ds`, `bun run typecheck` and `bun run build`. Screenshot 390, 768, 1024, 1280, 1440 and 1920px in light and dark. If you changed a rule, update `docs/DESIGN-SYSTEM.md` in the same commit.
