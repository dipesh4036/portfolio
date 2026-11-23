# Writing Blog Posts

All blog posts are authored in MDX format located in `content/blog/`.

---

## File Structure

```
content/blog/
  my-new-post.mdx
public/blog/
  my-new-post/
    cover.png
```

---

## Frontmatter Template

Every post starts with YAML frontmatter:

```mdx
---
title: "How to learn without a syllabus"
description: "A practical guide to self-directed engineering and research."
date: 2026-11-23
updated: 2026-11-24        # optional
cover: /blog/my-new-post/cover.png
coverAlt: "Clean editorial illustration representing self-directed study"
tags: [learning, web, engineering]
draft: false
---
```

### Frontmatter Fields
- `title` *(required)*: The post's headline.
- `description` *(required)*: One-sentence summary used in lists and meta descriptions.
- `date` *(required)*: Publication date (`YYYY-MM-DD`).
- `updated` *(optional)*: Last modification date.
- `cover` *(optional)*: Absolute public path to the 16:9 cover image.
- `coverAlt` *(optional)*: Accessible alt text for the cover.
- `tags` *(required)*: Array of lower-case category keywords.
- `draft` *(optional)*: If `true`, the post is excluded from production builds and sitemaps.

---

## Content Elements

### Headings
Headings generate anchor links automatically via `rehype-slug`:
```markdown
## Section Title
### Subsection Title
```

### Code Blocks
Syntax highlighting is handled by `shiki` and `rehype-pretty-code` with dual dark/light themes:
```ts
const greeting = "Hello, world!";
console.log(greeting);
```

### Images & Figures
Use markdown image syntax or the `<Figure />` component:
```mdx
<Figure
  src="/blog/my-new-post/diagram.png"
  alt="Architecture diagram"
  caption="Figure 1: High-level system interaction model"
  width={640}
  height={360}
/>
```

---

## Publishing

1. Commit your `.mdx` file and images to git:
   ```bash
   git add content/blog/my-new-post.mdx public/blog/my-new-post/
   git commit -m "content: add blog post on self-directed learning"
   git push origin dev-main
   ```
2. Vercel automatically deploys the post, re-generates the sitemap, RSS feed (`/feed.xml`), and `llms.txt`.
