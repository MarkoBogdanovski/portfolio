import { ArrowLeftIcon, ArrowRightIcon } from "@/components/monograph-icons";
import { SectionReveal } from "@/components/monograph-motion";
import { getBlogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export const metadata = {
  title: "Blog",
  description: "Technical writing on software engineering, security, and systems.",
};

export default async function BlogPage() {
  const posts = (await getBlogPosts()).sort((a, b) =>
    new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1
  );

  return (
    <main className="mx-auto max-w-5xl px-4 pb-24 pt-10 sm:px-6 sm:pt-16 lg:px-8">
      <SectionReveal>
        <div className="mb-10 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 caption-1 text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
          >
            <ArrowLeftIcon className="size-4" />
            <span>Back to portfolio</span>
          </Link>
          <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
            Technical Writing
          </p>
          <h1 className="heading-2 max-w-[680px] text-foreground">
            Engineering notes &amp; security writeups
          </h1>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="title-2 text-foreground">No articles published yet</p>
            <p className="body-6 mt-2 text-muted-foreground">
              New engineering notes will appear here soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {posts.map((post, idx) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors duration-300 ease-monograph hover:bg-secondary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono caption-4 text-muted-foreground">
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <time>{formatDate(post.metadata.publishedAt)}</time>
                  </div>
                  <h2 className="title-1 text-foreground">
                    {post.metadata.title}
                  </h2>
                  <p className="body-6 text-muted-foreground">
                    {post.metadata.summary}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 caption-3 text-foreground">
                  <span>Read article</span>
                  <ArrowRightIcon className="size-3.5 transition-transform duration-300 ease-monograph group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </SectionReveal>
    </main>
  );
}
