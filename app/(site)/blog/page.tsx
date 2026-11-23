import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Row } from "@/components/ui/Row";
import { BlogListClient } from "@/components/BlogListClient";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Blog | Dipesh Sojitra",
  description: "Writings on web development, system architecture, performance, and self-directed learning.",
  alternates: { canonical: `${siteConfig.url}/blog` },
  openGraph: {
    title: "Blog | Dipesh Sojitra",
    description: "Writings on web development, system architecture, and self-directed engineering.",
    url: `${siteConfig.url}/blog`,
  },
};

export default function BlogListPage() {
  const posts = getAllPosts();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Dipesh Sojitra's Blog",
    url: `${siteConfig.url}/blog`,
    description: "Writings on web development, system architecture, and self-directed engineering.",
    publisher: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <section aria-labelledby="blog-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Row>
        <SectionHeading id="blog-heading">Blog</SectionHeading>
        <p className="mt-2 font-serif text-lg text-dim">
          Thoughts on engineering, user experience, and continuous self-study.
        </p>

        <BlogListClient posts={posts} />
      </Row>
    </section>
  );
}
