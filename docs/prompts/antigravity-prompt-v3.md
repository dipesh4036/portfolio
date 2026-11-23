# Antigravity prompt v3: review fixes, then every remaining section and the blog

Repo: `github.com/dipesh4036/portfolio`, branch **`dev-main`**, reviewed at commit `c884e7a`.
Save this prompt as `docs/prompts/antigravity-prompt-v3.md`.

**State of the code:** `bun run typecheck` and `bun run lint:ds` both pass, the page is a Server Component, the primitives in `components/ui/` exist, and `docs/DESIGN-SYSTEM.md` is identical to the v2 file. The problems below are design and behavior issues that the type check and the guard script cannot catch.

**Work in three phases, in order. Commit Phase 1 before touching any code, and finish Phase 2 before starting Phase 3.**

1. **Phase 1:** update the design system and agent rules.
2. **Phase 2:** fix the code review findings (hatch width, arrow placement and more).
3. **Phase 3:** build every remaining section of the home page and the whole blog.

## Phase 1: update the design system and agent rules first

Edit `docs/DESIGN-SYSTEM.md` (and keep `AGENTS.md` in sync). Commit: `docs: design system v3`.

1. **Hatch width (section 5 and the token block):** `--hatch-w` becomes `1.5rem` (24px) at `lg`, `2rem` (32px) at `xl` and `2.5rem` (40px) at `2xl`. Update every place that mentions 40, 56 or 96px.
2. **Note placement (section 6, Note):** replace the placement and arrow rules with this:
   - The note is anchored by its **arrow tip**, not by its text block. The tip's vertical center equals the vertical center of the **target element** (or a given `targetY`).
   - The **tip stops 8px before the target element's edge**, not before the column line. The arrow crosses the dashed edge line and the section padding (about 16px past the line at `sm` and up).
   - The text sits above or below the arrow (`textPlacement: "above" | "below"`, default `above`). The text is positioned relative to the arrow, so layout never depends on the text height.
   - **No part of a note may extend above the top of the page or get clipped.** The first (header) note uses `below`.
   - The halo (6px `--bg` stroke) is animated together with the accent stroke, never drawn in advance.
3. **Components (section 6):** `SectionLabel` renders a real `h2` (styled as the small mono label), so every section has a heading.
4. **Accessibility (section 9):** below `sm`, the dashed column edge lines are hidden (they would sit on the screen edge).
5. **Guard script (section 14):** list the new `lint:ds` checks from item 9 below.
6. **`AGENTS.md`:** change the notes rule to "the arrow tip stops 8px before the target element", and add "never clip or hide notes".
7. **Sections (section 6 and section 14):** add the Phase 3 components and files (for example `MusicPlayer`, `TechStack`, `GithubGraph`, `SiteNav`, `SiteFooter`, the blog pages, the `content/` folder) as you build them, and keep the doc consistent with the code.
8. **Change log:** add a v3 entry.

## Phase 2: fix the code

### What the screenshot showed (right side of the header at 1536px or wider, light theme)

- The hatch strip is about 96px wide, which is too heavy next to a 640px column.
- The note title "01 / Light switch" is **cut off at the top of the page**.
- The arrow does not point at the Theme chip. It ends near the row's bottom rule, a long way below the chip.

### Review findings

