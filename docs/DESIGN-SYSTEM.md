# Design system: dipeshdev.site (v2)

**This file is the single source of truth.** Every UI, layout, color, type, spacing, animation or component change must follow it. If a task conflicts with it, update this file first (separate commit), then change the code.
Stack: Next.js 15, Tailwind v4, next-themes, Motion. Dark is the default theme; light is the toggle. Repo branch: `dev-main`.

## 1. Principles

1. **Swiss grid:** strict alignment, visible lines, small mono labels, 1px rules.
2. **Editorial:** big serif headlines, a serif lead paragraph, calm body text in a narrow column.
3. **Hand-made accents:** hatch strips, looped arrows, sketchy underlines. They are the personality, so use them sparingly.
4. **Quiet color:** neutral surfaces, one red accent, and the leaf gradient as the only image-like color.
5. **Mobile first:** one column on phones. Hatch strips appear from `lg` (1024px). Margin notes appear from `xl` (1280px).
6. **Always readable:** nothing is ever hidden by an animation, and nothing loops forever.

## 2. Color tokens

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#0e0e0e` | `#ffffff` | page background |
| `--fg` | `#d0d0d0` | `#222222` | body text |
| `--hd` | `#eeeeee` | `#000000` | headings, key words, filled buttons, section rules |
| `--dim` | `#8a8a8a` | `#666666` | meta text, labels, captions |
| `--line` | `#333333` | `#cccccc` | dashed lines, borders, hatch |
| `--line-strong` | `#444444` | `#aaaaaa` | chip and input borders |
| `--box` | `#181818` | `#f3f3f3` | tiles, image placeholders, code blocks |
| `--acc` | `#ff6b6b` | `#d62828` | arrows, notes, focus ring |

- Tailwind utilities: `bg-bg text-fg text-hd text-dim border-line border-line-strong bg-box text-acc`.
- Grid lines: `color-mix(in srgb, var(--hd) 14%, transparent)`.
- Never use pure `#000` or `#fff` for body text. Never use the accent for buttons or backgrounds.
- **No raw hex or rgb in components.** The only exceptions are illustration artwork (leaf, banner, avatar, project previews, mascot) and the OG image.

**Illustration palette (same in both themes)**
- Leaf gradient: `#9bc4a4` to `#6f9cf2`
- Pixel banner: sky `#9fc5c4`, hills `#5f8f8b`, water `#2f5d62`, trees `#2d6a3e` and `#245a35`
- GitHub graph levels: `rgba(128,128,128,.25)`, `#0e4429`, `#006d32`, `#26a641`, `#39d353`

## 3. Typography

| Role | Font | Use |
|---|---|---|
| Display / lead | Instrument Serif 400 | name, section headings, lead paragraph |
| Body / UI | Geist | paragraphs, navigation |
| Labels / chips / code | Geist Mono | labels, chips, meta, counters |
| Hand notes | Caveat | arrow notes only |

| Style | Size / line height | Notes |
|---|---|---|
| Name (h1) | 36/1 → 48/1 at `sm` | serif, tracking `-0.02em`, `text-balance` |
| Section heading (h2) | 30/1.1 | serif, **1px** `--hd` top rule, 10px padding above, `text-balance` |
| Lead | 20/1.35 → 24 at `sm` | serif, color `--hd`, `text-pretty` |
| Body | 16/1.75 (`leading-7`) | max width `62ch`, `text-pretty`; keep 45 to 75 characters per line |
| Meta | 14/1.5 | color `--dim` |
| Section label | 11px mono, uppercase, tracking `.08em` | color `--dim`, **1px** `--hd` top rule, 8px padding above |
| Chip / button | 12px mono | |
| Note title | Caveat 27/1 | format `NN / Title` |
| Note text | Caveat 20/1.1 | one short line, wraps, max 220px wide |

Rules: one h1 per page. Headings use serif only and are never bold. Paragraphs that contain underlined words need at least `leading-7`.

## 4. Spacing, radius, layout

