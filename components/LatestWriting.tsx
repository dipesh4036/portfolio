import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { SectionHeading } from "./ui/SectionHeading";
import { Row } from "./ui/Row";
import { Chip } from "./ui/Chip";

export function LatestWriting() {
  const posts = getAllPosts().slice(0, 3);

  if (posts.length === 0) {
    return null;
  }

  return (
    <section id="writing" aria-labelledby="writing-h">
      <Row>
        <SectionHeading id="writing-h">Latest Writing</SectionHeading>

        <div className="mt-8 space-y-6">
          <div className="divide-y divide-line">
            {posts.map((post) => (
              <article key={post.slug} className="group py-4 first:pt-0 last:pb-0">
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-lg text-hd group-hover:text-acc transition-colors">
                      {post.frontmatter.title}
                    </h3>
                    <time className="font-mono text-xs text-dim flex-none">
                      {post.frontmatter.date}
                    </time>
                  </div>
                  <p className="mt-1 font-sans text-sm text-dim line-clamp-2">
                    {post.frontmatter.description}
                  </p>
                </Link>
              </article>
            ))}
          </div>

          <div className="pt-2">
            <Chip href="/blog" variant="filled">
              View all blogs
            </Chip>
          </div>
        </div>
      </Row>
    </section>
  );
}
