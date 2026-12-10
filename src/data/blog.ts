import { compileMdxDocument, type TocItem } from "@/lib/mdx";
import fs from "fs";
import matter from "gray-matter";
import path from "path";

export type { TocItem };

export type PostMetadata = {
  title: string;
  publishedAt: string;
  summary: string;
  tags?: string[];
  image?: string;
};

function getMDXFiles(dir: string) {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

function extractFallbackTitle(rawContent: string, slug: string): string {
  const headingMatch = rawContent.match(/^#\s+(.+)$/m);
  if (headingMatch?.[1]) {
    return headingMatch[1].trim();
  }
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function extractFallbackSummary(rawContent: string): string {
  const lines = rawContent.split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (
      !trimmed ||
      trimmed.startsWith("#") ||
      trimmed.startsWith("---") ||
      trimmed.startsWith("-") ||
      trimmed.startsWith("```")
    ) {
      continue;
    }
    const plain = trimmed
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`]/g, "")
      .trim();
    if (plain.length > 0) {
      return plain.length > 180 ? `${plain.slice(0, 177).trimEnd()}...` : plain;
    }
  }
  return "";
}

function normalizeMetadata(
  data: Record<string, unknown>,
  rawContent: string,
  slug: string,
  filePath: string
): PostMetadata {
  const rawDate = data.publishedAt ?? data.date;
  let publishedAt: string;
  if (rawDate instanceof Date) {
    publishedAt = rawDate.toISOString().slice(0, 10);
  } else if (typeof rawDate === "string" && rawDate.trim().length > 0) {
    publishedAt = rawDate.trim();
  } else {
    publishedAt = fs.statSync(filePath).mtime.toISOString().slice(0, 10);
  }

  const title =
    typeof data.title === "string" && data.title.trim().length > 0
      ? data.title.trim()
      : extractFallbackTitle(rawContent, slug);

  const rawSummary = data.summary ?? data.description;
  const summary =
    typeof rawSummary === "string" && rawSummary.trim().length > 0
      ? rawSummary.trim()
      : extractFallbackSummary(rawContent);

  const tags = Array.isArray(data.tags)
    ? data.tags.filter((t): t is string => typeof t === "string")
    : undefined;

  const image =
    typeof data.image === "string" && data.image.trim().length > 0
      ? data.image.trim()
      : undefined;

  return { title, publishedAt, summary, tags, image };
}

export async function compileBlogMdx(
  rawMdx: string,
  pageTitle: string,
  filePath: string
): Promise<{ compiledSource: string; toc: TocItem[] }> {
  return compileMdxDocument(rawMdx, {
    pageTitle,
    filePath,
    maxTocDepth: 2,
    includeIntroduction: true,
  });
}

export async function getPost(slug: string) {
  const filePath = path.join(process.cwd(), "content", `${slug}.mdx`);
  const source = fs.readFileSync(filePath, "utf-8");
  const { content: rawContent, data } = matter(source);
  const metadata = normalizeMetadata(data, rawContent, slug, filePath);
  const { compiledSource, toc } = await compileBlogMdx(
    source,
    metadata.title,
    filePath
  );
  return {
    compiledSource,
    toc,
    metadata,
    slug,
  };
}

export async function getBlogPosts() {
  const dir = path.join(process.cwd(), "content");
  const mdxFiles = getMDXFiles(dir);
  return mdxFiles.map((file) => {
    const slug = path.basename(file, path.extname(file));
    const filePath = path.join(dir, file);
    const source = fs.readFileSync(filePath, "utf-8");
    const { content: rawContent, data } = matter(source);
    const metadata = normalizeMetadata(data, rawContent, slug, filePath);
    return {
      metadata,
      slug,
    };
  });
}
