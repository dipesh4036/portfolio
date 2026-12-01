import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/blog/mdx-components";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { ShareButtons } from "@/components/blog/share-buttons";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { Container } from "@/components/layout/container";
import { GridBorder } from "@/components/layout/grid-border";
import {
  formatPostDate,
  getAdjacentPublishedPosts,
  getPublishedPostBySlug,
} from "@/lib/blog";

const SITE_URL = "https://dipeshdev.site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: ["Dipesh Sojitra"],
      tags: post.tags,
      ...(post.coverImage ? { images: [post.coverImage] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      creator: "@sojitra_di97768",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

async function BlogArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPublishedPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { previous, next } = getAdjacentPublishedPosts(post.slug);
  const articleUrl = `${SITE_URL}/blog/${post.slug}`;

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: articleUrl,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: {
      "@type": "Person",
      name: "Dipesh Sojitra",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: "Dipesh Sojitra",
      url: SITE_URL,
    },
    keywords: post.tags.join(", "),
  };

  return (
    <div className="flex flex-1 flex-col">
      <ReadingProgress />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />

      <div className="w-full border-b-[length:var(--border-width)] border-dashed border-border">
        <Container className="p-0 md:p-0">
          <GridBorder className="flex flex-col gap-6 px-[var(--padding-mobile)] py-[var(--padding-desktop)] md:px-[var(--padding-desktop)]">
            <Link
              href="/blog"
              className="inline-flex w-fit items-center gap-1.5 font-mono text-[12px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Back to Blog</span>
            </Link>

            <header className="flex flex-col gap-3 border-b border-dashed border-border pb-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-muted-foreground">
                <span className="rounded-[4px] border border-border px-1.5 py-0.5 text-foreground">
                  {post.category}
                </span>
                <time dateTime={post.publishedAt}>
                  {formatPostDate(post.publishedAt)}
                </time>
                {post.updatedAt && post.updatedAt !== post.publishedAt && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Updated {formatPostDate(post.updatedAt)}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{post.readingTime}</span>
              </div>

              <h1 className="font-serif text-[32px] font-normal leading-tight text-foreground sm:text-[38px]">
                {post.title}
              </h1>

              {post.description && (
                <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">
                  {post.description}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-sans text-[13px] font-medium text-foreground">
                  By Dipesh Sojitra
                </span>
                <ShareButtons title={post.title} url={articleUrl} />
              </div>

              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[4px] border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </header>

            {post.coverImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full rounded-[6px] border border-border object-cover"
              />
            )}

            <TableOfContents items={post.toc} />

            <article className="min-w-0">
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                  },
                }}
              />
            </article>

            {/* Footer Share + Prev/Next Navigation */}
            <div className="mt-4 flex flex-col gap-6 border-t border-dashed border-border pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-muted-foreground">
                  Thanks for reading.
                </span>
                <ShareButtons title={post.title} url={articleUrl} />
              </div>

              {(previous || next) && (
                <nav
                  aria-label="Article navigation"
                  className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                >
                  {previous ? (
                    <Link
                      href={`/blog/${previous.slug}`}
                      className="flex flex-col gap-1 rounded-[6px] border border-border p-3 transition-colors hover:bg-muted/40"
                    >
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        <ArrowLeft className="size-3" aria-hidden="true" />
                        <span>Previous</span>
                      </span>
                      <span className="font-serif text-[18px] text-foreground">
                        {previous.title}
                      </span>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {next && (
                    <Link
                      href={`/blog/${next.slug}`}
                      className="flex flex-col items-end gap-1 rounded-[6px] border border-border p-3 text-right transition-colors hover:bg-muted/40"
                    >
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        <span>Next</span>
                        <ArrowRight className="size-3" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-[18px] text-foreground">
                        {next.title}
                      </span>
                    </Link>
                  )}
                </nav>
              )}
            </div>
          </GridBorder>
        </Container>
      </div>

      <Container className="flex flex-1 flex-col p-0 md:p-0">
        <GridBorder className="flex-1 px-[var(--padding-mobile)] md:px-[var(--padding-desktop)]" />
      </Container>
    </div>
  );
}

export default function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 flex-col">
          <Container className="flex flex-1 flex-col p-0 md:p-0">
            <GridBorder className="flex-1 px-[var(--padding-mobile)] py-[var(--padding-desktop)] font-mono text-[12px] text-muted-foreground md:px-[var(--padding-desktop)]">
              Loading article...
            </GridBorder>
          </Container>
        </div>
      }
    >
      <BlogArticleContent params={params} />
    </Suspense>
  );
}
