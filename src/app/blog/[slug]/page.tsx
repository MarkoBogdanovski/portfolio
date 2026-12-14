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
import { BlogToc } from "@/components/blog-toc";
import { ArrowLeftIcon } from "@/components/monograph-icons";
import { Badge } from "@/components/ui/badge";
import { getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import { cn, formatDate, formatStaticDate } from "@/lib/utils";
import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "nextra/mdx-remote";
import { Suspense } from "react";

export async function generateMetadata({
  params,
}: {
  params: {
    slug: string;
  };
}): Promise<Metadata | undefined> {
  try {
    const post = await getPost(params.slug);
    const {
      title,
      publishedAt: publishedTime,
      summary: description,
      image,
      tags,
    } = post.metadata;
    const ogParams = new URLSearchParams({ title });
    if (publishedTime) {
      ogParams.set("date", formatStaticDate(publishedTime));
    }
    if (tags && tags.length > 0) {
      ogParams.set("tags", tags.slice(0, 3).join(","));
    }
    const ogImage = image
      ? image.startsWith("http")
        ? image
        : `${DATA.url}${image}`
      : `${DATA.url}/og?${ogParams.toString()}`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "article",
        publishedTime,
        url: `${DATA.url}/blog/${post.slug}`,
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [ogImage],
      },
    };
  } catch {
    return undefined;
  }
}

export default async function Blog({
  params,
}: {
  params: {
    slug: string;
  };
}) {
  let post;
  try {
    post = await getPost(params.slug);
  } catch {
    notFound();
  }

  if (!post) {
    notFound();
  }

  const hasToc = post.toc.length > 0;

  return (
    <main
      className={cn(
        "mx-auto px-4 pb-24 pt-10 sm:px-6 sm:pt-16 lg:px-8",
        hasToc ? "max-w-7xl" : "max-w-4xl"
      )}
    >
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? post.metadata.image.startsWith("http")
                ? post.metadata.image
                : `${DATA.url}${post.metadata.image}`
              : `${DATA.url}/og?${new URLSearchParams({
                  title: post.metadata.title,
                  ...(post.metadata.publishedAt
                    ? { date: formatStaticDate(post.metadata.publishedAt) }
                    : {}),
                  ...(post.metadata.tags && post.metadata.tags.length > 0
                    ? { tags: post.metadata.tags.slice(0, 3).join(",") }
                    : {}),
                }).toString()}`,
            url: `${DATA.url}/blog/${post.slug}`,
            author: {
              "@type": "Person",
              name: DATA.name,
            },
          }),
        }}
      />

      <div
        className={cn(
          hasToc &&
            "lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-12"
        )}
      >
        {hasToc ? (
          <aside className="hidden lg:block lg:sticky lg:top-28">
            <BlogToc items={post.toc} />
          </aside>
        ) : null}

        <div className="min-w-0 w-full">
          <div
            id="introduction"
            className="scroll-mt-28 mb-8 space-y-4 border-b border-border pb-8"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 caption-1 text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              <ArrowLeftIcon className="size-4" />
              <span>Back to all articles</span>
            </Link>

            <h1 className="heading-3 max-w-4xl text-foreground">
              {post.metadata.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3">
              <Suspense fallback={<span className="h-5" />}>
                <time className="font-mono caption-4 text-muted-foreground">
                  {formatDate(post.metadata.publishedAt)}
                </time>
              </Suspense>
              {post.metadata.summary ? (
                <>
                  <span className="text-border" aria-hidden="true">
                    /
                  </span>
                  <span className="caption-2 text-muted-foreground">
                    {DATA.name}
                  </span>
                </>
              ) : null}
            </div>

            {post.metadata.tags && post.metadata.tags.length > 0 ? (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {post.metadata.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="rounded-md font-mono caption-5 font-normal"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            ) : null}
          </div>

          {hasToc ? (
            <div className="mb-6 rounded-xl border border-border bg-card p-3.5 lg:hidden">
              <p className="font-mono caption-5 uppercase tracking-wider text-muted-foreground mb-2.5">
                Contents
              </p>
              <BlogToc items={post.toc} />
            </div>
          ) : null}

          <article className="prose prose-sm max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-foreground prose-a:underline-offset-4 prose-ul:my-2.5 prose-ol:my-2.5 prose-li:my-0.5 prose-hr:my-12 [&_h1]:scroll-mt-28 [&_h2]:scroll-mt-28 [&_h2]:mt-14 [&_h2]:first:mt-0 [&_h3]:scroll-mt-28 [&_h3]:mt-9">
            <MDXRemote
              compiledSource={post.compiledSource}
              components={{
                Mermaid: BlogMermaid,
                pre: BlogPre,
                table: BlogTable,
                thead: BlogThead,
                tbody: BlogTbody,
                tr: BlogTr,
                th: BlogTh,
                td: BlogTd,
              }}
            />
          </article>
        </div>
      </div>
    </main>
  );
}
