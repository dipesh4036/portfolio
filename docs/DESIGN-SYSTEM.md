# Design system: dipeshdev.site

Stack: Next.js 15, Tailwind v4, next-themes, Motion. Dark is the default theme; light is the toggle.
Tokens marked **(new)** are not in the code yet. Add them to `app/globals.css`.

## 1. Principles

1. **Swiss grid:** strict alignment, visible lines, heavy rules, small mono labels.
2. **Editorial:** big serif headlines, a serif lead paragraph, calm body text.
3. **Hand-made accents:** hatch strips, looped arrows, sketchy underlines. These are the personality, so use them sparingly.
4. **Quiet color:** neutral surfaces, one red accent, and the leaf gradient as the only image-like color.
5. **Mobile first:** one column on phones. Decorations that need margins (arrow notes, hatch strips) appear from `lg` (1024px) up.

## 2. Color tokens

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#0e0e0e` | `#ffffff` | page background |
| `--fg` | `#d0d0d0` | `#222222` | body text |
| `--hd` | `#eeeeee` | `#000000` | headings, key words, filled buttons, heavy rules |
| `--dim` | `#8a8a8a` | `#666666` | meta text, labels, captions |
| `--line` | `#333333` | `#cccccc` | dashed lines, borders, hatch |
| `--acc` | `#ff6b6b` | `#d62828` | arrows, notes, focus ring, links on hover |
| `--box` **(new)** | `#181818` | `#f3f3f3` | tiles, image placeholders, code blocks |
| `--line-strong` **(new)** | `#444444` | `#aaaaaa` | chip borders, input borders |

- Grid lines: `color-mix(in srgb, var(--hd) 14%, transparent)`.
- Never use pure `#000` or `#fff` for body text.
- The red accent is for hand-drawn marks and focus only. Do not use it for buttons or backgrounds.

**Illustration palette (the same in both themes)**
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
| Name (h1) | 36/1 → 48/1 at `sm` | serif, tracking `-0.02em` |
| Section heading (h2) | 30/1.1 | serif, 2px `--hd` top rule, 10px padding above |
| Lead | 20/1.35 → 24 at `sm` | serif, color `--hd` |
| Body | 16/1.7 | paragraphs that contain underlines need at least `leading-8` |
| Meta | 14/1.5 | color `--dim` |
| Section label | 11px mono, uppercase, tracking `.08em` | color `--dim`, 2px `--hd` top rule, 8px padding above |
| Chip / button | 12px mono | |
| Note title | Caveat 27/1 | format `NN / Title` |
| Note text | Caveat 20/1.1 | one line |

Rules: one h1 per page. Headings use serif only. Never bold the serif. Use `text-wrap: balance` on headings.

## 4. Spacing, radius, layout

- Base unit is 4px. Scale: 4, 8, 12, 16, 20, 24, 40.
- Section padding: `p-5` on mobile, `p-6` from `sm`. Gaps inside sections: 8 (chips), 12 (text), 16 (cards), 24 (columns).
- Radius: chips and buttons 6px, cards and tiles 12px, avatar 16px, round controls 50%.
- **Page layout:** at `lg` it is a 3-column grid `1fr | minmax(0,800px) | 1fr` with a 24px gap. The side columns hold the hatch strips (against the column edge lines) and the notes (outside the hatch). The content sits in the middle. Below `lg` it is one column and the notes are hidden.
- Breakpoints: 390 (design floor), 640 `sm`, 768 `md`, 1024 `lg` (notes and hatch appear), 1920 (check the wide layout).

## 5. Lines, grid and hatch

- **Column grid:** 12 columns across the content column only, drawn **once** on a full-height `PageGrid` layer behind everything.
- **Vertical edges:** 1px dashed `--line` at the left and right of the content column, continuous.
- **Horizontal rules:** 1px dashed `--line` between sections, running the **full viewport width**. A 4px dot sits where a rule meets an edge line.
- **Heavy rule:** 2px solid `--hd` above every section label and h2.
- **Hatch (left and right shading):** `repeating-linear-gradient(135deg, var(--line) 0 1px, transparent 1px 8px)`.
  - Two full-height strips sit **directly against the dashed edge lines**. One touches the left edge line and extends outward to the left. One touches the right edge line and extends outward to the right. There is no gap between a strip and its edge line.
  - Width: 40px at `lg`, 56px at `xl`, 96px at `2xl`. Hidden below `lg`.
  - Build them inside `PageGrid`: a centered 800px `relative` wrapper. The left strip is `absolute inset-y-0 right-full` and the right strip is `absolute inset-y-0 left-full`. Both use the `.hatch` class and `width: var(--hatch-w)`.
  - They run the full page height without breaks. The full-width horizontal rules cross over them.
  - The space outside the strips is empty margin, and that is where the notes sit.
  - 18px hatch divider bars between some sections use the same pattern, inside the column.
  - The hatch is always behind text and lines. Never put text on it.