| # | Where | Problem | Fix |
|---|---|---|---|
| 1 | `globals.css` | `--hatch-w` of 96px at `2xl` is too wide. | Use 24, 32 and 40px (Phase 1). |
| 2 | `Note.tsx` | The container uses `top-1/2 -translate-y-1/2`, so the **whole block (text and arrow, about 115px)** is centered on the row. On a short row like the nav (about 72px) about 50px sticks out above the page and is clipped. | Anchor on the arrow instead (see "Note geometry" below). |
| 3 | `Note.tsx` | The arrow sits below the text, so its tip is about 35px **below** the row center. It is never level with the target. | Same fix. |
| 4 | `Note.tsx` | The tip ends 8px from the column line, but targets (the Theme chip, the avatar, the key paragraph) sit about 24px inside the padding. The arrow points at the line, not at the target. | Tip 8px before the target element (Phase 1, item 2). |
| 5 | `Note.tsx` | The halo path is a plain static stroke. While the accent path draws, the full arrow-shaped halo is already visible and cuts a ghost outline through the hatch. | Animate the halo's `pathLength` with the same timing, or fade it in sync. |
| 6 | `Note.tsx`, `Underline.tsx` | `onFocus` on `aside aria-hidden` and on a plain `span` never fires (they are not focusable). | Remove them. Keyboard replay already works through `ReplayTarget`'s `onFocusCapture`. |
| 7 | `Note.tsx` | `aside` is the wrong element for a decorative note. | Use a `div` with `aria-hidden="true"`. |
| 8 | `Note.tsx`, `ReplayTarget.tsx`, `ThemeToggle.tsx` | Replay uses global `window` custom events and ids typed by hand (`"01"`, `"02"`, `"03"`). A typo silently breaks a replay. | Replace with a small React context (`NoteReplayProvider`, `useNoteReplay(id)`). The ids live in one typed list. |
| 9 | `Row.tsx` | The `align` prop does nothing (`items-start` is on a non-flex div), and `id` is unused. `Note` also has its own `position` prop, so there are two overlapping ways to place a note. | Remove `align`, `id` and `position`. Notes use `targetY` and `textPlacement` instead. |
| 10 | `Chip.tsx` | `next/link` is used for external and `mailto:` links. | Use a plain `<a>` for `http(s):` and `mailto:` links. For `http(s)`, add `target="_blank"` and `rel="noopener noreferrer"`. Keep `rel="me"` for the profile links. Use `Link` only for internal and hash links. |
| 11 | `ThemeToggle.tsx` | The label changes from "Theme" to "Dark" or "Light" after mount, so the chip changes width (layout shift). | Reserve the width (`min-w-[4.5rem]`) and keep the same label before and after mount. |
| 12 | `SectionLabel.tsx` | It renders a `<p>`, so About and Contact are not headings. The page outline is just one h1. This hurts accessibility, SEO and AI crawlers. | Render an `h2` (add an `as` prop, default `h2`). Keep the label styling. |
| 13 | `PageGrid.tsx` | Below 640px the column is full width, so the dashed edge lines sit exactly on the screen edges. | `border-x` only from `sm` up. |
| 14 | `scripts/check-design-system.sh` | The guard misses several rules the design system forbids. | Add the checks in item 9 below. |

### Note geometry (rewrite `Note.tsx`)

- Props: `n`, `title`, `text`, `side`, `targetY` (default `"50%"`, or a pixel value for tall rows), `textPlacement` (default `"above"`), and `reach` (default `16`, how many px the arrow crosses past the column line toward the target).
- Anchor: an absolutely positioned child of the Row's `relative` column wrapper (as now). Position its **arrow wrapper** at `top: targetY` with `translateY(-22px)`, so the arrow's vertical center (the tip) sits at `targetY`.
- Horizontal: for left notes the arrow's right end (the tip) is `reach` px inside the column (`right: calc(100% - reach)`). Right notes mirror this.
- Text: an absolutely positioned block attached to the arrow wrapper, `bottom-full mb-1` for `above` or `top-full mt-1` for `below`. Its width is `min(220px, gutter - (hatch + 16px) - 16px)` and it wraps. It stays at least `hatch + 16px` away from the column line, so it never sits on the hatch.
- Per page: note 01 (header) uses `textPlacement="below"` and the default `targetY`. Note 02 points at the profile row center. Note 03 uses a pixel `targetY` that lands on the first line of the About lead paragraph.
- Arrow SVG, stroke and path stay as they are (104×44, 2px stroke, `viewBox="0 0 104 44"`). Flip only for right notes.
- Check: at 1280, 1440 and 1920px, the whole note is visible in all three notes, nothing is above `y = 0`, and the arrow tip is within 8px of its target.

### Other fixes

9. **Guard script:** extend `scripts/check-design-system.sh` so it also fails on:
   - `whitespace-nowrap` in `components/Note.tsx`
   - `overflow-x-hidden` on the page wrapper
   - `preserveAspectRatio="none"` outside `Underline.tsx`
   - a hard-coded `640px` outside `globals.css`
   - ad-hoc radius classes (`rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`) in `components/` and `app/page.tsx`
   - `aside` used as a note element
   - an `h2` count of zero in `app/page.tsx` (use `grep -c "SectionLabel"` as a proxy)
