import type {
  CaseStudyBoundaryLayer,
  CaseStudyDocument,
  CaseStudyFlowStep,
  CaseStudyMetadata,
  CaseStudyMetadataSpec,
  CaseStudySummary,
} from "@/data/case-study-types";
import { compileMdxDocument, countMarkdownHeadings } from "@/lib/mdx";
import fs from "fs";
import matter from "gray-matter";
import path from "path";

export type {
  CaseStudyBoundaryLayer,
  CaseStudyDocument,
  CaseStudyFlowStep,
  CaseStudyMetadata,
  CaseStudyMetadataSpec,
  CaseStudySummary,
};

const CASE_STUDIES_DIR = path.join(process.cwd(), "content", "case-studies");

function getCaseStudyFiles(): string[] {
  if (!fs.existsSync(CASE_STUDIES_DIR)) return [];
  return fs
    .readdirSync(CASE_STUDIES_DIR)
    .filter((file) => path.extname(file) === ".mdx");
}

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : fallback;
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function asSpecs(value: unknown): CaseStudyMetadataSpec[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is CaseStudyMetadataSpec =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as CaseStudyMetadataSpec).label === "string" &&
      typeof (item as CaseStudyMetadataSpec).value === "string"
  );
}

function asFlowSteps(value: unknown): CaseStudyFlowStep[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is CaseStudyFlowStep =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as CaseStudyFlowStep).step === "string" &&
      typeof (item as CaseStudyFlowStep).title === "string" &&
      typeof (item as CaseStudyFlowStep).detail === "string" &&
      typeof (item as CaseStudyFlowStep).actor === "string"
  );
}

function asBoundaryLayers(value: unknown): CaseStudyBoundaryLayer[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is CaseStudyBoundaryLayer =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as CaseStudyBoundaryLayer).layer === "string" &&
      typeof (item as CaseStudyBoundaryLayer).role === "string" &&
      Array.isArray((item as CaseStudyBoundaryLayer).controls)
  );
}

function normalizeCaseStudyMetadata(
  data: Record<string, unknown>,
  slug: string,
  indexFallback: number
): CaseStudyMetadata {
  const titleLine1 = asString(data.titleLine1);
  const titleLine2 = asString(data.titleLine2);
  const fallbackTitle = [titleLine1, titleLine2].filter(Boolean).join(" ");
  const title = asString(
    data.title,
    fallbackTitle ||
      slug
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ")
  );

  const aliases = asStringArray(data.aliases);

  return {
    number: asString(data.number, String(indexFallback + 1).padStart(2, "0")),
    aliases: aliases.length > 0 ? aliases : undefined,
    projectName: asString(data.projectName, title),
    projectType: asString(data.projectType, "Architecture Case Study"),
    focus: asString(data.focus),
    title,
    titleLine1: titleLine1 || title,
    titleLine2,
    summary: asString(data.summary),
    tagline: asString(data.tagline),
    liveUrl: asString(data.liveUrl) || undefined,
    publishedAt: asString(data.publishedAt) || undefined,
    metadataSpecs: asSpecs(data.metadataSpecs),
    stack: asStringArray(data.stack),
    trustBoundarySummary: asString(data.trustBoundarySummary),
    experienceSteps: asFlowSteps(data.experienceSteps),
    boundaryLayers: asBoundaryLayers(data.boundaryLayers),
  };
}

export async function getCaseStudies(): Promise<CaseStudySummary[]> {
  const files = getCaseStudyFiles();
  const summaries = files.map((file, idx) => {
    const slug = path.basename(file, path.extname(file));
    const filePath = path.join(CASE_STUDIES_DIR, file);
    const source = fs.readFileSync(filePath, "utf-8");
    const { content: rawContent, data } = matter(source);
    const metadata = normalizeCaseStudyMetadata(data, slug, idx);
    const { sectionCount, chapterCount } = countMarkdownHeadings(rawContent);

    return {
      slug,
      metadata,
      sectionCount,
      chapterCount,
    };
  });

  return summaries.sort((a, b) =>
    b.metadata.number.localeCompare(a.metadata.number, undefined, {
      numeric: true,
    })
  );
}

export async function getCaseStudy(
  slug: string
): Promise<CaseStudyDocument | undefined> {
  const filePath = path.join(CASE_STUDIES_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return undefined;

  const source = fs.readFileSync(filePath, "utf-8");
  const { content: rawContent, data } = matter(source);
  const metadata = normalizeCaseStudyMetadata(data, slug, 0);
  const { compiledSource, toc } = await compileMdxDocument(source, {
    pageTitle: metadata.title,
    filePath,
    maxTocDepth: 2,
    includeIntroduction: false,
  });

  const { sectionCount, chapterCount } = countMarkdownHeadings(rawContent);

  return {
    slug,
    metadata,
    compiledSource,
    toc,
    sectionCount:
      sectionCount > 0
        ? sectionCount
        : toc.filter((item) => (item.depth ?? 2) === 2).length,
    chapterCount,
  };
}

export async function getCaseStudyByAlias(
  alias: string
): Promise<CaseStudySummary | undefined> {
  const studies = await getCaseStudies();
  return studies.find((study) => study.metadata.aliases?.includes(alias));
}