- Base unit is 4px. Scale: 4, 8, 12, 16, 20, 24, 40.
- Section padding: `p-5` on mobile, `p-6` from `sm`. Gaps: 8 (chips), 12 (text), 16 (cards), 24 (columns).
- Radius tokens: `--radius-chip` 6px, `--radius-card` 12px, `--radius-avatar` 16px, round controls 50%.
- **Content column: `--col-w: 640px`.** This is the only place the column width is defined. Nothing else may hard-code `640px`, `672px` or `800px`.
- **Page layout:** at `lg` a 3-column grid `1fr | minmax(0,var(--col-w)) | 1fr` with a 24px gap. The side columns hold the hatch strips (against the column edge lines) and, from `xl`, the notes (outside the hatch). Below `lg` it is one column.
- Breakpoints: 390 (design floor), 640 `sm`, 768 `md`, 1024 `lg` (hatch appears), 1280 `xl` (notes appear), 1536 `2xl`, 1920 (check the wide layout).

## 5. Lines, grid and hatch

- **Stroke weight is 1px everywhere.** No 2px rules.
- **Column grid:** 12 columns across the 640px column only, drawn **once** on a full-height `PageGrid` layer behind everything.
- **Vertical edges:** 1px dashed `--line` at the left and right of the column, continuous.
- **Horizontal rules:** 1px dashed `--line` between sections, running the **full viewport width**. A 4px dot sits where a rule meets an edge line.
- **Section rule:** 1px solid `--hd` above every section label and h2.
- **Hatch:** `repeating-linear-gradient(135deg, var(--line) 0 1px, transparent 1px 8px)`.
  - Two full-height strips sit **directly against the dashed edge lines**, touching them with no gap: the left strip extends outward to the left, the right strip outward to the right.
  - Width `--hatch-w`: 40px at `lg`, 56px at `xl`, 96px at `2xl`. Hidden below `lg`.
  - Built inside `PageGrid`: a centered `relative` wrapper of width `--col-w`; left strip `absolute inset-y-0 right-full`, right strip `absolute inset-y-0 left-full`.
  - They run the full page height. Horizontal rules cross over them. The space outside the strips is empty margin for the notes.
  - 18px `HatchDivider` bars between some sections use the same pattern, inside the column.
  - Never put text on the hatch.

## 6. Components

All shared pieces live in `components/ui/` and use tokens only. Do not copy class strings between files.

**`Chip`** (`outline` or `filled`; renders as `a` or `button`)
- Outline: 1px `--line-strong`, `--radius-chip`, 12px mono, padding 6×12, text `--hd`. Hover inverts (`bg-hd text-bg`).
- Filled (primary, one per section): `bg-hd text-bg`. Active tab uses the filled style.
- Minimum height 40px (`min-h-10`). External links end with ` ↗`.

**`SectionLabel`:** the mono label with the 1px rule. **`SectionHeading`:** the serif h2 with the 1px rule.
**`Row`:** one page section: full-width dashed bottom rule, centered column of width `--col-w`, optional `left` and `right` note slots, `align` center or start.
**`HatchDivider`:** 18px hatch bar inside the column.

**Nav:** serif wordmark "dipesh." on the left. Right side: About and Contact chips (hidden below `sm`) and the theme toggle.

**Theme toggle:** a chip showing "Dark" or "Light". It sets the `dark` class through next-themes and has an `aria-label`.

**Profile row:** 80px avatar (96px from `sm`, `--radius-avatar`, `bg-box`), the h1, and a dim role line: `Software Developer · Ahmedabad, India`. The visitor counter chip goes on the right (mono, `VISITORS 000,000`).

**Banner:** pixel-art illustration, 150px tall, `object-fit: cover`, 6px radius, `image-rendering: pixelated`.

**About:** serif lead, one body paragraph (max `62ch`), one filled chip. The leaf (200×220) sits on the right from `md`, below the text on mobile. Underlined key words use `U`.

**Underline (`U`):** two sketchy strokes under the word, 1.5px, `currentColor`, `bottom: -2px`. Key words only, at most 4 per section. It never touches the next line of text.

**Leaf:** moves once (a gentle float, at most 5 seconds) on first view and on hover, then stays still.

