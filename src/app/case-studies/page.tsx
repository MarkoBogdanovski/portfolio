import { ArrowLeftIcon, ArrowRightIcon } from "@/components/monograph-icons";
import { SectionReveal } from "@/components/monograph-motion";
import { Badge } from "@/components/ui/badge";
import { CASE_STUDIES } from "@/data/case-studies";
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

export default function CaseStudiesPage() {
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
            Case Studies
          </p>
          <h1 className="heading-2 max-w-[680px] text-foreground">
            Product and architecture deep dives
          </h1>
          <p className="body-3 max-w-[680px] text-muted-foreground">
            Detailed breakdowns of system boundaries, product workflows, and
            engineering tradeoffs across shipped AI and platform builds.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {CASE_STUDIES.map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8 transition-colors duration-300 ease-monograph hover:bg-secondary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono caption-3 text-muted-foreground">
                      {study.number}
                    </span>
                    <Badge
                      variant="secondary"
                      className="rounded-md font-mono caption-4 font-normal"
                    >
                      {study.projectType}
                    </Badge>
                  </div>
                  <span className="font-mono caption-4 text-muted-foreground">
                    {study.projectName}
                  </span>
                </div>

                <h2 className="heading-4 max-w-[680px] text-foreground">
                  {study.titleLine1} {study.titleLine2}
                </h2>

                <p className="body-3 max-w-[680px] text-muted-foreground">
                  {study.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {study.result.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="rounded-md font-mono caption-5 font-normal"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <span className="caption-2 text-muted-foreground">
                  {study.focus}
                </span>
                <span className="inline-flex items-center gap-1.5 caption-3 text-foreground shrink-0">
                  <span>Read case study</span>
                  <ArrowRightIcon className="size-3.5 transition-transform duration-300 ease-monograph group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </SectionReveal>
    </main>
  );
}