10. **Docs and AGENTS:** make sure Phase 1 edits match what you implemented.

## Phase 3: build every remaining section (home sections and the blog)

**Rules for every item below:**
- Read `docs/DESIGN-SYSTEM.md` first. Use the primitives (`Row`, `SectionHeading`, `SectionLabel`, `Chip`, `HatchDivider`) and tokens only. No raw hex outside illustration files. No infinite loops. Touch targets at least 40px. Mobile first.
- Put all text and data in typed files under `content/` (never hard-code it in JSX). Do not invent facts, links, metrics or screenshots. Where something is missing, add a `// TODO(owner):` comment and render a clean fallback.
- One section per commit (for example `feat: tech stack section`). After each, screenshot at 390, 768, 1280 and 1920px in both themes.
- Update the `lint:ds` allowlist for new illustration files (`Banner`, `Mascot`, `ProjectPreview`, `GithubGraph`, `Vinyl`).

### 3.0 Foundations

1. **Route group:** move the pages into `app/(site)/` with a shared layout that holds the skip link, `PageGrid`, `SiteNav` and `SiteFooter`. Home (`/`) and the blog (`/blog`, `/blog/[slug]`) all use it. The nav note (01) shows only on `/` (a small client component that checks the pathname).
2. **`SiteNav`:** wordmark "dipesh.", chips About, Projects, Blog, Contact, a `⌘K` chip and the theme toggle. On the home page the hash links are `#about` and so on. On other pages they are `/#about` and so on. Below `sm` replace the chips with an accessible `<details>` "Menu" chip that lists the links.
3. **Data files:** `content/site.ts` (name, role, location, links), `content/stack.ts`, `content/projects.ts`, `content/experience.ts`, `content/tracks.ts`, `content/quote.ts`.
4. **Dependencies (`bun add`):** `next-mdx-remote-client`, `gray-matter`, `reading-time`, `remark-gfm`, `rehype-slug`, `rehype-pretty-code`, `shiki`, `github-slugger`, `@giscus/react`, `@supabase/supabase-js`, `cmdk`. Do not use `next-mdx-remote` (poorly maintained as of 2025; the maintained fork is `next-mdx-remote-client`).
5. **Env:** add `.env.example` with `NEXT_PUBLIC_SITE_URL=https://dipeshdev.site`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `GITHUB_TOKEN`, `NEXT_PUBLIC_GISCUS_REPO`, `NEXT_PUBLIC_GISCUS_REPO_ID`, `NEXT_PUBLIC_GISCUS_CATEGORY`, `NEXT_PUBLIC_GISCUS_CATEGORY_ID`. Secrets are read only on the server. Every feature must degrade gracefully when its env vars are missing (hide the feature or show a dash, never crash the build).
6. **Docs:** create `docs/SETUP.md` (Supabase SQL, giscus, GitHub token, Vercel env vars, DNS for `dipeshdev.site`) and `docs/WRITING-POSTS.md` (see 3.10).

### 3.1 Home page order and notes

| # | Section | Margin note (xl and up) |
|---|---|---|
| 1 | Nav | 01 / Light switch |
| 2 | Banner | none |
| 3 | Profile row (avatar, h1, role, visitor counter) | 02 / Say hi |
| 4 | About (lead, body, key words, leaf) | 03 / Key words |
| 5 | Contact chips | none |
| 6 | Now playing | 04 / Now spinning |
| 7 | `HatchDivider` | none |
| 8 | Tech stack | 05 / Pick a tab |
| 9 | Projects | 06 / Peek inside |
| 10 | `HatchDivider`, then Experience | none |
| 11 | GitHub activity | 07 / Green squares |
| 12 | Latest writing | none |
| 13 | Footer (with mascot) | 08 / Tiny friend |

Keep the note ids in one typed list. Every note follows the v3 geometry (arrow tip 8px before its target element). Notes are hidden below `xl`.

### 3.2 Banner, profile row and visitor counter

