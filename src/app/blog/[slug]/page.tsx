import { ArrowLeftIcon } from "@/components/monograph-icons";
import { getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
    } = post.metadata;
    const ogImage = image
      ? `${DATA.url}${image}`
      : `${DATA.url}/og?title=${encodeURIComponent(title)}`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "article",
        publishedTime,
        url: `${DATA.url}/blog/${post.slug}`,
        images: [{ url: ogImage }],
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

  return (
    <main className="mx-auto max-w-3xl px-4 pb-24 pt-10 sm:px-6 sm:pt-16 lg:px-8">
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
              ? `${DATA.url}${post.metadata.image}`
              : `${DATA.url}/og?title=${encodeURIComponent(post.metadata.title)}`,
            url: `${DATA.url}/blog/${post.slug}`,
            author: {
              "@type": "Person",
              name: DATA.name,
            },
          }),
        }}
      />

      <div className="mb-8 space-y-4 border-b border-border pb-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 caption-1 text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
        >
          <ArrowLeftIcon className="size-4" />
          <span>Back to all articles</span>
        </Link>

        <h1 className="heading-3 max-w-[680px] text-foreground">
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
      </div>

      <article
        className="prose max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-foreground prose-a:underline-offset-4"
        dangerouslySetInnerHTML={{ __html: post.source }}
      />
    </main>
  );
}
