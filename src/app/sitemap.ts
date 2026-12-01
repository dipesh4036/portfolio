import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/blog";

const SITE_URL = "https://dipeshdev.site";
const LAST_MODIFIED = new Date("2026-12-01T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const publishedPosts = getPublishedPosts();

  const baseEntries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  if (publishedPosts.length === 0) {
    return baseEntries;
  }

  const blogEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(publishedPosts[0].publishedAt),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...publishedPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt ?? post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [...baseEntries, ...blogEntries];
}
