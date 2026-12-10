"use client";

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "@/components/monograph-icons";
import { Icons } from "@/components/icons";
import type { CaseStudySummary } from "@/data/case-study-types";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useState } from "react";

const BLUECLOUD_CASES = [
  {
    id: "crm",
    tab: "Banking CRM",
    title: "Confidential Banking Client",
    subtitle: "AI Native CRM Platform",
    problem:
      "Partner networks managed client relationships across disconnected systems, increasing architectural complexity and eroding operational trust.",
    architecture:
      "Automated FastAPI ETL and RAG pipelines, NestJS plus LangGraph agentic support bot, AWS Rekognition KYC, and strict Snowflake data governance.",
    outcome:
      "Unified customer context and actionable AI support inside a single governed Snowflake security boundary.",
    nodes: [
      { label: "FastAPI ETL & RAG", detail: "Raw interaction ingestion" },
      { label: "NestJS + LangGraph", detail: "Agentic support actions" },
      { label: "Snowflake Governance", detail: "Access control & isolation" },
    ],
  },
  {
    id: "analytics",
    tab: "Analytics App",
    title: "Global Audience Measurement",
    subtitle: "Snowflake Native AI Analytics",
    problem:
      "Product teams needed natural language analytics and brand level sales forecasting without moving sensitive data outside Snowflake.",
    architecture:
      "Snowflake Native App powered by Snowflake Cortex AI and LLM query flows that generate optimized SQL and interactive analytical views.",
    outcome:
      "Self serve brand forecasting and analytical querying with zero external data exfiltration.",
    nodes: [
      { label: "Snowflake Native App", detail: "Isolated compute boundary" },
      { label: "Snowflake Cortex AI", detail: "Natural language to SQL" },
      { label: "Forecasting Engine", detail: "Brand level predictions" },
    ],
  },
  {
    id: "governance",
    tab: "Biotech RBAC",
    title: "Global Biotech Enterprise",
    subtitle: "Enterprise AI Governance & Security",
    problem:
      "Rapid AI adoption across research teams outpaced access controls, creating compliance exposure in a regulated enterprise environment.",
    architecture:
      "Structured RBAC role hierarchy across Snowflake Cortex separating AI creators from consumers, paired with Cortex Code SQL grant generation.",
    outcome:
      "Consistent enterprise governance across Cortex resources and sub hour resolution of critical cloud access blockers.",
    nodes: [
      { label: "Role Hierarchy", detail: "Creator / consumer split" },
      { label: "Cortex Code (CoCo)", detail: "Automated SQL grant policies" },
      { label: "Regulated Audit", detail: "Least privilege enforcement" },
    ],
  },
] as const;

