"use client";

import { ArrowUpRightIcon, CaretDownIcon } from "@/components/monograph-icons";
import { MONOGRAPH_EASE } from "@/components/monograph-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  formatResumePeriod,
  WORK_SECTION_LABELS,
  type WorkExperience,
  type WorkSectionKey,
} from "@/data/resume";
import { cn, companySlug } from "@/lib/utils";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

function getWorkSections(
  sections: Partial<Record<WorkSectionKey, readonly string[]>> | null
) {
  if (!sections) return [];
  return (
    Object.entries(sections) as [WorkSectionKey, readonly string[] | undefined][]
  )
    .filter((entry): entry is [WorkSectionKey, readonly string[]] =>
      Boolean(entry[1]?.length)
    )
    .map(([key, items]) => ({
      label: WORK_SECTION_LABELS[key],
      items,
    }));
}

export function ExperienceArchive({
  entries,
}: {
  entries: readonly WorkExperience[];
}) {
  const [expandedCompany, setExpandedCompany] = useState<string | null>(
    entries[0]?.company ?? null
  );
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <div className="space-y-3">
      {entries.map((entry, idx) => {
        const isOpen = expandedCompany === entry.company;
        const sections = getWorkSections(entry.sections);
        const hasDetails =
          Boolean(entry.context) ||
          entry.highlights.length > 0 ||
          entry.projects.length > 0 ||
          sections.length > 0 ||
          entry.technologies.length > 0;

        return (
          <div
            key={entry.company}
            id={`role-${companySlug(entry.company)}`}
            className="scroll-mt-24 rounded-2xl border border-border bg-card transition-colors duration-300 ease-monograph"
          >
            <button
              type="button"
              aria-expanded={hasDetails ? isOpen : undefined}
              onClick={() => {
                if (!hasDetails) return;
                setExpandedCompany(isOpen ? null : entry.company);
              }}
              className="flex w-full items-center justify-between gap-4 rounded-2xl p-4 sm:p-5 text-left transition-colors duration-300 ease-monograph hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <span className="hidden font-mono caption-4 text-muted-foreground sm:inline-block w-6">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <Avatar className="size-11 shrink-0 overflow-hidden rounded-lg border border-border">
                  {entry.logoUrl ? (
                    <AvatarImage
                      src={entry.logoUrl}
                      alt={entry.company}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                  <AvatarFallback className="rounded-lg caption-3 font-bold">
                    {entry.company.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="title-2 font-bold text-foreground">{entry.company}</h3>
                    {entry.endDate === "Present" ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-2 py-0.5 caption-4 text-foreground">
                        <span className="size-1.5 rounded-full bg-accent" />
                        Current
                      </span>
                    ) : null}
                  </div>
                  <p className="body-6 text-muted-foreground">
                    {entry.location
                      ? `${entry.role} · ${entry.location}`
                      : entry.role}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden font-mono caption-4 tabular-nums text-muted-foreground sm:inline-block">
                  {formatResumePeriod(entry.startDate, entry.endDate)}
                </span>
                {hasDetails ? (
                  <span className="flex size-8 items-center justify-center rounded-full border border-border bg-background text-foreground">
                    <CaretDownIcon
                      className={cn(
                        "size-4 transition-transform duration-500 ease-monograph",
                        isOpen ? "rotate-180" : "rotate-0"
                      )}
                    />
                  </span>
                ) : null}
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && hasDetails ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.35,
                    ease: MONOGRAPH_EASE,
                  }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-border px-4 pb-5 pt-4 sm:px-5">
                    <div className="space-y-4 sm:pl-10">
                    <div className="flex flex-wrap items-center justify-between gap-2 sm:hidden">
                      <span className="font-mono caption-4 tabular-nums text-muted-foreground">
                        {formatResumePeriod(entry.startDate, entry.endDate)}
                      </span>
                    </div>

                    {entry.context ? (
                      <p className="body-6 text-muted-foreground">
                        {entry.context}
                      </p>
                    ) : null}

                    {entry.highlights.length > 0 ? (
                      <ul className="space-y-1.5 pl-4 list-disc">
                        {entry.highlights.map((item) => (
                          <li key={item} className="body-6 text-muted-foreground">
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {entry.projects.length > 0 ? (
                      <div className="grid grid-cols-1 gap-3">
                        {entry.projects.map((project) => (
                          <div
                            key={project.name}
                            className="rounded-lg border border-border bg-background p-4 space-y-2"
                          >
                            <h4 className="title-4 font-bold text-foreground">
                              {project.name}
                            </h4>
                            {project.problem ? (
                              <p className="body-6 text-muted-foreground">
                                {project.problem}
                              </p>
                            ) : null}
                            <ul className="space-y-1 pl-4 list-disc">
                              {project.solutionAndImplementation.map((line) => (
                                <li
                                  key={line}
                                  className="body-6 text-muted-foreground"
                                >
                                  {line}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {sections.map((section) => (
                      <div key={section.label} className="space-y-1.5">
                        <h4 className="title-4 font-bold text-foreground">
                          {section.label}
                        </h4>
                        <ul className="space-y-1 pl-4 list-disc">
                          {section.items.map((item) => (
                            <li
                              key={item}
                              className="body-6 text-muted-foreground"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      {entry.technologies.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {entry.technologies.map((tech) => (
                            <Badge
                              key={tech}
                              variant="secondary"
                              className="rounded-md font-mono caption-5 font-normal"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      ) : (
                        <span />
                      )}

                      {entry.href ? (
                        <Link
                          href={entry.href}
                          target="_blank"
                          className="inline-flex items-center gap-1 caption-3 text-foreground transition-opacity duration-300 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                        >
                          <span>Company website</span>
                          <ArrowUpRightIcon className="size-3.5" />
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
