import { CaseStudyBlueprint } from "@/components/case-study-blueprint";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  EnvelopeIcon,
} from "@/components/monograph-icons";
import { SectionReveal, TaglineReveal } from "@/components/monograph-motion";
import { Badge } from "@/components/ui/badge";
import {
  CASE_STUDIES,
  getCaseStudy,
  getCaseStudyByAlias,
} from "@/data/case-studies";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: {
    slug: string;
  };
}): Promise<Metadata> {
  const study = getCaseStudy(params.slug);
  if (!study) {
    return {
      title: "Case Study Not Found",
    };
  }

  const fullTitle = `${study.projectName}: ${study.titleLine1} ${study.titleLine2}`;

  return {
    title: fullTitle,
    description: study.summary,
    openGraph: {
      title: `${fullTitle} | ${DATA.name}`,
      description: study.summary,
      url: `${DATA.url}/case-studies/${study.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${fullTitle} | ${DATA.name}`,
      description: study.summary,
    },
  };
}

export default function CaseStudyDetailPage({
  params,
}: {
  params: {
    slug: string;
  };
}) {
  const study = getCaseStudy(params.slug);
  if (!study) {
    const aliasMatch = getCaseStudyByAlias(params.slug);
    if (aliasMatch) {
      redirect(`/case-studies/${aliasMatch.slug}`);
    }
    notFound();
  }

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8">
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
                {study.projectName}
              </span>
              <span className="font-mono caption-4 text-muted-foreground">
                {study.number} / CASE STUDY
              </span>
            </div>
          </div>

          <h1 className="heading-1 max-w-[680px] bg-gradient-to-r from-neutral-950 to-neutral-600 bg-clip-text text-transparent dark:from-white dark:to-neutral-400">
            {study.titleLine1}
            <br />
            {study.titleLine2}
          </h1>

          <p className="body-3 max-w-[680px] text-muted-foreground">
            {study.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {study.liveUrl ? (
              <Link
                href={study.liveUrl}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 button-md text-background transition-all duration-300 ease-monograph hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>Visit live platform</span>
                <ArrowUpRightIcon className="size-4" />
              </Link>
            ) : null}
            <Link
              href="#architecture-blueprint"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 button-md text-foreground transition-colors duration-300 ease-monograph hover:bg-secondary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>Inspect architecture</span>
              <ArrowRightIcon className="size-4" />
            </Link>
            <Link
              href="#security-boundary"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 button-md text-foreground transition-colors duration-300 ease-monograph hover:bg-secondary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>Security &amp; trust model</span>
            </Link>
          </div>
        </div>

        {/* Metadata Specification Strip */}
        <div className="mt-12 rounded-2xl border border-border bg-card p-2">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {study.metadataSpecs.map((spec) => (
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
      </section>

      {/* Interactive Blueprint */}
      <section
        id="architecture-blueprint"
        className="scroll-mt-24 mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
      >
        <SectionReveal>
          <CaseStudyBlueprint
            projectName={study.projectName}
            projectType={study.projectType}
            experienceSteps={study.solution.experienceSteps}
            boundaryLayers={study.solution.boundaryLayers}
            trustBoundarySummary={study.challenge.trustBoundarySummary}
          />
        </SectionReveal>
      </section>

      {/* 01: The Challenge */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionReveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-4">
              <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
                01 · The Challenge
              </p>
              <h2 className="heading-3 text-foreground">
                Turning scattered knowledge into controlled self service
              </h2>
            </div>

            <div className="space-y-4 lg:col-span-8">
              {study.challenge.paragraphs.map((paragraph) => (
                <p key={paragraph} className="body-3 text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* 02: Security & Trust Boundary */}
      <section
        id="security-boundary"
        className="scroll-mt-24 mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <SectionReveal>
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-4">
                <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
                  02 · Trust Boundary
                </p>
                <h2 className="heading-3 text-foreground">
                  {study.challenge.trustBoundaryTitle}
                </h2>
              </div>

              <div className="space-y-4 lg:col-span-8">
                {study.challenge.securityParagraphs.map((paragraph) => (
                  <p key={paragraph} className="body-3 text-muted-foreground">
                    {paragraph}
                  </p>
                ))}

                <div className="rounded-2xl border border-border bg-card p-5 space-y-2">
                  <p className="font-mono caption-4 uppercase tracking-wider text-accent">
                    Core Design Decision
                  </p>
                  <p className="body-2 text-foreground">
                    {study.challenge.trustBoundarySummary}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
                Risks &amp; Architectural Mitigations
              </p>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {study.challenge.risks.map((item, idx) => (
                  <div
                    key={item.risk}
                    className="rounded-2xl border border-border bg-card p-5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="title-3 text-foreground">{item.risk}</h3>
                      <span className="font-mono caption-4 text-muted-foreground">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="body-6 text-muted-foreground">
                      {item.mitigation}
                    </p>
                  </div>
                ))}

                <div className="rounded-2xl border border-border bg-secondary/40 p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="title-3 text-foreground">
                      Ongoing operational risks
                    </h3>
                    <span className="font-mono caption-4 text-muted-foreground">
                      SCOPE
                    </span>
                  </div>
                  <p className="body-6 text-muted-foreground">
                    {study.challenge.ongoingConsiderations}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* Mandatory Tagline Reveal */}
      <section className="my-8 border-y border-border bg-card/50 py-16 sm:my-12 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground mb-4">
            Architectural Principle
          </p>
          <TaglineReveal text={study.tagline} />
        </div>
      </section>

      {/* 03: The Solution */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionReveal>
          <div className="space-y-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-4">
                <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
                  03 · The Solution
                </p>
                <h2 className="heading-3 text-foreground">
                  Knowledge ingestion and conversation in one platform
                </h2>
              </div>

              <div className="space-y-4 lg:col-span-8">
                {study.solution.intro.map((paragraph) => (
                  <p key={paragraph} className="body-3 text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
                What the product solves
              </p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {study.solution.solves.map((item, idx) => (
                  <article
                    key={item.title}
                    className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 space-y-3"
                  >
                    <div className="space-y-2">
                      <span className="font-mono caption-4 text-muted-foreground">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="title-2 text-foreground">{item.title}</h3>
                      <p className="body-6 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* 04: Product Design Priorities */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionReveal>
          <div className="mb-8 space-y-2">
            <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
              04 · Product Design Priorities
            </p>
            <h2 className="heading-3 text-foreground">
              Principles guiding the product experience
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {study.solution.priorities.map((priority, idx) => (
              <div
                key={priority.title}
                className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-card p-5 sm:grid-cols-12 sm:items-center"
              >
                <div className="flex items-center gap-3 sm:col-span-5">
                  <span className="font-mono caption-4 text-muted-foreground">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="title-2 text-foreground">{priority.title}</h3>
                </div>
                <p className="body-6 text-muted-foreground sm:col-span-7">
                  {priority.description}
                </p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* 05: The Result & Behind the Product */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionReveal>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 space-y-6 lg:col-span-7">
              <div className="space-y-4">
                <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
                  05 · The Result
                </p>
                <h2 className="heading-4 text-foreground">
                  A configurable self service channel grounded in company knowledge
                </h2>
                <div className="space-y-3">
                  {study.result.outcomes.map((paragraph) => (
                    <p key={paragraph} className="body-3 text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-border pt-4">
                {study.result.stack.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="rounded-md font-mono caption-5 font-normal"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-2xl border border-[#272727] bg-[#0A0A0A] p-6 text-[#FAFAFA] dark:bg-[#181818] lg:col-span-5">
              <div className="space-y-4">
                <p className="font-mono caption-4 uppercase tracking-wider text-[#A3A3A3]">
                  Behind the Product
                </p>
                <h2 className="heading-5 text-[#FAFAFA]">
                  Service separation &amp; retrieval architecture
                </h2>
                <div className="space-y-3">
                  {study.result.architectureSummary.map((paragraph) => (
                    <p key={paragraph} className="body-6 text-[#D4D4D4]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-[#272727] pt-4">
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-1.5 caption-3 text-[#FAFAFA] transition-opacity duration-300 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                >
                  <span>Browse all case studies</span>
                  <ArrowRightIcon className="size-3.5" />
                </Link>
              </div>
            </article>
          </div>
        </SectionReveal>
      </section>

      {/* Footer CTA */}
      <footer className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 lg:px-8">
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
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 button-md text-foreground transition-colors duration-300 hover:bg-secondary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Portfolio home</span>
                  <ArrowUpRightIcon className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </SectionReveal>
      </footer>
    </main>
  );
}
