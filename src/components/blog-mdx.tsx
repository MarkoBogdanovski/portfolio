"use client";

import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

type PreProps = ComponentPropsWithoutRef<"pre"> & {
  "data-language"?: string;
  "data-filename"?: string;
};

const LANGUAGE_LABELS: Record<string, string> = {
  py: "Python",
  python: "Python",
  js: "JavaScript",
  javascript: "JavaScript",
  ts: "TypeScript",
  typescript: "TypeScript",
  tsx: "TSX",
  jsx: "JSX",
  sh: "Shell",
  bash: "Bash",
  zsh: "Zsh",
  json: "JSON",
  yaml: "YAML",
  yml: "YAML",
  sql: "SQL",
  md: "Markdown",
  mdx: "MDX",
  css: "CSS",
  html: "HTML",
  code: "Snippet",
  plaintext: "Text",
  text: "Text",
};

function formatLanguageLabel(lang?: string): string {
  if (!lang) return "Code";
  const normalized = lang.toLowerCase().trim();
  return LANGUAGE_LABELS[normalized] ?? normalized.toUpperCase();
}

export function BlogPre({
  children,
  className,
  "data-language": dataLanguage,
  "data-filename": dataFilename,
  ...props
}: PreProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const el = preRef.current;
    if (!el) return;

    const checkOverflow = () => {
      // Compare full content height against our 360px capped viewport
      setIsOverflowing(el.scrollHeight > 368);
    };

    checkOverflow();
    const resizeObserver = new ResizeObserver(checkOverflow);
    resizeObserver.observe(el);
    return () => resizeObserver.disconnect();
  }, [children]);

  const handleCopy = async () => {
    const text = preRef.current?.textContent ?? "";
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const label = dataFilename || formatLanguageLabel(dataLanguage);

  return (
    <div className="not-prose my-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8FAFC] shadow-sm dark:border-[#27272A] dark:bg-[#0D1017]">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200/90 bg-slate-100/85 px-4 py-2 dark:border-[#27272A] dark:bg-[#141923]">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="size-2 shrink-0 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span className="truncate font-mono text-[11px] font-medium uppercase tracking-wider text-slate-600 dark:text-slate-300">
            {label}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {isOverflowing ? (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="rounded-md border border-slate-200 bg-white/80 px-2 py-1 font-mono text-[11px] font-medium text-slate-600 transition-colors duration-200 hover:border-slate-300 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-[#2E3440] dark:bg-[#1B2230] dark:text-slate-300 dark:hover:border-[#3E4656] dark:hover:text-white"
            >
              {expanded ? "Collapse" : "Expand"}
            </button>
          ) : null}
          <button
            type="button"
            onClick={handleCopy}
            className={cn(
              "rounded-md border px-2 py-1 font-mono text-[11px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              copied
                ? "border-accent/40 bg-accent/10 text-accent"
                : "border-slate-200 bg-white/80 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-[#2E3440] dark:bg-[#1B2230] dark:text-slate-300 dark:hover:border-[#3E4656] dark:hover:text-white"
            )}
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      <pre
        ref={preRef}
        {...props}
        className={cn(
          "blog-code-pre m-0 overflow-auto px-4 py-3.5 font-mono text-[13px] leading-[1.65] text-slate-800 dark:text-slate-200",
          expanded ? "max-h-none" : "max-h-[360px]",
          className
        )}
      >
        {children}
      </pre>
    </div>
  );
}

export function BlogTable({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"table"> & { children?: ReactNode }) {
  return (
    <div className="not-prose my-6 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table
          className={cn(
            "w-full border-collapse text-left text-sm",
            className
          )}
          {...props}
        >
          {children}
        </table>
      </div>
    </div>
  );
}

export function BlogThead({
  className,
  ...props
}: ComponentPropsWithoutRef<"thead">) {
  return (
    <thead
      className={cn(
        "border-b border-border bg-secondary/75 dark:bg-secondary/50",
        className
      )}
      {...props}
    />
  );
}

export function BlogTbody({
  className,
  ...props
}: ComponentPropsWithoutRef<"tbody">) {
  return (
    <tbody
      className={cn("divide-y divide-border/80 bg-card", className)}
      {...props}
    />
  );
}

export function BlogTr({
  className,
  ...props
}: ComponentPropsWithoutRef<"tr">) {
  return (
    <tr
      className={cn(
        "transition-colors duration-200 hover:bg-secondary/35",
        className
      )}
      {...props}
    />
  );
}

export function BlogTh({
  className,
  ...props
}: ComponentPropsWithoutRef<"th">) {
  return (
    <th
      className={cn(
        "whitespace-nowrap px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

export function BlogTd({
  className,
  ...props
}: ComponentPropsWithoutRef<"td">) {
  return (
    <td
      className={cn(
        "px-4 py-3 align-top text-sm leading-relaxed text-foreground/90 [&_code]:rounded-md [&_code]:border [&_code]:border-border/70 [&_code]:bg-secondary/70 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-foreground [&_strong]:font-semibold [&_strong]:text-foreground",
        className
      )}
      {...props}
    />
  );
}