- **Banner:** a `Banner` SVG component (the pixel waterfall from the wireframe), 150px tall at `sm` and up (120px on mobile), `preserveAspectRatio="xMidYMid slice"`, `shape-rendering="crispEdges"`, with `role="img"` and an `aria-label`. Sits inside the first column row, below the nav.
- **Profile row:** keep the avatar placeholder (`DS`) until a photo exists. Add `content/site.ts` field `avatar?: string`; when set, render it with `next/image` (96px, `--radius-avatar`).
- **Visitor counter chip:** `VISITORS 000,000` (mono), formatted with `Intl.NumberFormat("en-IN")`, on the right of the profile row (wraps under the role on mobile). Anonymous unique visitors via Supabase:
  - SQL (put it in `docs/SETUP.md`):
    ```sql
    create table public.visitors (id uuid primary key, first_seen timestamptz not null default now());
    alter table public.visitors enable row level security;

    create or replace function public.register_visit(p_id uuid) returns bigint
    language plpgsql security definer set search_path = public as $$
    begin
      insert into public.visitors (id) values (p_id) on conflict (id) do nothing;
      return (select count(*) from public.visitors);
    end $$;

    create or replace function public.visitor_count() returns bigint
    language sql security definer set search_path = public as $$ select count(*) from public.visitors; $$;

    revoke all on function public.register_visit(uuid), public.visitor_count() from public, anon, authenticated;
    grant execute on function public.register_visit(uuid), public.visitor_count() to service_role;
    ```
  - `app/api/visit/route.ts` (POST): read the `vid` cookie; if missing, create `crypto.randomUUID()` and set it (`httpOnly`, `secure`, `sameSite: "lax"`, one year, path `/`). Skip registering when the user agent matches `/bot|crawl|spider|preview|headless/i`. Call `register_visit` with the service-role client (server only). Return `{ count }`.
  - A `VisitTracker` client component posts once per tab session (guard with `sessionStorage`). The displayed count is read on the server with `unstable_cache` and `revalidate: 60`.
  - If env vars are missing, show `VISITORS —`. Store no IP address or fingerprint. Add one short line in the footer: "Anonymous visit counter. No IP stored."

### 3.3 Now playing (music player)

Build the **own-MP3 version** (not Spotify). Files: `components/MusicPlayer.tsx` (client), `components/Vinyl.tsx`, `content/tracks.ts` (`title`, `artist`, `year`, `src`).

- Layout (from the wireframe): 96px vinyl (72px on mobile) with a tonearm, a mono "Now playing" label, the title (16px, `--hd`), the artist (12px mono, `--dim`), then previous, play/pause (48px) and next (40px) circles, a seek bar and the two times.
- Real `<audio preload="none">`. **Never autoplay.** Play and pause toggle with the button (Space and Enter work). Previous and next appear only when there is more than one track. Pause on unmount.
- Seek bar: a styled `<input type="range">` with `aria-label="Seek"` and `aria-valuetext` as `m:ss of m:ss`, never a div.
- The vinyl spins (4s per turn) **only while playing** (toggle `animation-play-state`). With reduced motion it stays still but the audio still works.
- `MediaSession` metadata (title, artist) for lock-screen controls.
- If `tracks` is empty or a file is missing, **hide the whole section**. Do not ship copyrighted audio. In `docs/SETUP.md`, tell the owner to add an MP3 he has the rights to (his own, or a public-domain recording) in `public/audio/` and register it in `content/tracks.ts`.

### 3.4 Tech stack

- `SectionHeading` "Tech Stack", then an accessible tablist: tabs **All, Languages, Frontend, Backend, Databases, DevOps** (`role="tablist"`, `role="tab"`, `aria-selected`, arrow-key navigation, `role="tabpanel"`). The tab row scrolls sideways on mobile (`overflow-x-auto`) with 40px targets. The active tab uses the `filled` chip style.
- Below it, a wrapping grid of text-only chips (no logos). Filtering is instant with at most a short fade; no looping motion.
- Data, from the resume and projects:
  - Languages: JavaScript, Python, SQL
  - Frontend: React, Next.js, HTML, CSS, Tailwind CSS, Material UI, React Query
  - Backend: Node.js, Express, Nest.js, FastAPI, Flask, REST APIs
  - Databases: PostgreSQL, MySQL, Supabase
  - DevOps: Git, GitHub, Vercel, Render
  - If he also uses TypeScript, he will add it to `content/stack.ts`. Do not add it yourself.

### 3.5 Projects

