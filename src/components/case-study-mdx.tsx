import {
  BlogPre,
  BlogTable,
  BlogTbody,
  BlogTd,
  BlogTh,
  BlogThead,
  BlogTr,
} from "@/components/blog-mdx";
import { BlogMermaid } from "@/components/blog-mermaid";
import { TaglineReveal } from "@/components/monograph-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Callout({
  eyebrow,
  title,
  variant = "default",
  children,
}: {
  eyebrow?: string;
  title?: string;
  variant?: "default" | "accent" | "subtle";
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "not-prose my-6 rounded-2xl border p-5 space-y-2",
        variant === "subtle"
          ? "border-border bg-secondary/40"
          : "border-border bg-card",
        variant === "accent" && "border-l-2 border-l-accent"
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "font-mono caption-4 uppercase tracking-wider",
            variant === "accent" ? "text-accent" : "text-muted-foreground"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      {title ? <p className="title-3 text-foreground">{title}</p> : null}
      <div className="body-6 text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_code]:rounded [&_code]:bg-secondary [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-foreground">
        {children}
      </div>
    </div>
  );
}

export function TaglineBand({
  text,
  label = "Architectural Principle",
}: {
  text: string;
  label?: string;
}) {
  return (
    <div className="not-prose my-10 rounded-2xl border border-border bg-card/70 px-6 py-10 sm:px-8 sm:py-12">
      <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground mb-3">
        {label}
      </p>
      <TaglineReveal text={text} />
    </div>
  );
}

export function CardGrid({
  columns = 2,
  children,
}: {
  columns?: 2 | 3;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "not-prose my-6 grid grid-cols-1 gap-3",
        columns === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"
      )}
    >
      {children}
    </div>
  );
}

export function DetailCard({
  index,
  badge,
  title,
  children,
}: {
  index?: string;
  badge?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 space-y-2.5">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h4 className="title-3 text-foreground">{title}</h4>
          {index || badge ? (
            <span className="font-mono caption-4 text-muted-foreground shrink-0">
              {badge ?? index}
            </span>
          ) : null}
        </div>
        <div className="body-6 text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground [&_code]:rounded [&_code]:bg-secondary [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-foreground">
          {children}
        </div>
      </div>
    </article>
  );
}

export const CASE_STUDY_MDX_COMPONENTS = {
  Mermaid: BlogMermaid,
  pre: BlogPre,
  table: BlogTable,
  thead: BlogThead,
  tbody: BlogTbody,
  tr: BlogTr,
  th: BlogTh,
  td: BlogTd,
  Callout,
  TaglineBand,
  CardGrid,
  DetailCard,
};