## 6. Components

**Nav:** serif wordmark "dipesh." on the left. Right side: About and Contact (hidden below `sm`) and the theme toggle. Sticky on scroll is optional.

**Button / chip:**
- Outline: 1px `--line-strong`, 6px radius, 12px mono, padding 6×12, text `--hd`. On hover it inverts (`bg-hd text-bg`).
- Filled (primary, one per section): `bg-hd text-bg`.
- Active tab: the filled style.
- External links end with ` ↗`.
- Minimum touch target is 40px high on touch devices (44px preferred).

**Theme toggle:** a chip showing "Dark" or "Light". It sets the `dark` class through next-themes and has an `aria-label`.

**Profile row:** 80px avatar (96px from `sm`) with a 16px radius, the h1, and a dim one-line role: `Software Developer · Ahmedabad, India`. The visitor counter chip goes on the right (mono, `VISITORS 000,000`).

**Banner:** a pixel-art illustration, 150px tall, `object-fit: cover`, 6px radius, `image-rendering: pixelated`.

**About:** a serif lead paragraph, one body paragraph, and one filled button. The leaf (200×220, floating) sits on the right from `md`, and below the text on mobile. Underlined key words use the `U` component.

**Underline (`U`):** two sketchy strokes under the word, 1.5px, `currentColor`, positioned `bottom: -2px`. Use it only on key words, at most 4 per section. It never touches the next line of text.

**Note (arrow annotation):**
- Title `NN / Title` plus one line of text, in Caveat, color `--acc`.
- A looped arrow whose **head points at the target** and ends 6 to 10px from it.
- Left-side notes point right, right-side notes point left. The note is vertically centered on its target.
- The arrow crosses the hatch strip to reach the content. Draw it above the hatch, with the same path drawn first as a 6px `--bg` stroke (a halo) under the accent stroke, so it stays readable. The note **text** stays outside the hatch.
- Hidden below `lg`, and marked `aria-hidden`.
- Note names are unique, short, and plain: "01 / Light switch", "02 / Say hi", "03 / Key words", "04 / Now spinning", "05 / Pick a tab", "06 / Peek inside", "07 / Green squares", "08 / Tiny friend".

**Tech stack:** heading, then tab chips (All, Languages, Frontend, Backend, Databases, DevOps), then a wrapping grid of chips. Tabs filter the chips, and the active tab is filled. Skills come from the resume: React, Next.js, Node.js, Express, FastAPI, Flask, REST APIs, PostgreSQL, SQL, Python, JavaScript, Tailwind CSS, Git and GitHub.

**Project card:** 300×110 preview image (12px radius), title, one-line description, stack chips, and links. Two columns from `md`, one column on mobile. Feature Swing and Breakout first.

**Experience row:** logo box (44px), company in bold, role and dates in dim text, and an expand chevron.
1. Qurious Click, digital agency, Ahmedabad (current)
2. Lanatus Systems, Software Developer, Jun 2025 to Jun 2026
3. KJS Solution, Full Stack Developer Intern, Mar to May 2025

**GitHub activity:** 7 rows × 36 columns of 10px cells, 3px gap, 2px radius, 5 levels. It scrolls sideways on mobile.

**Music player (now playing):**
- 96px vinyl on the left, with a tonearm.
- It spins at 4s per turn while playing and stops when paused.
- Title 16px `--hd`, artist 12px mono `--dim`.
- Controls: previous and next (40px circles), play and pause (48px circle).
- A 3px progress bar with times underneath.
- Real `<button>`s with `aria-label`s. Never autoplay with sound.

**Mascot:** a pixel cat (8×8 grid scaled to 56px) at the page edge, from `lg`. It is decorative (`aria-hidden`).

**Blog list:** tag chips, then rows with a 140×90 cover, title, meta (`date · N min read · tag`) and a short excerpt.

