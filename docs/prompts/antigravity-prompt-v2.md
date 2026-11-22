# Antigravity prompt v2: narrower layout, arrows that show properly, no looping animation

Repo: `github.com/dipesh4036/portfolio`, branch **`dev-main`** (work and commit only there).
Stack: Next.js 15 App Router, Tailwind v4, next-themes, Motion (`motion/react`), TypeScript. The repo has `bun.lock`, so use `bun` (or npm).
Files involved: `app/globals.css`, `app/page.tsx`, `components/PageGrid.tsx`, `components/Note.tsx`, `components/Underline.tsx`, `docs/DESIGN-SYSTEM.md`.

**Do not change:** the copy, fonts, colors, theme toggle, SEO files, or the `U` and `Leaf` look.

**Work in two phases. Do Phase 1 completely, and commit it, before touching any other code.**

## Phase 1: install the design system first

The whole project must follow `docs/DESIGN-SYSTEM.md` and nothing else.

1. Copy the provided **`DESIGN-SYSTEM.md` (v2)** over `docs/DESIGN-SYSTEM.md`. It supersedes the old file and agrees with this prompt. Commit: `docs: design system v2`.
2. Create **`AGENTS.md`** at the repo root (Antigravity loads it on every turn) with exactly this text. Commit: `docs: add AGENTS.md`.

```md
# AGENTS.md: dipeshdev.site

Branch: always work on `dev-main`. Package manager: bun.

## The design system is law
Before any UI, layout, color, type, spacing, animation or component work, read `docs/DESIGN-SYSTEM.md` and follow it exactly. If a task conflicts with it, say so, or update the doc first in a separate commit. Never invent values.

## Hard rules
- Content column is `--col-w` (640px). One 12-column grid over it.
- Colors come only from tokens (`bg-bg text-fg text-hd text-dim border-line border-line-strong bg-box text-acc`). No raw hex in components (illustration artwork excepted).
- All lines are 1px. Dashed `--line` for grid and borders; 1px solid `--hd` above section labels and headings.
- Hatch strips touch the column edge lines. Never put text on the hatch.
- Fonts: Instrument Serif (display), Geist (body), Geist Mono (labels and chips), Caveat (notes only).
- Use the shared primitives in `components/ui/` (Chip, SectionLabel, SectionHeading, Row, HatchDivider). Do not copy class strings.
- Motion: draw once on first view, replay only on hover or focus. No infinite loops. Respect reduced motion.
- Every interactive element shows the 2px `--acc` focus ring. Touch targets are at least 40px.
- Say "Software Developer", never "Full Stack Developer".

## Before finishing
Run `bun run lint:ds`, `bun run typecheck` and `bun run build`. Screenshot 390, 768, 1024, 1280, 1440 and 1920px in light and dark. If you changed a rule, update `docs/DESIGN-SYSTEM.md` in the same commit.
```

3. Delete `docs/antigravity-fix-prompt.md` (obsolete). Save this prompt as `docs/prompts/antigravity-prompt-v2.md`. Commit: `docs: archive prompts`.
4. From now on, read `docs/DESIGN-SYSTEM.md` before every change. Only then start Phase 2.

## Phase 2: implement it in code (sections 0 to 9 below)

## 0. Review of the current code (root causes)

| # | Problem the owner sees | Cause in the code |
|---|---|---|
| 1 | "Line width too big" | The column is hard-coded at `800px` in three places (`page.tsx` Row grid, the Row dots wrapper, `PageGrid.tsx`). The body text runs about 70+ characters per line. The section-label rules are `border-t-2`, which looks heavy. |
| 2 | Notes cut off or missing on laptops | `Note.tsx` uses `whitespace-nowrap` on text about 300px wide. At 1024 to 1440px the gutter is smaller than that, and the page wrapper has `overflow-x-hidden`, so the notes are clipped. |
| 3 | Arrows look wrong | The arrow SVG uses `preserveAspectRatio="none"` with a width of `calc(var(--hatch-w) + 40px)`. That stretches the loop and the arrow head differently at every breakpoint. It also uses `vectorEffect="non-scaling-stroke"`. |
| 4 | "Arrows still animated", then disappear | The path has `initial={{ pathLength: 0 }}` with `repeat: Infinity, repeatDelay: 6` and `viewport.once: false`. Every cycle the arrow is erased and redrawn, so it is often invisible. `Underline.tsx` does the same. |
| 5 | Slower page, weaker SEO | `app/page.tsx` starts with `"use client"` only for the hover-replay handlers, which makes the whole page a client component. |
| 6 | "The design system is not implemented properly" | `docs/DESIGN-SYSTEM.md` contradicts this prompt (it still says 800px, 2px rules and a looping animation). In the code, `--box` and `--line-strong` are defined but never used, there are no focus styles, and chip, label and Row styles are long class strings copy-pasted inside `page.tsx`. See section 8. |

