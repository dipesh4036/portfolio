import { NextResponse } from "next/server";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/content/site";

export async function GET() {
  const posts = getAllPosts();

  const postsText = posts
    .map((p) => `- [${p.frontmatter.title}](${siteConfig.url}/blog/${p.slug}): ${p.frontmatter.description}`)
    .join("\n");

  const body = `# ${siteConfig.name} - LLM Context File

## Site Information
- Name: ${siteConfig.name}
- Role: ${siteConfig.role}
- Location: ${siteConfig.location}
- Canonical URL: ${siteConfig.url}
- Description: ${siteConfig.description}

## Core Expertise
- Frontend: React, Next.js, TypeScript, Tailwind CSS, Material UI, React Query
- Backend: Node.js, Express, Nest.js, FastAPI, Flask, REST APIs
- Databases: PostgreSQL, MySQL, Supabase
- DevOps & Tools: Git, GitHub, Vercel, Render

## Site Architecture
- Home: ${siteConfig.url}/
- Blog: ${siteConfig.url}/blog
- RSS Feed: ${siteConfig.url}/feed.xml
- Sitemap: ${siteConfig.url}/sitemap.xml

## Published Articles
${postsText || "No articles published yet."}
`;

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=14400",
    },
  });
}
