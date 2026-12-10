import { ArrowLeftIcon, ArrowRightIcon } from "@/components/monograph-icons";
import { SectionReveal } from "@/components/monograph-motion";
import { Badge } from "@/components/ui/badge";
import { getCaseStudies } from "@/data/case-studies";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "In depth architectural and product case studies across AI platforms, multi tenant SaaS, and security boundaries.",
  openGraph: {
    title: `Case Studies | ${DATA.name}`,
    description:
      "In depth architectural and product case studies across AI platforms, multi tenant SaaS, and security boundaries.",
    url: `${DATA.url}/case-studies`,
    type: "website",
  },
};

export default async function CaseStudiesPage() {
  const studies = await getCaseStudies();

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pt-16 lg:px-8">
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
            Case Studies
          </p>
          <h1 className="heading-2 max-w-[680px] text-foreground">
            Product and architecture deep dives
          </h1>
          <p className="body-3 max-w-[680px] text-muted-foreground">
            Comprehensive multi-section case studies covering system boundaries,
            product workflows, and engineering tradeoffs across shipped AI and
            platform builds.
          </p>
        </div>

        {studies.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="title-2 text-foreground">No case studies published yet</p>
            <p className="body-6 mt-2 text-muted-foreground">
              New architectural deep dives will appear here soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {studies.map((study) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8 transition-colors duration-300 ease-monograph hover:bg-secondary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono caption-3 text-muted-foreground">
                        {study.metadata.number}
                      </span>
                      <Badge
                        variant="secondary"
                        className="rounded-md font-mono caption-4 font-normal"
                      >
                        {study.metadata.projectType}
                      </Badge>
                      {study.sectionCount > 0 ? (
                        <span className="font-mono caption-5 text-muted-foreground">
                          {study.sectionCount} sections · {study.chapterCount}{" "}
                          chapters
                        </span>
                      ) : null}
                    </div>
                    <span className="font-mono caption-4 text-muted-foreground">
                      {study.metadata.projectName}
                    </span>
                  </div>

                  <h2 className="heading-4 max-w-[680px] text-foreground">
                    {study.metadata.titleLine1} {study.metadata.titleLine2}
                  </h2>

                  <p className="body-3 max-w-[680px] text-muted-foreground">
                    {study.metadata.summary}
                  </p>

                  {study.metadata.stack.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {study.metadata.stack.map((tech) => (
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
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-4">
                  <span className="caption-2 text-muted-foreground">
                    {study.metadata.focus}
                  </span>
                  <span className="inline-flex items-center gap-1.5 caption-3 text-foreground shrink-0">
                    <span>Read case study</span>
                    <ArrowRightIcon className="size-3.5 transition-transform duration-300 ease-monograph group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </SectionReveal>
    </main>
  );
}