Research findings that justify the fixes (sources at the end):
- **Line length:** the accepted range is 45 to 75 characters per line, with about 66 ideal (Bringhurst). WCAG 1.4.8 caps it at 80. Baymard says 50 to 75.
- **Column width:** narrow single-column portfolios usually use 520 to 672px. Dani Asyrofi's reference site is 600px. Tailwind's `max-w-2xl` is 672px. Narrow-layout showcases use 520 to 640px.
- **Dash drawing bug:** `vector-effect: non-scaling-stroke` makes the browser measure dashes in screen pixels, which breaks the `pathLength` draw-on effect once the SVG is scaled above 1:1. Browser bug trackers and the SVG working group confirm this (Mozilla bugs 1370521 and 1402515, W3C svgwg issue 323). So do not combine them.
- **WCAG 2.2.2 (Level A):** any motion that starts automatically, lasts more than 5 seconds and sits next to other content needs a way to pause or stop it. An infinite loop fails this, even if decorative. Respecting `prefers-reduced-motion` alone is not enough.
- **Hand-drawn annotation libraries (Rough Notation):** they draw once on a trigger (about 800ms) and then stay visible. They do not loop.
- **Margin notes (Tufte CSS and similar):** they sit in the margin only when there is room. The note width is computed from the real gutter space, and below a breakpoint the notes are hidden or inlined. They are never clipped.

## 1. Layout: narrower column (single source of truth)

- Add `--col-w: 640px` to `:root` in `globals.css`. Use `var(--col-w)` everywhere that currently says `800px`, and delete the hard-coded values.
  - `page.tsx` Row: `lg:grid-cols-[minmax(0,1fr)_minmax(0,var(--col-w))_minmax(0,1fr)]`, and `max-w-[var(--col-w)]` on the dots wrapper.
  - `PageGrid.tsx`: `max-w-[var(--col-w)]`.
- The 12 column lines stay at `calc(100% / 12)` of the column.
- Section padding stays `p-5` on mobile and `sm:p-6`.
- Body paragraphs: `max-w-[62ch]`, `leading-7`, `text-pretty`. With the leaf beside the text this gives about 50 characters per line, and about 62 when the text is full width.
- The lead paragraph keeps its size, adds `text-balance`, and needs no `ch` cap.
- Verify at 1440px: no body line is longer than 70 characters (copy a paragraph into a character counter or use a DevTools snippet).

## 2. Lines: lighter weights

- Section label and h2 top rules: change `border-t-2` to **1px solid `var(--hd)`**. Everything else stays 1px dashed `--line`.
- Keep the 12-column grid lines, the edge dots, the full-width horizontal rules and the hatch strips as they are.

## 3. Notes and arrows (rewrite `Note.tsx`)

**Visibility rule:** notes appear only at `xl` (1280px) and up. At 1024 to 1279px the gutter is too small, so hide the notes and keep the hatch. Below `lg`, hide both.
At 1280px the gutter beside a 640px column is 320px, which is enough.