**Note (arrow annotation):** shown from `xl` only, `aria-hidden`.
- Anchored to the column: an absolutely positioned child of the `relative` column wrapper. Left notes use `right-full mr-2`; right notes use `left-full ml-2`. Do not use grid-cell math.
- Text: `NN / Title` plus one line, Caveat, `--acc`, **wraps**, max 220px wide, offset from the column by `calc(var(--hatch-w) + 16px)`. Text is never on the hatch.
- Arrow: fixed **104×44 CSS px** SVG, `viewBox="0 0 104 44"`, never stretched (no `preserveAspectRatio="none"`), never `vector-effect`. Stroke 2px, `currentColor`, round caps and joins, with a 6px `--bg` halo drawn underneath.
- Left notes point right; right notes mirror the whole SVG. The **tip stops 8px before the column's dashed edge line**, over the hatch, level with the middle of the target.
- Names are unique, short and plain: "01 / Light switch", "02 / Say hi", "03 / Key words", "04 / Now spinning", "05 / Pick a tab", "06 / Peek inside", "07 / Green squares", "08 / Tiny friend".

**Tech stack:** heading, tab chips (All, Languages, Frontend, Backend, Databases, DevOps), then a wrapping chip grid. Skills from the resume: React, Next.js, Node.js, Express, FastAPI, Flask, REST APIs, PostgreSQL, SQL, Python, JavaScript, Tailwind CSS, Git and GitHub.

**Project card:** 300×110 preview image (`--radius-card`), title, one-line description, stack chips, links. Two columns from `md`. Feature Swing and Breakout first.

**Experience row:** 44px logo box, company in bold, role and dates in dim text, expand chevron.
1. Qurious Click, digital agency, Ahmedabad (current)
2. Lanatus Systems, Software Developer, Jun 2025 to Jun 2026
3. KJS Solution, Full Stack Developer Intern, Mar to May 2025

**GitHub activity:** 7 rows × 36 columns of 10px cells, 3px gap, 2px radius, 5 levels. Scrolls sideways on mobile.

**Music player:**
- 96px vinyl with a tonearm. It spins **only while playing** (4s per turn) and stops when paused.
- Title 16px `--hd`, artist 12px mono `--dim`. Previous and next (40px circles), play and pause (48px).
- 3px progress bar with times. Real `<button>`s with `aria-label`s. Never autoplay with sound.

**Mascot:** a pixel cat (8×8 grid scaled to 56px) at the page edge from `lg`, decorative (`aria-hidden`).

**Blog list:** tag chips, then rows with a 140×90 cover, title, meta (`date · N min read · tag`) and an excerpt.

**Blog post (Ramx-style):** Back to Blog link, cover, serif title, dim subtitle, date and Share chip. Reading column about 660px, sticky table of contents (180px) from `lg`. Highlighted code on `--box` with a copy button, figures with italic captions, comments (giscus), three related posts, "View all blogs" filled chip, quote card, footer.

**Footer:** copyright, navigation links, social chips (GitHub, LinkedIn, Email).

## 7. Motion

Use the Motion library. **Everything that is drawn is visible at rest. Nothing loops forever.**

| Effect | Spec |
|---|---|
| Arrow draw | `pathLength` 0 to 1, about 0.9s, **once**, on first view (`once: true`, `amount: 0.4`). After that it stays fully drawn |
| Underline draw | same, about 0.7s, **once** |
| Replay | only when the user hovers or focuses the target or the note itself. Plays once, then stays visible. No timers |
| Note text | fade and slide up 8px, 0.7s, once on first appearance |
| Leaf | one gentle float (at most 5s) on first view and on hover, then still |
| Vinyl | rotates only while the user has pressed play |
| Theme change | no transition (`disableTransitionOnChange`) |

- No `repeat`, `repeatDelay` or `repeat: Infinity` on decorative elements. This keeps WCAG 2.2.2 (pause, stop, hide) satisfied.
- With `useReducedMotion()` or `prefers-reduced-motion: reduce`, everything renders fully drawn with no motion and no fade.

## 8. Imagery and icons

- Flat illustrations only: pixel banner, leaf, avatar. No stock photos.
- A real avatar photo replaces the "DS" placeholder (96px square, `--radius-avatar`). Replace the reference leaf with an **original** shape before launch.
- Icons are inline SVG with 1.5 to 3px strokes and `currentColor`. Use text arrows (↗, →). No emoji.
- Every image has descriptive `alt` text, or `aria-hidden` if decorative. Use `next/image` with explicit sizes.

## 9. Accessibility

