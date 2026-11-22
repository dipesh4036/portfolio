# Antigravity prompt: fix lines, arrows, underlines and animation

Project: dipeshdev.site (Next.js 15 App Router, Tailwind v4, next-themes, TypeScript).
Files involved: `app/globals.css`, `app/page.tsx` (the `Row` component), `components/Note.tsx`, `components/Underline.tsx`.

**Do not change** the copy, fonts, colors, SEO files (`layout.tsx`, `robots.ts`, `sitemap.ts`, `llms.txt`) or the 800px content column width.

## What is wrong (seen at 1920px, light theme)

1. The Swiss grid lines are faint and cut into separate pieces per section. The horizontal section lines stop at the content column instead of running across the whole page.
2. The looped arrows point at empty space below their notes, not at the thing the note describes.
3. The hand-drawn underlines in the second About paragraph sit between the lines of text and touch the next line ("Qurious Click", "digital agency", "Ahmedabad").
4. The animations do not replay. The arrows and underlines should animate every time they appear, not only once.

## Fix 1: lines (Swiss grid)

- Add one `<PageGrid />` layer inside the page wrapper: `absolute inset-0 pointer-events-none z-0`, full page height. Draw the grid there once, not per `Row`.
  - 12 vertical column lines across the 800px content column only, using `repeating-linear-gradient` with `color-mix(in srgb, var(--hd) 14%, transparent)`. They must be clearly visible but subtle in both light and dark themes.
  - Two continuous 1px dashed vertical lines at the left and right edges of the content column.
- Remove the `grid12` class and the left and right borders from `Row`, so lines are not duplicated or cut at each section.
- Horizontal lines: put a 1px dashed line (`border-line`) between every section, **running the full viewport width**, through the hatch gutters and behind the notes. Put it on a full-width wrapper around each `Row`, not inside the column.
- Add a small dot (4px, `bg-dim`) where the horizontal lines meet the two vertical edge lines.
- Move the hatch strips (`.hatch`) so they sit **directly against the two dashed edge lines**: the left strip touches the left edge line and extends outward to the left, and the right strip touches the right edge line and extends outward to the right. There must be no gap.
  - Build them inside `PageGrid`, in a centered 800px `relative` wrapper: left strip `absolute inset-y-0 right-full`, right strip `absolute inset-y-0 left-full`. Width is `var(--hatch-w)`: 40px at `lg`, 56px at `xl`, 96px at `2xl`. Hidden below `lg`.
  - Add the `--hatch-w` variable and its media queries to `globals.css`. Remove the old 28px strips at the far page edges from `page.tsx`.
  - The strips run the full page height. The horizontal rules cross over them, and no text sits on them.

## Fix 2: arrows

- Each `Note` must point at its target. The arrow tip must end 6 to 10px from the target's edge:
  - left-side notes point right toward the content
  - right-side notes point left toward the content
- Vertically center each note on its target element. Place the arrow beside or below the text and rotate the looped arrow so the **arrow head faces the content**, not straight down. A small hand-drawn curve with a loop is fine, but the head direction must be correct.
- The arrow crosses the hatch to reach the content. Draw it above the hatch, with the same path drawn first as a 6px `var(--bg)` stroke (a halo) under the accent stroke, so it stays readable. The note text stays outside the hatch.
- Keep the Caveat font, the number and title style (`01 / Light switch`) and the accent color.
- Keep the notes hidden below `lg`. The underlines and grid lines must still work on mobile (390px).

## Fix 3: underlines

- In `Underline.tsx`, move the strokes closer to the text: `bottom: -2px`, height 6px, stroke width 1.5px, `currentColor`.
- Give paragraphs that contain underlined words `leading-8` (or more) so the underline never touches the next line.
- Check that nothing overlaps descenders (p, g, y) on the line below, at 390px, 768px and 1280px.

## Fix 4: animation (replays every time)

- Run `npm i motion`. Make `Note` and `Underline` client components and animate with `motion.path`, `pathLength` from 0 to 1.
- Remove the CSS `.draw` animation and its keyframes from `globals.css`.
- Behavior:
  1. Draw in **every time** the element enters the viewport: `whileInView` with `viewport={{ once: false, amount: 0.6 }}`. Reset when it leaves.
  2. While visible, replay the draw about every 6 seconds.
  3. Replay on hover or focus of the target element.
  4. Fade and slide the note text in on every entry.
- With `useReducedMotion()`, render everything fully drawn, with no motion. Test with the OS "Reduce motion" setting both on and off.
- Keep the leaf's slow float, and pause it when it is off screen.

## Done when

- [ ] Grid lines are continuous top to bottom, and horizontal lines span the full width, in both themes.
- [ ] Hatch strips touch the left and right edge lines with no gap, run the full page height, and are hidden below `lg`.
- [ ] Every arrow tip touches or nearly touches its target, and stays readable where it crosses the hatch.
- [ ] No underline overlaps another line of text at 390, 768 and 1280px.
- [ ] Arrows and underlines redraw on every scroll in, and on hover.
- [ ] `npm run typecheck` and `npm run build` pass, and there are no hydration warnings.