**Placement (stop using grid math):**
- Make the Row's inner column wrapper `relative mx-auto max-w-[var(--col-w)]`.
- Render each Note as an absolutely positioned child of that wrapper. For left notes use `right-full mr-2` (the container's inner edge is 8px from the column line). For right notes use `left-full ml-2`.
- The container is `w-max`. It holds two stacked parts:
  1. **Text:** a block with `max-w-[220px]`, wrapping allowed (**remove `whitespace-nowrap`**), `text-balance`, and an offset away from the column of `calc(var(--hatch-w) + 16px)`. So the text **never sits on the hatch**.
  2. **Arrow:** directly below the text, aligned to the inner edge of the container.
- Vertical position: the arrow's tip must be level with the middle of the target. For centered rows use `bottom: calc(50% - 22px)`. For tall rows (the About section) use `top: 24px` and adjust so the tip lands on the first line of the key paragraph.
- Remove `overflow-x-hidden` from the page wrapper, or move it so it cannot clip the notes. Use `overflow-x-clip` on `body` only if sideways scroll appears.

**Arrow SVG:**
- Fixed size **104×44 CSS px**, `viewBox="0 0 104 44"`, **no `preserveAspectRatio="none"`**, and **no `vectorEffect`**. The arrow must look the same at every width.
- Left notes point right (tip on the right). Right notes mirror the whole SVG with `scale-x-[-1]`.
- The tip stops **8px before the column's dashed edge line**, over the hatch, never inside the content padding. This is the whole point: the arrow must visibly reach the section it describes.
- Stroke 2px, `currentColor`, round caps and joins. Draw the same path first with a 6px `var(--bg)` stroke (a halo) so it stays readable over the hatch.
- Keep the Caveat text style (`NN / Title` plus one line) and the accent color.
- Keep `aria-hidden="true"` on the whole note.

## 4. Animation (rewrite the motion in `Note.tsx` and `Underline.tsx`)

The arrow and the underline must be **fully visible at rest**. Motion is a one-time enhancement, never a loop.

1. **First appearance:** draw once, about 0.9 seconds (underline about 0.7 seconds), when the element first scrolls into view: `whileInView` with `viewport={{ once: true, amount: 0.4 }}` (or `useInView` with `once: true`). After that it stays fully drawn.
2. **Replay:** only when the user hovers or focuses the **target** (the key words, the profile card) or the note itself. It plays once, then stays visible. No timers.
3. **Remove** `repeat`, `repeatDelay`, `repeat: Infinity` and `viewport.once: false` everywhere.
4. **Reduced motion:** with `useReducedMotion()` or `prefers-reduced-motion: reduce`, render fully drawn with no animation and no fade.
5. The note text fades and slides up once on first appearance only.
6. **Anything that loops forever (like a later music-player vinyl) must be tied to a Play button, never auto-run.** This keeps WCAG 2.2.2 satisfied.

## 5. Underline (`Underline.tsx`)

- Keep the two sketchy strokes. Remove the loop and `once: false` as in section 4.
- Check the strokes stay inside the line gap: `bottom: -2px`, 1.5px stroke, and `leading-7` or more on the paragraph. They must not touch the next line at 390, 768 and 1280px.

## 6. Optional but recommended: keep the page a Server Component

Remove `"use client"` from `app/page.tsx`. Move the hover handlers into a tiny client wrapper (for example `components/ReplayTarget.tsx`) that wraps the profile card and the About paragraph. This keeps the page HTML server-rendered, which is better for speed, Core Web Vitals and crawlers (including AI crawlers).

## 7. Keep the docs in sync

Phase 1 installed the design system. If any value changes while you work, update `docs/DESIGN-SYSTEM.md` in the same commit, and make sure no value in the doc contradicts the code or this prompt.

## 8. Make the design system real (conformance pass)

The docs describe tokens and components, but the code styles each element inline, so the design system is only partly applied. Audit of `dev-main`:

| Design system says | Code does now | Fix |
|---|---|---|
| `--box` for tiles and placeholders | defined but never used; the avatar uses `bg-hd/5` | use `bg-box` |
| `--line-strong` for chip and input borders | defined but never used; chips use `border-line` | use `border-line-strong` |
| Chips invert on hover; 40px minimum touch target | nav chips have no hover state and are about 30px tall | one shared `Chip` with hover invert and `min-h-10` |
| Focus ring: 2px `--acc`, 2px offset, on every interactive element | no `focus-visible` styles anywhere | global rule (below) |
| `color-scheme` per theme; balanced headings | missing | add (below) |
| Hatch divider bars between sections | not built | add `HatchDivider` |
| Leaf floats gently | `Leaf.tsx` loops forever (`repeat: Infinity`) | float once on first view and on hover only, then still |
| Row, section label and chip styles | long class strings copy-pasted in `page.tsx` | extract primitives |

**Do, in this order:**

1. **Primitives** in `components/ui/`, with every value coming from tokens:
   - `Chip`: variants `outline` and `filled`; renders as `a` or `button`; `border-line-strong`, 6px radius, 12px mono, hover invert (`hover:bg-hd hover:text-bg`), `min-h-10`, focus ring.
   - `SectionLabel`: 11px mono uppercase label with the 1px `--hd` top rule.
   - `SectionHeading`: serif 30px h2 with the same rule, `text-balance`.
   - `Row`: move it out of `page.tsx`. Props: `left`, `right`, `align`, `border`.
   - `HatchDivider`: 18px tall, uses `.hatch`, sits inside the column between sections (place one before Tech Stack and one before Experience when those sections exist).
2. **`app/globals.css`:**
   - `:root{color-scheme:light}` and `.dark{color-scheme:dark}`
   - `:focus-visible{outline:2px solid var(--acc);outline-offset:2px}` and remove any `outline-none` that has no replacement
   - `h1,h2,h3{text-wrap:balance}` and `p{text-wrap:pretty}`
   - radius tokens in `@theme`: `--radius-chip:6px`, `--radius-card:12px`, `--radius-avatar:16px`. Use them instead of ad-hoc `rounded-*`.
3. **Token discipline:** no raw hex or rgb colors in components. The only exceptions are illustration fills (`Leaf`, banner, avatar, project previews, mascot) and the OG image. Use the token utilities (`text-hd`, `bg-box`, `border-line-strong`, `text-acc`, `text-dim`, `border-line`). Fixed pixel values are allowed only for `--col-w`, `--hatch-w`, the note and arrow sizes, and avatar and control sizes from the doc.
4. **Skip link:** add `<a href="#main">Skip to content</a>`, hidden until focused, as the first element in the body. Add `id="main"` to `<main>`.
5. **Housekeeping:** already done in Phase 1.
6. **Guard script:** add `scripts/check-design-system.sh` and a `lint:ds` script in `package.json`. It must fail (non-zero exit) if `app/` or `components/` contain any of: `border-t-2`, `800px`, `non-scaling-stroke`, `repeat: Infinity`, `outline-none` (without a focus-visible replacement), or a raw `#hex` color outside the allowed illustration files. Run it as part of verification.

## 9. Verify before you finish

Use the browser. Take screenshots at **390, 768, 1024, 1280, 1440 and 1920px**, in both light and dark themes, and fix anything wrong before committing.

- [ ] The column is 640px. No body line is over 70 characters at 1440px.
- [ ] At 1280, 1440 and 1920 every note is fully visible: its text wraps, nothing is clipped, and the text is outside the hatch.
- [ ] Every arrow is the same shape at every width, its tip stops 8px before the edge line, and it stays readable over the hatch.
- [ ] Arrows and underlines are **always visible**. They draw once on first view, replay once on hover, and never loop or disappear.
- [ ] With "Reduce motion" on (DevTools: emulate `prefers-reduced-motion: reduce`), everything is static and fully drawn.
- [ ] No horizontal scroll at 390px. Notes hidden below `xl`, hatch hidden below `lg`.
- [ ] `bun run typecheck` and `bun run build` pass, with no hydration warnings.
- [ ] `bun run lint:ds` passes.
- [ ] Tab through the page: every link and button shows the 2px accent ring, and the skip link appears first.
- [ ] Nav and contact chips use the shared `Chip`: hover inverts, and they are at least 40px tall on touch.
- [ ] `--box`, `--line-strong` and the radius tokens are actually used (a search of the code shows them).
- [ ] The leaf is still after the first view and moves only on hover.
- [ ] `docs/DESIGN-SYSTEM.md` matches the code, and no value in it contradicts this prompt.
- [ ] Commit to `dev-main` with a clear message.

## Sources

- Baymard, "Readability: The Optimal Line Length": baymard.com/research-articles/line-length-readability
- Smashing Magazine, "Technical Web Typography" (Bringhurst, 45 to 75 characters) and "Balancing Line Length and Font Size in Responsive Web Design"
- UXPin, "Optimal Line Length for Readability" (WCAG 1.4.8, 80 characters)
- One Page Love, "11 Narrow Layout One Pagers" (520 to 640px columns)
- W3C, Understanding SC 2.2.2 Pause, Stop, Hide: w3.org/WAI/WCAG22/Understanding/pause-stop-hide
- Mozilla Bugzilla 1370521 and 1402515; W3C svgwg issue 323 (`non-scaling-stroke` and dashes)
- scribble-forest README (offtrailstudio) on `pathLength` with `non-scaling-stroke`
- Rough Notation docs (roughnotation.com): draw once, 800ms default
- Tufte CSS and Marginalius: margin notes sized from the real gutter, hidden or inlined when it is too small