- `SectionHeading` "Projects". A grid of `<article>` cards: one column on mobile, two from `md`. **Swing** is featured and spans both columns at `md` and up.
- Each card: a 16:10 preview (`ProjectPreview` SVG illustration per project, or `image` when set, with `next/image` and `alt`), `h3` title, one-line description, small stack chips (not interactive), and `Live ↗` and `Code ↗` chips when links exist. Hover or focus on the card shows the 1px `--hd` border (no motion).
- `content/projects.ts`, in this order, using only the facts below:
  1. **Swing:** a dashboard he is building for his own personal use. Code: `https://github.com/dipesh4036/swing`. Live: `https://swing.dipeshdev.site`. `// TODO(owner): add a one-line description of what it shows and its stack.`
  2. **Breakout:** NSE/BSE stock screener with candlestick charts and volume, automatic trendline and breakout detection, sector, IPO and VCP screeners, and a nightly Gemini AI scan with Telegram alerts. Stack: React, Node.js, Express, PostgreSQL, Vercel, Render. `// TODO(owner): add live and code links if public.`
  3. **FutureSnoops:** Figma designs turned into pixel-perfect React and MUI components; a virtualized masonry grid with a dynamic column count for fashion images; drag and drop; infinite scroll with a custom hook (lodash throttle) and React Query.
  4. **Auto-hub:** responsive React pages for tracking due and overdue vehicle maintenance, with tables and filters; multi-tenant architecture with automatic tenant detection from the subdomain; service image uploads to Supabase storage buckets.
  5. **SuperMarket Management System:** React, Tailwind CSS and Nest.js; add-record screens, month-wise and store-wise cash balance screens, profit and loss reports, tables and filters.

### 3.6 Experience and education

- `SectionHeading` "Experience". Each row is a native `<details>`/`<summary>` (works without JavaScript): a 44px monogram box (`QC`, `LS`, `KJ`, `bg-box`), company in bold, role and dates in `--dim`, and a chevron that rotates when open (no transition under reduced motion). The first (current) row is open by default.
- Content, only from the resume and what the owner said:
  1. **Qurious Click**, digital agency, Ahmedabad. Role: `Software Developer` and start date: `// TODO(owner): confirm title and start date`. Dates show "Present".
  2. **Lanatus Systems**, Software Developer, Jun 2025 to Jun 2026. Worked across multiple client projects in fashion tech, retail management and vehicle services, with partial contributions to an e-commerce price scraper and an enterprise Q&A platform. Built reusable UI components for speed and consistency. Integrated REST APIs and handled data management on the frontend. Improved performance and user experience across projects.
  3. **KJS Solution**, Full Stack Developer Intern, Mar 2025 to May 2025. Built and maintained frontend features with React.js. Integrated RESTful APIs and built responsive interfaces.
- Under the rows, a non-expandable **Education** line: B.Tech in Computer Science, Parul University, Vadodara (Dec 2021 to May 2025).

### 3.7 GitHub activity

- `components/GithubGraph.tsx` (server component) fetches the last 36 weeks from the GitHub GraphQL API on the server with `GITHUB_TOKEN`: `user(login: "dipesh4036") { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } }`. Use `fetch` with `next: { revalidate: 86400 }`. Never expose the token to the client.
- Render 7 rows by 36 columns of 10px cells (3px gap, 2px radius). Map `contributionLevel` (`NONE` to `FOURTH_QUARTILE`) to the five graph colors from the design system. The graph scrolls sideways on mobile.
- Accessibility: `role="img"` with an `aria-label` such as "N contributions in the last 36 weeks". Show the total under the graph, plus a `GitHub ↗` chip.
- If the token or the request fails, hide the graph and keep the chip. Do not crash the build.

### 3.8 Latest writing, footer and mascot

- **Latest writing (home):** the three newest posts as cards (16:9 cover, title, date, reading time) and a filled "View all blogs" chip to `/blog`. Hide the section when there are no posts.
- **`SiteFooter`:** columns NAVIGATE (Home, About, Projects, Blog, Contact) and CONNECT (GitHub, LinkedIn, Email chips), then "© 2026 Dipesh Sojitra" and the anonymous-counter line. On the home page the footer row carries note 08.
- **`Mascot`:** the pixel cat (8×8 `rect` grid scaled to 56px, `aria-hidden`), standing on the footer's top rule in the left gutter from `lg`. It does not loop. On hover it makes one small hop (once, no repeat, none under reduced motion).

