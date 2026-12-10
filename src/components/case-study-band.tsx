import {
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "@/components/monograph-icons";
import type { CaseStudySummary } from "@/data/case-study-types";
import { DATA } from "@/data/resume";
import Link from "next/link";

export function CaseStudiesBand({
  caseStudies = [],
}: {
  caseStudies?: readonly CaseStudySummary[];
}) {
  const virtuelni = DATA.independentProjects[0];

  return (
    <div className="space-y-6">
      {caseStudies.map((study) => {
        const meta = study.metadata;
        const isVirtuelni = study.slug === "virtuelni-asistent";
        const externalUrl = meta.liveUrl ?? (isVirtuelni ? virtuelni.href : undefined);

        return (
          <article
            key={study.slug}
            className="rounded-2xl border border-[#272727] bg-[#0A0A0A] p-4 sm:p-6 text-[#FAFAFA] dark:bg-[#181818]"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between rounded-lg border border-[#272727] bg-[#141414] p-4 lg:col-span-5">
                <div className="space-y-3">
                  <p className="font-mono caption-4 uppercase tracking-wider text-[#A3A3A3]">
                    {isVirtuelni
                      ? "Agentic & Trust Topology"
                      : "Architecture & Trust Boundary"}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {isVirtuelni ? (
                      <>
                        <div className="rounded-md border border-[#272727] bg-[#1B1B1B] px-3 py-2.5">
                          <p className="body-5 text-[#FAFAFA]">
                            NestJS Gateway &amp; Auth0 RBAC
                          </p>
                          <p className="caption-5 text-[#A3A3A3]">
                            Server side identity, tenant isolation, and PostgreSQL state
                          </p>
                        </div>
                        <div className="rounded-md border border-[#272727] bg-[#1B1B1B] px-3 py-2.5">
                          <p className="body-5 text-[#FAFAFA]">
                            Python MCP Servers &amp; LangChain
                          </p>
                          <p className="caption-5 text-[#A3A3A3]">
                            Scoped retrieval, embedding, and reranking workflows
                          </p>
                        </div>
                        <div className="rounded-md border border-[#272727] bg-[#1B1B1B] px-3 py-2.5">
                          <p className="body-5 text-[#FAFAFA]">
                            AWS Bedrock · Lambda · Redis · SQS
                          </p>
                          <p className="caption-5 text-[#A3A3A3]">
                            Semantic caching, document ingestion, and message queuing
                          </p>
                        </div>
                      </>
                    ) : meta.boundaryLayers.length > 0 ? (
                      meta.boundaryLayers.slice(0, 3).map((layer) => (
                        <div
                          key={layer.layer}
                          className="rounded-md border border-[#272727] bg-[#1B1B1B] px-3 py-2.5"
                        >
                          <p className="body-5 text-[#FAFAFA]">{layer.layer}</p>
                          <p className="caption-5 text-[#A3A3A3]">
                            {layer.role}
                          </p>
                        </div>
                      ))
                    ) : (
                      meta.metadataSpecs.slice(0, 3).map((spec) => (
                        <div
                          key={spec.label}
                          className="rounded-md border border-[#272727] bg-[#1B1B1B] px-3 py-2.5"
                        >
                          <p className="body-5 text-[#FAFAFA]">{spec.label}</p>
                          <p className="caption-5 text-[#A3A3A3]">
                            {spec.value}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#272727] pt-3 font-mono caption-4 text-[#A3A3A3]">
                  <span>
                    {isVirtuelni
                      ? "Independent Architecture"
                      : `${study.sectionCount} sections · ${study.chapterCount} chapters`}
                  </span>
                  <span>
                    {isVirtuelni
                      ? "2026 to Present"
                      : meta.publishedAt ?? "Case Study"}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-6 lg:col-span-7 lg:py-2">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono caption-3 text-[#A3A3A3]">
                        {meta.number}
                      </span>
                      <span className="caption-4 rounded-md border border-[#272727] bg-[#1F1F1F] px-2.5 py-1 text-[#D4D4D4]">
                        {meta.projectType}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/case-studies/${study.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#FAFAFA] px-3.5 py-1.5 button-xsm text-[#0A0A0A] transition-opacity duration-300 hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>Read case study</span>
                        <ArrowRightIcon className="size-3.5" />
                      </Link>
                      {externalUrl ? (
                        <Link
                          href={externalUrl}
                          target="_blank"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#272727] bg-[#1F1F1F] px-3 py-1.5 button-xsm text-[#FAFAFA] transition-colors duration-300 hover:bg-[#272727] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <span>
                            {isVirtuelni ? "Visit asistent.site" : "Visit live"}
                          </span>
                          <ArrowUpRightIcon className="size-3.5" />
                        </Link>
                      ) : null}
                    </div>
                  </div>
                  <h3 className="heading-4 text-[#FAFAFA]">
                    {meta.projectName} · {meta.titleLine1} {meta.titleLine2}
                  </h3>
                </div>

                <dl className="divide-y divide-[#272727] border-y border-[#272727]">
                  <div className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-4">
                    <dt className="font-mono caption-4 uppercase tracking-wider text-[#A3A3A3]">
                      Focus
                    </dt>
                    <dd className="body-6 text-[#D4D4D4] sm:col-span-3">
                      {meta.focus}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-4">
                    <dt className="font-mono caption-4 uppercase tracking-wider text-[#A3A3A3]">
                      Overview
                    </dt>
                    <dd className="body-6 text-[#D4D4D4] sm:col-span-3">
                      {meta.summary}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-4">
                    <dt className="font-mono caption-4 uppercase tracking-wider text-[#A3A3A3]">
                      Principle
                    </dt>
                    <dd className="body-5 text-[#FAFAFA] sm:col-span-3">
                      {meta.trustBoundarySummary}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
