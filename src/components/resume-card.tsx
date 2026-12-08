"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

export type ResumeProject = {
  name: string;
  problem?: string | null;
  solutionAndImplementation: readonly string[];
};

export type ResumeSection = {
  label: string;
  items: readonly string[];
};

interface ResumeCardProps {
  logoUrl?: string;
  altText: string;
  title: string;
  subtitle?: string;
  href?: string;
  badges?: readonly string[];
  period: string;
  context?: string | null;
  highlights?: readonly string[];
  projects?: readonly ResumeProject[];
  sections?: readonly ResumeSection[];
}

function BulletList({ items }: { items: readonly string[] }) {
  if (items.length === 0) return null;

  return (
    <ul className="list-disc space-y-1 pl-4">
      {items.map((item) => (
        <li key={item} className="text-xs leading-relaxed text-muted-foreground">
          {item}
        </li>
      ))}
    </ul>
  );
}

export const ResumeCard = ({
  logoUrl,
  altText,
  title,
  subtitle,
  href,
  badges,
  period,
  context,
  highlights = [],
  projects = [],
  sections = [],
}: ResumeCardProps) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const hasDetails =
    Boolean(context) ||
    highlights.length > 0 ||
    projects.length > 0 ||
    sections.length > 0 ||
    Boolean(badges?.length);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (hasDetails) {
      e.preventDefault();
      setIsExpanded(!isExpanded);
      return;
    }
    if (!href) {
      e.preventDefault();
    }
  };

  return (
    <Link
      href={href || "#"}
      className="block cursor-pointer"
      onClick={handleClick}
    >
      <Card className="flex">
        <div className="flex-none">
          <Avatar className="m-auto size-12 border bg-muted-background dark:bg-foreground">
            {logoUrl ? (
              <AvatarImage
                src={logoUrl}
                alt={altText}
                className="object-contain"
              />
            ) : null}
            <AvatarFallback>{altText[0]}</AvatarFallback>
          </Avatar>
        </div>
        <div className="group ml-4 flex flex-grow flex-col items-center">
          <CardHeader>
            <div className="flex items-center justify-between gap-x-2 text-base">
              <h3 className="inline-flex items-center justify-center text-xs font-semibold leading-none sm:text-sm">
                {title}
                {hasDetails ? (
                  <ChevronRightIcon
                    className={cn(
                      "size-4 translate-x-0 transform opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100",
                      isExpanded ? "rotate-90" : "rotate-0"
                    )}
                  />
                ) : null}
              </h3>
              <div className="text-right text-xs tabular-nums text-muted-foreground">
                {period}
              </div>
            </div>
            {subtitle ? <div className="font-sans text-xs">{subtitle}</div> : null}
          </CardHeader>
          {hasDetails ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{
                opacity: isExpanded ? 1 : 0,
                height: isExpanded ? "auto" : 0,
              }}
              transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-2 overflow-hidden text-xs sm:text-sm"
              aria-hidden={!isExpanded}
            >
              <div className="space-y-3 pb-1">
                {context ? (
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {context}
                  </p>
                ) : null}
                <BulletList items={highlights} />
                {projects.map((project) => (
                  <div key={project.name} className="space-y-1.5">
                    <p className="text-xs font-medium leading-snug text-foreground">
                      {project.name}
                    </p>
                    {project.problem ? (
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {project.problem}
                      </p>
                    ) : null}
                    <BulletList items={project.solutionAndImplementation} />
                  </div>
                ))}
                {sections.map((section) => (
                  <div key={section.label} className="space-y-1.5">
                    <p className="text-xs font-medium text-foreground">
                      {section.label}
                    </p>
                    <BulletList items={section.items} />
                  </div>
                ))}
                {badges && badges.length > 0 ? (
                  <span className="flex flex-wrap gap-1">
                    {badges.map((badge) => (
                      <Badge
                        variant="secondary"
                        className="px-1.5 align-middle text-[10px]"
                        key={badge}
                      >
                        {badge}
                      </Badge>
                    ))}
                  </span>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </div>
      </Card>
    </Link>
  );
};