**Blog post (Ramx-style):**
- Back to Blog link
- Cover image
- Serif title, a dim subtitle, then date and a Share chip
- Reading column about 660px wide
- Sticky table of contents (180px) on the right from `lg`
- Highlighted code blocks on `--box`, with a copy button
- Figures with italic captions
- Comments (giscus), related posts (3 rows with "Read more →"), a "View all blogs" filled button, and a quote card
- Footer

**Footer:** copyright, navigation links, social chips (GitHub, LinkedIn, Email).

## 7. Motion

Use the Motion library. Easing is `ease` for drawing and `easeInOut` for floating.

| Effect | Spec |
|---|---|
| Arrow and underline draw | `pathLength` 0 to 1, about 1.3s, on **every** viewport entry (`once: false`, `amount: 0.6`), a replay about every 6s while visible, and on hover or focus of the target |
| Note text | fade and slide up 8px, 0.7s, on every entry |
| Leaf float | translateY 5px, 4s loop, pause off screen |
| Vinyl | rotate 360° in 4s linear, only while playing |
| Theme change | no transition (`disableTransitionOnChange`) |

With `useReducedMotion()`, everything renders fully drawn with no motion.

## 8. Imagery and icons

- Flat illustrations only: pixel banner, leaf, avatar. No stock photos.
- A real avatar photo replaces the "DS" placeholder, as a 96px square with a 16px radius. Use a **new, original** leaf shape before launch instead of the reference one.
- Icons are inline SVG with 1.5 to 3px strokes and `currentColor`. Use text arrows (↗, →). No emoji.
- Every image has descriptive `alt` text, or `aria-hidden` if decorative. Use `next/image` with explicit sizes.

## 9. Accessibility

- Text contrast of at least 4.5:1 (checked: `--dim` and `--acc` pass on both backgrounds).
- Focus ring: 2px `--acc` outline with a 2px offset on every interactive element. Never remove it.
- Everything works with the keyboard. Use semantic landmarks (`header`, `nav`, `main`, `section`) and one h1.
- The mobile layout works at 390px with no sideways scrolling, except the GitHub graph and wide code blocks.

## 10. Content voice

- Terse and first person. Say "Software Developer", never "Full Stack Developer".
- Note format: `NN / Two words`, then one short line.
- Keep it factual and based on the resume. Do not invent metrics.

## 11. SEO and sharing tokens

- Title: `Name | Role in City`, under 60 characters. Description: 140 to 160 characters, with the name, city and main skills.
- JSON-LD `Person` and `WebSite`, a sitemap, `robots.txt` allowing AI crawlers, and `llms.txt`.
- Each page has a unique title, description, canonical URL and Open Graph image (1200×630, dark, name and role).

## 12. Tailwind v4 token block

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
:root{--bg:#fff;--fg:#222;--hd:#000;--dim:#666;--line:#ccc;--acc:#d62828;--box:#f3f3f3;--line-strong:#aaa}
.dark{--bg:#0e0e0e;--fg:#d0d0d0;--hd:#eee;--dim:#8a8a8a;--line:#333;--acc:#ff6b6b;--box:#181818;--line-strong:#444}
@theme inline{
  --color-bg:var(--bg);--color-fg:var(--fg);--color-hd:var(--hd);--color-dim:var(--dim);
  --color-line:var(--line);--color-acc:var(--acc);--color-box:var(--box);--color-line-strong:var(--line-strong);
  --font-serif:var(--font-instrument),Georgia,serif;--font-sans:var(--font-geist),system-ui,sans-serif;
  --font-mono:var(--font-geist-mono),ui-monospace,monospace;--font-hand:var(--font-caveat),cursive}
.hatch{background:repeating-linear-gradient(135deg,var(--line) 0 1px,transparent 1px 8px)}
:root{--hatch-w:2.5rem}
@media (min-width:1280px){:root{--hatch-w:3.5rem}}
@media (min-width:1536px){:root{--hatch-w:6rem}}
```

## 13. Do and don't

**Do**
- Draw the grid once, as a single layer.
- Point every arrow at something.
- Keep one filled button per section.
- Test both themes at 390, 768, 1280 and 1920px.

**Don't**
- Add more fonts, more accent colors, shadows or gradient backgrounds.
- Underline more than a few words per section.
- Put text over the hatch, or leave a gap between a hatch strip and its edge line.
- Use an arrow that points at nothing.
