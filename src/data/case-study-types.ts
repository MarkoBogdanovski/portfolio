import type { TocItem } from "@/lib/mdx";

export type CaseStudyFlowStep = {
  step: string;
  title: string;
  detail: string;
  actor: string;
};

export type CaseStudyBoundaryLayer = {
  layer: string;
  role: string;
  controls: readonly string[];
};

export type CaseStudyMetadataSpec = {
  label: string;
  value: string;
};

export type CaseStudyMetadata = {
  number: string;
  aliases?: readonly string[];
  projectName: string;
  projectType: string;
  focus: string;
  title: string;
  titleLine1: string;
  titleLine2: string;
  summary: string;
  tagline: string;
  liveUrl?: string;
  publishedAt?: string;
  metadataSpecs: readonly CaseStudyMetadataSpec[];
  stack: readonly string[];
  trustBoundarySummary: string;
  experienceSteps: readonly CaseStudyFlowStep[];
  boundaryLayers: readonly CaseStudyBoundaryLayer[];
};

export type CaseStudySummary = {
  slug: string;
  metadata: CaseStudyMetadata;
  sectionCount: number;
  chapterCount: number;
};

export type CaseStudyDocument = CaseStudySummary & {
  compiledSource: string;
  toc: TocItem[];
};
