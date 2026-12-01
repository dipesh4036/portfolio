import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  BLOG_CATEGORIES,
  formatPostDate,
  type ArticleCategory,
  type BlogCategory,
  type BlogPost,
  type BlogPostMeta,
  type TocItem,
} from "@/lib/blog-shared";

export {
  BLOG_CATEGORIES,
  formatPostDate,
  type ArticleCategory,
  type BlogCategory,
  type BlogPost,
  type BlogPostMeta,
  type TocItem,
};

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function calculateReadingTime(content: string): string {
  const plainText = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/[#>*_\-\[\]()]/g, " ");
  const words = plainText.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function extractToc(content: string): TocItem[] {
  const withoutCodeBlocks = content.replace(/```[\s\S]*?```/g, "");
  const lines = withoutCodeBlocks.split("\n");
  const toc: TocItem[] = [];

  for (const line of lines) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (!match) continue;
    const level = match[1].length as 2 | 3;
    const rawText = match[2].replace(/#+$/, "").trim();
    const text = rawText.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
    if (!text) continue;
    toc.push({
      id: slugifyHeading(text),
      text,
      level,
    });
  }

  return toc;
}

function isArticleCategory(value: unknown): value is ArticleCategory {
  return (
    typeof value === "string" &&
    BLOG_CATEGORIES.includes(value as BlogCategory) &&
    value !== "All"
  );
}

function parsePostFile(filePath: string): BlogPost | null {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  const fileSlug = path.basename(filePath, path.extname(filePath));
  const slug =
    typeof data.slug === "string" && data.slug.trim().length > 0
      ? data.slug.trim()
      : fileSlug;

  const isPublished =
    typeof data.published === "boolean"
      ? data.published
      : data.status === "published";

  const category: ArticleCategory = isArticleCategory(data.category)
    ? data.category
    : "Development";

  const publishedAt =
    data.publishedAt instanceof Date
      ? data.publishedAt.toISOString().slice(0, 10)
      : typeof data.publishedAt === "string"
        ? data.publishedAt
        : "2026-12-01";

  const updatedAt =
    data.updatedAt instanceof Date
      ? data.updatedAt.toISOString().slice(0, 10)
      : typeof data.updatedAt === "string"
        ? data.updatedAt
        : undefined;

  return {
    title: typeof data.title === "string" ? data.title : slug,
    description: typeof data.description === "string" ? data.description : "",
    slug,
    publishedAt,
    updatedAt,
    category,
    tags: Array.isArray(data.tags)
      ? data.tags.filter((t): t is string => typeof t === "string")
      : [],
    coverImage:
      typeof data.coverImage === "string" && data.coverImage.trim().length > 0
        ? data.coverImage.trim()
        : undefined,
    published: isPublished,
    readingTime: calculateReadingTime(content),
    content,
    toc: extractToc(content),
  };
}

function readAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const entries = fs.readdirSync(BLOG_DIR, { withFileTypes: true });
  const posts: BlogPost[] = [];

  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith(".mdx")) continue;
    const parsed = parsePostFile(path.join(BLOG_DIR, entry.name));
    if (parsed) {
      posts.push(parsed);
    }
  }

  return posts.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getPublishedPosts(): BlogPostMeta[] {
  return readAllPosts()
    .filter((post) => post.published)
    .map((post) => ({
      title: post.title,
      description: post.description,
      slug: post.slug,
      publishedAt: post.publishedAt,
      updatedAt: post.updatedAt,
      category: post.category,
      tags: post.tags,
      coverImage: post.coverImage,
      published: post.published,
      readingTime: post.readingTime,
    }));
}

export function getPublishedPostBySlug(slug: string): BlogPost | null {
  const post = readAllPosts().find((p) => p.slug === slug && p.published);
  return post ?? null;
}

export function getAdjacentPublishedPosts(slug: string): {
  previous: BlogPostMeta | null;
  next: BlogPostMeta | null;
} {
  const posts = getPublishedPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index + 1 < posts.length ? posts[index + 1] : null,
    next: index - 1 >= 0 ? posts[index - 1] : null,
  };
}
