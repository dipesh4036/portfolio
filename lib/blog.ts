import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import GithubSlugger from "github-slugger";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export interface PostFrontmatter {
  title: string;
  description: string;
  date: string;
  updated?: string;
  cover?: string;
  coverAlt?: string;
  tags: string[];
  draft?: boolean;
}

export interface Post {
  slug: string;
  frontmatter: PostFrontmatter;
  content: string;
  readingTime: string;
}

export interface Heading {
  level: number;
  text: string;
  id: string;
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const files = fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const posts: Post[] = [];

  for (const file of files) {
    const slug = file.replace(/\.mdx?$/, "");
    const filePath = path.join(BLOG_DIR, file);
    const source = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(source);

    // Validate frontmatter
    if (!data.title || !data.description || !data.date || !data.tags) {
      throw new Error(`Missing required frontmatter in ${file}`);
    }

    // Exclude drafts in production
    if (process.env.NODE_ENV === "production" && data.draft === true) {
      continue;
    }

    const stats = readingTime(content);

    posts.push({
      slug,
      frontmatter: data as PostFrontmatter,
      content,
      readingTime: stats.text,
    });
  }

  return posts.sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime());
}

export function getPost(slug: string): Post | null {
  const posts = getAllPosts();
  return posts.find((p) => p.slug === slug) || null;
}

export function getRelated(currentSlug: string, limit = 3): Post[] {
  const allPosts = getAllPosts().filter((p) => p.slug !== currentSlug);
  const currentPost = getPost(currentSlug);
  if (!currentPost) return allPosts.slice(0, limit);

  const currentTags = new Set(currentPost.frontmatter.tags);

  return allPosts
    .sort((a, b) => {
      const aShared = a.frontmatter.tags.filter((t) => currentTags.has(t)).length;
      const bShared = b.frontmatter.tags.filter((t) => currentTags.has(t)).length;
      if (aShared !== bShared) {
        return bShared - aShared;
      }
      return new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime();
    })
    .slice(0, limit);
}

export function getHeadings(source: string): Heading[] {
  const slugger = new GithubSlugger();
  const headingRegex = /^(#{2,3})\s+(.*)$/gm;
  const headings: Heading[] = [];
  let match;

  while ((match = headingRegex.exec(source)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    const id = slugger.slug(text);
    headings.push({ level, text, id });
  }

  return headings;
}