- Text contrast of at least 4.5:1 (`--dim` and `--acc` pass on both backgrounds).
- **Focus ring:** 2px `--acc` outline with a 2px offset on every interactive element, set once with `:focus-visible` in `globals.css`. Never remove it.
- **Skip link:** a "Skip to content" link, hidden until focused, is the first element in the body. `<main id="main">`.
- Everything works with the keyboard. Use semantic landmarks (`header`, `nav`, `main`, `section`) and one h1.
- Touch targets are at least 40px.
- No horizontal scroll at 390px (except the GitHub graph and wide code blocks).

## 10. Content voice

- Terse and first person. Say "Software Developer", never "Full Stack Developer".
- Note format: `NN / Two words`, then one short line.
- Keep it factual and based on the resume. Do not invent metrics.

## 11. SEO and sharing

- Title `Name | Role in City`, under 60 characters. Description 140 to 160 characters with the name, city and main skills.
- JSON-LD `Person` and `WebSite`, a sitemap, `robots.txt` allowing AI crawlers, and `llms.txt`.
- Each page has a unique title, description, canonical URL and Open Graph image (1200×630).
- Keep `app/page.tsx` a Server Component. Put only hover handlers in small client wrappers.

## 12. Token block (`app/globals.css`)

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
:root{color-scheme:light;--bg:#fff;--fg:#222;--hd:#000;--dim:#666;--line:#ccc;--line-strong:#aaa;--box:#f3f3f3;--acc:#d62828;--col-w:640px;--hatch-w:2.5rem}
.dark{color-scheme:dark;--bg:#0e0e0e;--fg:#d0d0d0;--hd:#eee;--dim:#8a8a8a;--line:#333;--line-strong:#444;--box:#181818;--acc:#ff6b6b}
@media (min-width:1280px){:root{--hatch-w:3.5rem}}
@media (min-width:1536px){:root{--hatch-w:6rem}}
@theme inline{
  --color-bg:var(--bg);--color-fg:var(--fg);--color-hd:var(--hd);--color-dim:var(--dim);
  --color-line:var(--line);--color-line-strong:var(--line-strong);--color-box:var(--box);--color-acc:var(--acc);
  --radius-chip:6px;--radius-card:12px;--radius-avatar:16px;
  --font-serif:var(--font-instrument),Georgia,serif;--font-sans:var(--font-geist),system-ui,sans-serif;
  --font-mono:var(--font-geist-mono),ui-monospace,monospace;--font-hand:var(--font-caveat),cursive}
.hatch{background:repeating-linear-gradient(135deg,var(--line) 0 1px,transparent 1px 8px)}
:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
h1,h2,h3{text-wrap:balance}
p{text-wrap:pretty}
```

## 13. Do and don't

**Do**
- Define each value once (token or variable) and reuse it.
- Draw the grid once, as a single layer.
- Point every arrow at something, with the tip 8px before the edge line.
- Keep one filled chip per section.
- Test both themes at 390, 768, 1024, 1280, 1440 and 1920px, and with "Reduce motion" on.

**Don't**
- Add more fonts, more accent colors, shadows or gradient backgrounds.
- Use 2px rules, an 800px column, or any hard-coded copy of `--col-w`.
- Loop any animation forever, or hide an arrow or underline while it animates.
- Put text on the hatch, or leave a gap between a hatch strip and its edge line.
- Clip a note with `overflow` or `whitespace-nowrap`.
- Copy and paste chip, label or row class strings.

## 14. Implementation map

| Design system part | Where it lives |
|---|---|
| Tokens, hatch, focus ring, text wrapping | `app/globals.css` |
| Page grid, edge lines, hatch strips | `components/PageGrid.tsx` |
| Chip, SectionLabel, SectionHeading, Row, HatchDivider | `components/ui/` |
| Arrow annotation | `components/Note.tsx` |
| Hand-drawn underline | `components/Underline.tsx` |
| Leaf | `components/Leaf.tsx` |
| Always-on agent rules | `AGENTS.md` (repo root) |
| Guard script | `scripts/check-design-system.sh`, run with `bun run lint:ds` |

## 15. Change log

- **v2:** column 640px (was 800px); all rules 1px (were 2px); notes from `xl` with wrapping text and a fixed 104×44 arrow (tip 8px before the edge line); animation draws once and never loops, replays on hover only; leaf no longer loops; shared primitives, focus ring, skip link, `color-scheme`, radius tokens; `AGENTS.md` and a guard script added.
- **v1:** first version (800px column, looping animation).
