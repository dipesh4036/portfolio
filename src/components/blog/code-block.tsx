import * as React from "react";
import { codeToHtml } from "shiki";
import { CopyCodeButton } from "@/components/blog/copy-code-button";

interface CodeBlockProps {
  code: string;
  language?: string;
}

export async function CodeBlock({
  code,
  language = "text",
}: CodeBlockProps) {
  const trimmed = code.replace(/\n$/, "");

  let html: string;
  try {
    html = await codeToHtml(trimmed, {
      lang: language,
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      defaultColor: false,
    });
  } catch {
    html = await codeToHtml(trimmed, {
      lang: "text",
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      defaultColor: false,
    });
  }

  return (
    <div className="my-5 overflow-hidden rounded-[6px] border border-border bg-muted/30">
      <div className="flex items-center justify-between border-b border-dashed border-border px-3 py-1.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {language}
        </span>
        <CopyCodeButton code={trimmed} />
      </div>
      <div
        className="overflow-x-auto p-3.5 font-mono text-[13px] leading-relaxed [&>pre]:!bg-transparent [&>pre]:p-0 [&>pre]:m-0"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
