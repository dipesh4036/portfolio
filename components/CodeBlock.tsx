"use client";

import { useState } from "react";

export function CodeBlock({ children, ...props }: React.HTMLAttributes<HTMLPreElement>) {
  const [copied, setCopied] = useState(false);

  const onCopy = (e: React.MouseEvent) => {
    const pre = (e.currentTarget.parentElement as HTMLElement)?.querySelector("code");
    if (pre) {
      navigator.clipboard.writeText(pre.innerText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="group relative my-4 overflow-hidden rounded-[var(--radius-card)] border border-line bg-box">
      <button
        type="button"
        onClick={onCopy}
        aria-label="Copy code block"
        className="absolute top-2.5 right-2.5 z-10 rounded-[var(--radius-chip)] border border-line bg-bg px-2 py-1 font-mono text-[10px] text-dim opacity-0 transition-opacity group-hover:opacity-100 hover:text-hd"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
      <div aria-live="polite" className="sr-only">
        {copied ? "Code copied to clipboard" : ""}
      </div>
      <pre {...props} className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
        {children}
      </pre>
    </div>
  );
}
