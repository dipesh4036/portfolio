import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";

import { getAllPosts, getPost, getRelated, getHeadings } from "@/lib/blog";
import { siteConfig } from "@/content/site";
import { siteQuote } from "@/content/quote";
import { Row } from "@/components/ui/Row";
import { Chip } from "@/components/ui/Chip";
import { CodeBlock } from "@/components/CodeBlock";
import { Figure } from "@/components/Figure";
import { Comments } from "@/components/Comments";
import { TableOfContents } from "@/components/TableOfContents";
import { ShareButton } from "@/components/ShareButton";

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const url = `${siteConfig.url}/blog/${slug}`;
  const ogImage = post.frontmatter.cover
    ? `${siteConfig.url}${post.frontmatter.cover}`
    : `${siteConfig.url}/opengraph-image`;

  return {
    title: `${post.frontmatter.title} | ${siteConfig.name}`,
    description: post.frontmatter.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      url,
      type: "article",
      publishedTime: post.frontmatter.date,
      modifiedTime: post.frontmatter.updated || post.frontmatter.date,
      authors: [siteConfig.name],
      tags: post.frontmatter.tags,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const related = getRelated(slug, 3);
  const headings = getHeadings(post.content);
  const postUrl = `${siteConfig.url}/blog/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.frontmatter.title,
        description: post.frontmatter.description,
        datePublished: post.frontmatter.date,
        dateModified: post.frontmatter.updated || post.frontmatter.date,
        url: postUrl,
        author: {
          "@type": "Person",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        image: post.frontmatter.cover
          ? `${siteConfig.url}${post.frontmatter.cover}`
          : undefined,
        keywords: post.frontmatter.tags.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${siteConfig.url}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.frontmatter.title,
            item: postUrl,
          },
        ],
      },
    ],
  };

  const mdxComponents = {
    h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h2
        {...props}
        className="mt-10 mb-4 border-t border-hd pt-2.5 font-serif text-[26px] leading-tight text-hd text-balance"
      />
    ),
    h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h3
        {...props}
        className="mt-6 mb-3 font-serif text-xl leading-snug text-hd"
      />
    ),
    p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
      <p
        {...props}
        className="my-4 max-w-[62ch] font-sans text-base leading-7 text-pretty text-fg"
      />
    ),
    a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
      const isExternal = props.href?.startsWith("http");
      return (
        <a
          {...props}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-hd underline decoration-line hover:text-acc hover:decoration-acc transition-colors"
        />
      );
    },
    ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
      <ul {...props} className="my-4 list-disc space-y-1.5 pl-6 font-sans text-base leading-7 text-fg" />
    ),
    ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
      <ol {...props} className="my-4 list-decimal space-y-1.5 pl-6 font-sans text-base leading-7 text-fg" />
    ),
    blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
      <blockquote
        {...props}
        className="my-6 border-l-2 border-line-strong pl-4 italic font-serif text-lg text-dim"
      />
    ),
    table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
      <div className="my-6 overflow-x-auto">
        <table {...props} className="w-full border-collapse font-mono text-xs" />
      </div>
    ),
    th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
      <th {...props} className="border border-line bg-box p-2 text-left font-semibold text-hd" />
    ),
    td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
      <td {...props} className="border border-line p-2 text-fg" />
    ),
    hr: () => <hr className="my-8 border-line" />,
    pre: CodeBlock,
    Figure,
  };

  return (
    <article className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Sticky Table of Contents Container */}
      <TableOfContents headings={headings} />

      <Row>
        {/* 1. Back to Blog */}
        <div className="mb-6">
          <Chip href="/blog" variant="outline">
            ← Back to Blog
          </Chip>
        </div>

        {/* 2. Cover image if exists */}
        {post.frontmatter.cover && (
          <div className="relative mb-6 aspect-video w-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-box">
            <Image
              src={post.frontmatter.cover}
              alt={post.frontmatter.coverAlt || post.frontmatter.title}
              fill
              priority
              className="object-cover"
            />
          </div>
        )}

        {/* 3. Header Title, Subtitle & Meta */}
        <header className="border-b border-line pb-6">
          <h1 className="font-serif text-3xl sm:text-4xl leading-tight text-hd text-balance">
            {post.frontmatter.title}
          </h1>
          <p className="mt-2 font-serif text-lg text-dim text-pretty">
            {post.frontmatter.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-dim">
            <div className="flex items-center gap-2">
              <time dateTime={post.frontmatter.date}>{post.frontmatter.date}</time>
              <span>·</span>
              <span>{post.readingTime}</span>
              {post.frontmatter.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[var(--radius-chip)] border border-line px-1.5 py-0.5 text-[10px]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <ShareButton title={post.frontmatter.title} url={postUrl} />
          </div>
        </header>

        {/* 4. Article MDX Body */}
        <div className="py-6">
          <MDXRemote
            source={post.content}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [
                  rehypeSlug,
                  [
                    rehypePrettyCode,
                    {
                      theme: {
                        dark: "github-dark",
                        light: "github-light",
                      },
                      keepBackground: false,
                    },
                  ],
                ],
              },
            }}
          />
        </div>

        {/* 6. Comments */}
        <Comments />

        {/* 7. Related posts */}
        {related.length > 0 && (
          <div className="mt-12 border-t border-line pt-8">
            <h3 className="font-serif text-2xl text-hd mb-6">Related Posts</h3>
            <div className="divide-y divide-line">
              {related.map((rel) => (
                <div key={rel.slug} className="group py-4 first:pt-0 last:pb-0">
                  <Link href={`/blog/${rel.slug}`} className="block">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-serif text-lg text-hd group-hover:text-acc transition-colors">
                        {rel.frontmatter.title}
                      </h4>
                      <time className="font-mono text-xs text-dim flex-none">
                        {rel.frontmatter.date}
                      </time>
                    </div>
                    <p className="mt-1 font-sans text-sm text-dim line-clamp-1">
                      {rel.frontmatter.description}
                    </p>
                    <span className="mt-2 inline-block font-mono text-xs text-acc">
                      Read more →
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 8. View all blogs chip */}
        <div className="mt-8">
          <Chip href="/blog" variant="filled">
            View all blogs
          </Chip>
        </div>

        {/* 9. Quote card */}
        <div className="mt-12 rounded-[var(--radius-card)] border border-line bg-box p-6">
          <p className="font-serif text-lg italic text-hd">
            &ldquo;{siteQuote.quote}&rdquo;
          </p>
          <p className="mt-2 font-mono text-xs text-dim">— {siteQuote.author}</p>
        </div>
      </Row>
    </article>
  );
}
