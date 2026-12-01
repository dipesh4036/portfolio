export const BLOG_CATEGORIES = [
  "All",
  "Development",
  "Design Engineering",
  "Artificial Intelligence",
  "Experiments",
  "Personal Notes",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];
export type ArticleCategory = Exclude<BlogCategory, "All">;

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPostMeta {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt?: string;
  category: ArticleCategory;
  tags: string[];
  coverImage?: string;
  published: boolean;
  readingTime: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
  toc: TocItem[];
}

export function formatPostDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