export function CaseStudiesBand({
  caseStudies = [],
}: {
  caseStudies?: readonly CaseStudySummary[];
}) {
  const [activeBlueCloudIdx, setActiveBlueCloudIdx] = useState(0);
  const activeBlueCloud = BLUECLOUD_CASES[activeBlueCloudIdx];
  const virtuelni = DATA.independentProjects[0];
  const aisec = DATA.projects[0];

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

      {/* 03: BlueCloud Enterprise AI */}
      <article className="rounded-2xl border border-[#272727] bg-[#0A0A0A] p-4 sm:p-6 text-[#FAFAFA] dark:bg-[#181818]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between rounded-lg border border-[#272727] bg-[#141414] p-4 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {BLUECLOUD_CASES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveBlueCloudIdx(idx)}
                    className={cn(
                      "rounded-md px-3 py-1.5 caption-3 transition-colors duration-300 ease-monograph active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      idx === activeBlueCloudIdx
                        ? "bg-[#FAFAFA] text-[#0A0A0A]"
                        : "border border-[#272727] bg-[#1F1F1F] text-[#A3A3A3] hover:text-[#FAFAFA]"
                    )}
                  >
                    {item.tab}
                  </button>
                ))}
              </div>

              <div className="space-y-2 pt-2">
                <p className="font-mono caption-4 uppercase tracking-wider text-[#A3A3A3]">
                  System Blueprint
                </p>
                <div className="space-y-2">
                  {activeBlueCloud.nodes.map((node, nodeIdx) => (
                    <div
                      key={node.label}
                      className="flex items-center justify-between gap-3 rounded-md border border-[#272727] bg-[#1B1B1B] px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono caption-4 text-[#3B82F6]">
                          0{nodeIdx + 1}
                        </span>
                        <span className="body-5 text-[#FAFAFA]">{node.label}</span>
                      </div>
                      <span className="caption-5 text-[#A3A3A3] text-right">
                        {node.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#272727] pt-3 font-mono caption-4 text-[#A3A3A3]">
              <span>BlueCloud · AI Strategy</span>
              <span>2024 to 2026</span>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-6 lg:col-span-7 lg:py-2">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="font-mono caption-3 text-[#A3A3A3]">03</span>
                <span className="caption-4 rounded-md border border-[#272727] bg-[#1F1F1F] px-2.5 py-1 text-[#D4D4D4]">
                  {activeBlueCloud.subtitle}
                </span>
              </div>
              <h3 className="heading-4 text-[#FAFAFA]">
                {activeBlueCloud.title}
              </h3>
            </div>

            <dl className="divide-y divide-[#272727] border-y border-[#272727]">
              <div className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-4">
                <dt className="font-mono caption-4 uppercase tracking-wider text-[#A3A3A3]">
                  Problem
                </dt>
                <dd className="body-6 text-[#D4D4D4] sm:col-span-3">
                  {activeBlueCloud.problem}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-4">
                <dt className="font-mono caption-4 uppercase tracking-wider text-[#A3A3A3]">
                  Architecture
                </dt>
                <dd className="body-6 text-[#D4D4D4] sm:col-span-3">
                  {activeBlueCloud.architecture}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-4">
                <dt className="font-mono caption-4 uppercase tracking-wider text-[#A3A3A3]">
                  Outcome
                </dt>
                <dd className="body-5 text-[#FAFAFA] sm:col-span-3">
                  {activeBlueCloud.outcome}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </article>

      {/* 03: Aisec */}
      <article className="rounded-2xl border border-[#272727] bg-[#0A0A0A] p-4 sm:p-6 text-[#FAFAFA] dark:bg-[#181818]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="overflow-hidden rounded-lg border border-[#272727] bg-[#141414] lg:col-span-5">
            {aisec.video ? (
              <video
                src={aisec.video}
                autoPlay
                loop
                muted
                playsInline
                aria-label={`${aisec.title} interface preview`}
                className="h-56 w-full object-cover object-top lg:h-full"
              />
            ) : null}
          </div>

          <div className="flex flex-col justify-between space-y-6 lg:col-span-7 lg:py-2">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono caption-3 text-[#A3A3A3]">04</span>
                  <span className="caption-4 rounded-md border border-[#272727] bg-[#1F1F1F] px-2.5 py-1 text-[#D4D4D4]">
                    {aisec.dates}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {aisec.href ? (
                    <Link
                      href={aisec.href}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FAFAFA] px-3 py-1.5 button-xsm text-[#0A0A0A] transition-opacity duration-300 hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>Live platform</span>
                      <ArrowUpRightIcon className="size-3.5" />
                    </Link>
                  ) : null}
                  {aisec.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#272727] bg-[#1F1F1F] px-3 py-1.5 button-xsm text-[#FAFAFA] transition-colors duration-300 hover:bg-[#272727] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Icons.github className="size-3.5" />
                      <span>{link.type}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <h3 className="heading-4 text-[#FAFAFA]">
                {aisec.title} · Smart Contract Security Platform
              </h3>
            </div>

            <dl className="divide-y divide-[#272727] border-y border-[#272727]">
              <div className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-4">
                <dt className="font-mono caption-4 uppercase tracking-wider text-[#A3A3A3]">
                  Overview
                </dt>
                <dd className="body-6 text-[#D4D4D4] sm:col-span-3">
                  {aisec.description}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-4">
                <dt className="font-mono caption-4 uppercase tracking-wider text-[#A3A3A3]">
                  Stack
                </dt>
                <dd className="flex flex-wrap gap-1.5 sm:col-span-3">
                  {aisec.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#272727] bg-[#1F1F1F] px-2 py-0.5 font-mono caption-5 text-[#D4D4D4]"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </article>
    </div>
  );
}