### 3.9 Command palette (⌘K)

- Use `cmdk` in a dialog opened by Cmd+K or Ctrl+K and by the nav `⌘K` chip (show `Ctrl K` on non-Mac). Focus is trapped, Esc closes, and focus returns to the chip.
- Groups: **Pages** (Home, About, Projects, Blog, Contact), **Posts** (all published posts), **Links** (GitHub, LinkedIn, Email), **Actions** (Toggle theme, Copy email).
- Style it with tokens: `--box` panel, 1px `--line-strong` border, `--radius-card`, an overlay of `bg-bg/80`. No motion beyond a short fade (none under reduced motion).

### 3.10 Blog

**Content model:** posts are MDX files in `content/blog/<slug>.mdx`; images are in `public/blog/<slug>/`.

```mdx
---
title: "How to learn without a syllabus"
description: "One-line subtitle shown under the title and used as the meta description."
date: 2026-11-22
updated: 2026-11-23        # optional
cover: /blog/how-to-learn/cover.png
coverAlt: "Short description of the cover"
tags: [learning, web]
draft: false
---
```

- `lib/blog.ts` with typed functions: `getAllPosts()` (reads the folder with `gray-matter`, drops `draft: true` in production, sorts by date descending, adds reading time with `reading-time`), `getPost(slug)`, `getRelated(slug, 3)` (most shared tags, then newest), and `getHeadings(source)` (h2 and h3 with ids from `github-slugger`, matching `rehype-slug`). Validate the frontmatter and fail the build with a clear message if a required field is missing.
- Add one sample post, `content/blog/hello-world.mdx`, that explains how to add a post (marked as a sample the owner can delete).
- Render with `next-mdx-remote-client/rsc` and the plugins `remark-gfm`, `rehype-slug` and `rehype-pretty-code` (dual themes, `github-light` and `github-dark`, switched by the `.dark` class). Provide an MDX components map: `h2` and `h3` (serif, same rule as `SectionHeading`), `p`, `a` (external links open in a new tab), `ul`/`ol`, `blockquote`, `table` (scrolls sideways), `hr`, `pre` (the `CodeBlock` client component with a copy button and an `aria-live` "Copied" message), and `img` plus a `<Figure src alt caption width height />` component (`next/image`, italic caption).
- **`/blog` (list):** `SectionHeading` "Blog" and a one-line intro, tag chips (All plus every tag; a small client filter), then rows: 140×90 cover (stacked above the text on mobile), title, meta (`<time>`, reading time, first tag) and excerpt. The whole row is one link (a stretched link, not nested anchors). Empty state: "No posts yet." Metadata and a `Blog` JSON-LD are set.
- **`/blog/[slug]` (post):** `generateStaticParams` and `dynamicParams = false`.
  1. "Back to Blog" chip.
  2. Cover with `next/image` (`priority`, `--radius-card`, explicit sizes).
  3. `h1` serif title, dim subtitle, then the meta row (`<time>`, reading time, tags) and a **Share** chip (`navigator.share` when available, otherwise copy the link with an `aria-live` "Copied" confirmation).
  4. The article, in the `--col-w` (640px) column, body at `62ch` measure.
  5. **Table of contents:** from `xl`, sticky in the right gutter, 180px wide, text-only, highlighting the current heading with `IntersectionObserver`. Below `xl` it is a `<details>` "On this page" above the article.
  6. **Comments:** a `Comments` client component using `@giscus/react`, lazy loaded, `mapping="pathname"`, theme synced with next-themes (`light` or `dark`). Hidden when the giscus env vars are missing.
  7. **Related posts:** up to three rows (title, one-line description, date, "Read more →").
  8. A filled "View all blogs" chip, then the **quote card** from `content/quote.ts` (mono italic quote and author), then the footer.
- **SEO for every post:** `generateMetadata` (title, description, canonical, Open Graph and Twitter using the cover, or a generated `opengraph-image.tsx` when there is no cover), `BlogPosting` JSON-LD (`headline`, `description`, `datePublished`, `dateModified`, `image`, `keywords` from tags, `author` as the `Person` by `@id`) and a `BreadcrumbList`.
- **`docs/WRITING-POSTS.md`:** how to add, edit, hide (`draft: true`) and delete a post; where images go (`public/blog/<slug>/`); the frontmatter template; the markdown, `![alt](/blog/<slug>/file.png)` and `<Figure />` syntax; code fences with a language; then `git push` and Vercel deploys.

