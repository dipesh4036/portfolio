import * as React from "react";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import { CodeBlock } from "@/components/blog/code-block";
import { slugifyHeading } from "@/lib/blog";

function extractText(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(extractText).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(children)) {
    return extractText(children.props.children);
  }
  return "";
}

export const mdxComponents: MDXComponents = {
  h1: ({ children, ...props }) => (
    <h1
      className="mt-8 mb-4 font-serif text-[32px] font-normal leading-tight text-foreground"
      {...props}
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...props }) => {
    const id = slugifyHeading(extractText(children));
    return (
      <h2
        id={id}
        className="mt-8 mb-3 scroll-mt-[calc(var(--navbar-height)+16px)] border-b border-dashed border-border pb-2 font-serif text-[24px] font-normal leading-snug text-foreground"
        {...props}
      >
        {children}
      </h2>
    );
  },
  h3: ({ children, ...props }) => {
    const id = slugifyHeading(extractText(children));
    return (
      <h3
        id={id}
        className="mt-6 mb-2 scroll-mt-[calc(var(--navbar-height)+16px)] font-sans text-[17px] font-semibold leading-snug text-foreground"
        {...props}
      >
        {children}
      </h3>
    );
  },
  p: ({ children, ...props }) => (
    <p
      className="my-4 font-sans text-[15px] leading-[26px] text-foreground/90"
      {...props}
    >
      {children}
    </p>
  ),
  ul: ({ children, ...props }) => (
    <ul
      className="my-4 list-disc space-y-2 pl-5 font-sans text-[15px] leading-[26px] text-foreground/90 marker:text-muted-foreground"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol
      className="my-4 list-decimal space-y-2 pl-5 font-sans text-[15px] leading-[26px] text-foreground/90 marker:text-muted-foreground"
      {...props}
    >
      {children}
    </ol>
  ),
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="my-5 border-l-2 border-foreground/40 pl-4 font-serif text-[18px] italic text-muted-foreground"
      {...props}
    >
      {children}
    </blockquote>
  ),
  table: ({ children, ...props }) => (
    <div className="my-5 w-full overflow-x-auto rounded-[6px] border border-border">
      <table className="w-full border-collapse text-left font-sans text-[13px]" {...props}>
        {children}
      </table>
    </div>
  ),
  th: ({ children, ...props }) => (
    <th
      className="border-b border-border bg-muted/40 px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
      {...props}
    >
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td
      className="border-b border-dashed border-border px-3 py-2 text-foreground/90 last:border-b-0"
      {...props}
    >
      {children}
    </td>
  ),
  hr: () => <hr className="my-8 border-0 border-t border-dashed border-border" />,
  a: ({ href = "", children, ...props }) => {
    const isExternal = href.startsWith("http");
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className="underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
        {...props}
      >
        {children}
      </Link>
    );
  },
  img: ({ src = "", alt = "", ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="my-5 w-full rounded-[6px] border border-border object-cover"
      {...props}
    />
  ),
  code: ({ children, className, ...props }) => {
    // Inline code (block code is handled by `pre`)
    if (!className) {
      return (
        <code
          className="rounded-[4px] border border-border bg-muted/50 px-1.5 py-0.5 font-mono text-[13px] text-foreground"
          {...props}
        >
          {children}
        </code>
      );
    }
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  },
  pre: async ({ children }) => {
    if (
      React.isValidElement<{
        children?: string;
        className?: string;
      }>(children)
    ) {
      const code =
        typeof children.props.children === "string"
          ? children.props.children
          : extractText(children.props.children);
      const className = children.props.className ?? "";
      const language = className.replace(/^language-/, "") || "text";
      return <CodeBlock code={code} language={language} />;
    }
    return <pre>{children}</pre>;
  },
};
