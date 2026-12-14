import { BlogToc } from "@/components/blog-toc";
import { CaseStudyBlueprint } from "@/components/case-study-blueprint";
import { CASE_STUDY_MDX_COMPONENTS } from "@/components/case-study-mdx";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  EnvelopeIcon,
} from "@/components/monograph-icons";
import { SectionReveal } from "@/components/monograph-motion";
import { Badge } from "@/components/ui/badge";
import { getCaseStudy, getCaseStudyByAlias } from "@/data/case-studies";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import { MDXRemote } from "nextra/mdx-remote";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: {
    slug: string;
  };
}): Promise<Metadata> {
  const study = await getCaseStudy(params.slug);
  if (!study) {
    return {
      title: "Case Study Not Found",
    };
  }

  const fullTitle = `${study.metadata.projectName}: ${study.metadata.titleLine1} ${study.metadata.titleLine2}`.trim();
  const ogParams = new URLSearchParams({
    title: fullTitle,
    eyebrow: "CASE STUDY",
  });
  if (study.metadata.stack.length > 0) {
    ogParams.set("tags", study.metadata.stack.slice(0, 3).join(","));
  }
  const ogImage = `${DATA.url}/og?${ogParams.toString()}`;

  return {
    title: fullTitle,
    description: study.metadata.summary,
    openGraph: {
      title: `${fullTitle} | ${DATA.name}`,
      description: study.metadata.summary,
      url: `${DATA.url}/case-studies/${study.slug}`,
      type: "article",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${fullTitle} | ${DATA.name}`,
      description: study.metadata.summary,
      images: [ogImage],
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: {
    slug: string;
  };
}) {
  const study = await getCaseStudy(params.slug);
  if (!study) {
    const aliasMatch = await getCaseStudyByAlias(params.slug);
    if (aliasMatch) {
      redirect(`/case-studies/${aliasMatch.slug}`);
    }
    notFound();
  }

  const { metadata, toc, sectionCount, chapterCount } = study;
  const hasBlueprint =
    metadata.experienceSteps.length > 0 && metadata.boundaryLayers.length > 0;
  const hasToc = toc.length > 0;

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-16 lg:px-8">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 caption-1 text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              <ArrowLeftIcon className="size-4" />
              <span>All case studies</span>
            </Link>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5">
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="caption-3 text-foreground">
                {metadata.projectName}
              </span>
              <span className="font-mono caption-4 text-muted-foreground">
                {metadata.number} / CASE STUDY
              </span>
            </div>
          </div>

          <h1 className="heading-1 max-w-4xl bg-gradient-to-r from-neutral-950 to-neutral-600 bg-clip-text text-transparent dark:from-white dark:to-neutral-400">
            {metadata.titleLine1}
            {metadata.titleLine2 ? (
              <>
                <br />
                {metadata.titleLine2}
              </>
            ) : null}
          </h1>

          <p className="body-3 max-w-3xl text-muted-foreground">
            {metadata.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {metadata.liveUrl ? (
              <Link
                href={metadata.liveUrl}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 button-md text-background transition-all duration-300 ease-monograph hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>Visit live platform</span>
                <ArrowUpRightIcon className="size-4" />
              </Link>
            ) : null}
            {hasBlueprint ? (
              <Link
                href="#architecture-blueprint"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 button-md text-foreground transition-colors duration-300 ease-monograph hover:bg-secondary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>Inspect blueprint</span>
                <ArrowRightIcon className="size-4" />
              </Link>
            ) : null}
            {sectionCount > 0 ? (
              <span className="font-mono caption-4 text-muted-foreground px-1">
                {sectionCount} sections · {chapterCount} chapters
              </span>
            ) : null}
          </div>
        </div>

        {/* Metadata Specification Strip */}
        {metadata.metadataSpecs.length > 0 ? (
          <div className="mt-10 rounded-2xl border border-border bg-card p-2">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {metadata.metadataSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-lg border border-border bg-background p-4 space-y-1.5"
                >
                  <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
                    {spec.label}
                  </p>
                  <p className="title-4 text-foreground">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {metadata.stack.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {metadata.stack.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="rounded-md font-mono caption-5 font-normal"
              >
                {tech}
              </Badge>
            ))}
          </div>
        ) : null}
      </section>

      {/* Interactive Blueprint */}
      {hasBlueprint ? (
        <section
          id="architecture-blueprint"
          className="scroll-mt-24 mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8"
        >
          <SectionReveal>
            <CaseStudyBlueprint
              projectName={metadata.projectName}
              projectType={metadata.projectType}
              experienceSteps={metadata.experienceSteps}
              boundaryLayers={metadata.boundaryLayers}
              trustBoundarySummary={metadata.trustBoundarySummary}
            />
          </SectionReveal>
        </section>
      ) : null}

      {/* Comprehensive Multi-Section & Multi-Chapter MDX Body */}
      <section
        className={cn(
          "mx-auto px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8",
          hasToc ? "max-w-7xl" : "max-w-4xl"
        )}
      >
        <div
          className={cn(
            hasToc &&
              "lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-12"
          )}
        >
          {hasToc ? (
            <aside className="hidden lg:block lg:sticky lg:top-28">
              <BlogToc items={toc} />
            </aside>
          ) : null}

          <div className="min-w-0 w-full">
            {hasToc ? (
              <div className="mb-6 rounded-xl border border-border bg-card p-3.5 lg:hidden">
                <p className="font-mono caption-5 uppercase tracking-wider text-muted-foreground mb-2">
                  Contents
                </p>
                <BlogToc items={toc} />
              </div>
            ) : null}

            <article className="prose prose-sm max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-foreground prose-a:underline-offset-4 prose-ul:my-2.5 prose-ol:my-2.5 prose-li:my-0.5 prose-hr:my-14 prose-hr:border-border [&_h1]:scroll-mt-28 [&_h1]:mt-20 [&_h1]:first:mt-0 [&_h2]:scroll-mt-28 [&_h2]:mt-16 [&_h2]:pt-6 [&_h2]:border-t [&_h2]:border-border/60 [&_h2]:first:mt-0 [&_h2]:first:pt-0 [&_h2]:first:border-t-0 [&_h1+h2]:mt-6 [&_h1+h2]:pt-0 [&_h1+h2]:border-t-0 [&_h3]:scroll-mt-28 [&_h3]:mt-10">
              <MDXRemote
                compiledSource={study.compiledSource}
                components={CASE_STUDY_MDX_COMPONENTS}
              />
            </article>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 lg:px-8">
        <SectionReveal>
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
                  Continue Exploring
                </p>
                <h2 className="heading-4 text-foreground">
                  Questions about the architecture or implementation?
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href={`mailto:${DATA.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 button-md text-background transition-opacity duration-300 hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <EnvelopeIcon className="size-4" />
                  <span>Send email</span>
                </Link>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 button-md text-foreground transition-colors duration-300 hover:bg-secondary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>All case studies</span>
                  <ArrowRightIcon className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </SectionReveal>
      </footer>
    </main>
  );
}