### 3.11 SEO and AI discoverability

- `app/sitemap.ts`: the home page plus every post (`lastModified` from `updated ?? date`).
- `app/feed.xml/route.ts`: an RSS feed of all posts, linked from the layout with `<link rel="alternate" type="application/rss+xml">`.
- Replace the static `public/llms.txt` with `app/llms.txt/route.ts` that lists the site facts, the sections and every post (title, URL, description). Keep `robots.ts` allowing the AI crawlers (GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended).
- Heading hierarchy: one `h1` per page; sections are `h2`; project, experience and post titles are `h3`. Every image has meaningful `alt` text.
- Add `app/icon.svg` (a simple "dipesh." monogram) and make sure every page has a unique title, description and canonical URL.
- Server-render all content. The text of each section must be in the HTML source (`view-source`), not injected only by client scripts.
- Targets: Lighthouse mobile scores of at least 95 for Performance, Accessibility, Best Practices and SEO. LCP under 2.5s. No layout shift from fonts or the counter.

### 3.12 Docs and agent rules

- Update `docs/DESIGN-SYSTEM.md` (section 6 components and section 14 map) for everything added in Phase 3, and keep it free of contradictions.
- Update `AGENTS.md`: all content lives in `content/`, secrets only in env, never ship copyrighted audio, and the feature-fallback rule.
- Extend `lint:ds` with a simple check: fail if `app/(site)/page.tsx` contains a string literal longer than 80 characters (long copy must come from `content/`). The `Banner`, `ProjectPreview`, `Mascot`, `Vinyl` and `GithubGraph` files are the only places allowed to contain raw hex colors.

## Verify before you finish

Use the browser. Take screenshots at **390, 768, 1024, 1280, 1440 and 1920px**, in light and dark, and zoom in on the header note.

- [ ] The hatch strip is 24px at `lg`, 32px at `xl` and 40px at `2xl`, touches the edge line, and never sits under text.
- [ ] Note 01 is fully visible (nothing above the page top). Its arrow tip is within 8px of the Theme chip.
- [ ] Notes 02 and 03 have tips within 8px of the profile row and the About lead paragraph.
- [ ] While an arrow draws, there is no ghost outline in the hatch. The halo draws with it.
- [ ] Hover or keyboard focus on a target replays its note once, then the note stays visible. Nothing loops.
- [ ] External links open in a new tab with `rel="noopener noreferrer"`. The Theme chip does not change width after load.
- [ ] The page outline shows h1, then an h2 for About and an h2 for Contact.
- [ ] No dashed edge lines at the screen edges below 640px.
- [ ] Every section from 3.1 is present, in that order, in both themes, and every note's arrow tip is within 8px of its target.
- [ ] Mobile (390px): the menu works, tabs scroll sideways, project cards and blog rows stack, the player controls wrap, and there is no horizontal scroll.
- [ ] Tech stack tabs work with the keyboard (arrow keys). Experience rows open and close without JavaScript.
- [ ] Music: nothing plays on load; play, pause and seek work; the vinyl spins only while playing; the section is hidden when there are no tracks.
- [ ] Visitor counter: one visit per browser is counted once; bots are skipped; with env vars missing the page still builds and shows `VISITORS —`.
- [ ] GitHub graph: renders from live data, and the page still builds when the token is missing.
- [ ] Blog: the list, a post, tags, cover, reading time, table of contents, Share, comments (when configured), related posts, the quote card and the footer all work. A `draft: true` post is hidden. A new `.mdx` file plus images appears after `git push` with no code change.
- [ ] SEO: `view-source` shows all text content; `sitemap.xml` lists the home page and every post; `/feed.xml` and `/llms.txt` work; Google's Rich Results Test accepts `Person` and `BlogPosting`; Lighthouse mobile is 95 or higher in all four categories.
- [ ] `bun run lint:ds`, `bun run typecheck` and `bun run build` pass, with no hydration warnings.
- [ ] `docs/DESIGN-SYSTEM.md` and `AGENTS.md` match the code. Commit to `dev-main` in small commits.
