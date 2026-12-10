import Slugger from "github-slugger";
import { compileMdx } from "nextra/compile";

export type TocItem = {
  id: string;
  text: string;
  depth?: 2 | 3;
};

export type MdastNode = {
  type: string;
  depth?: number;
  value?: string;
  url?: string;
  children?: MdastNode[];
};

export type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function getMdastText(node: MdastNode): string {
  if (typeof node.value === "string") return node.value;
  if (!Array.isArray(node.children)) return "";
  return node.children.map(getMdastText).join("");
}

function getHastText(node: HastNode): string {
  if (node.type === "text" && typeof node.value === "string") {
    return node.value;
  }
  if (!Array.isArray(node.children)) return "";
  return node.children.map(getHastText).join("");
}

function extractTocItemsFromList(
  listNode: MdastNode,
  depth: 2 | 3 = 2
): TocItem[] {
  if (!Array.isArray(listNode.children)) return [];
  const items: TocItem[] = [];

  for (const listItem of listNode.children) {
    if (listItem.type !== "listItem" || !Array.isArray(listItem.children)) {
      continue;
    }

    let itemLink: MdastNode | undefined;
    const findFirstLink = (node: MdastNode): MdastNode | undefined => {
      if (node.type === "link" && typeof node.url === "string") {
        return node;
      }
      if (!Array.isArray(node.children)) return undefined;
      for (const child of node.children) {
        if (child.type === "list") continue;
        const found = findFirstLink(child);
        if (found) return found;
      }
      return undefined;
    };

    itemLink = findFirstLink(listItem);
    if (itemLink && typeof itemLink.url === "string") {
      const hashIdx = itemLink.url.indexOf("#");
      const id =
        hashIdx >= 0 ? itemLink.url.slice(hashIdx + 1).trim() : "";
      const text = getMdastText(itemLink).trim();
      if (id && text) {
        items.push({ id, text, depth });
      }
    }

    for (const child of listItem.children) {
      if (child.type === "list") {
        items.push(...extractTocItemsFromList(child, 3));
      }
    }
  }

  return items;
}

function createRemarkCleanBlogPlugin(
  pageTitle: string,
  providedToc: TocItem[]
) {
  return () => (tree: MdastNode) => {
    if (!Array.isArray(tree.children)) return;

    const cleaned: MdastNode[] = [];
    let skippedLeadingH1 = false;
    let skippedInlineToc = false;

    for (let i = 0; i < tree.children.length; i++) {
      const node = tree.children[i];

      if (!skippedLeadingH1 && node.type === "heading" && node.depth === 1) {
        const text = getMdastText(node).trim();
        if (!pageTitle || text === pageTitle) {
          skippedLeadingH1 = true;
          continue;
        }
      }

      if (
        !skippedInlineToc &&
        node.type === "heading" &&
        (node.depth === 2 || node.depth === 3) &&
        getMdastText(node).trim().toLowerCase() === "table of contents"
      ) {
        skippedInlineToc = true;
        let j = i + 1;
        if (j < tree.children.length && tree.children[j].type === "list") {
          const extracted = extractTocItemsFromList(tree.children[j], 2);
          if (extracted.length > 0) {
            providedToc.push(...extracted);
          }
          j++;
        }
        if (
          j < tree.children.length &&
          tree.children[j].type === "thematicBreak"
        ) {
          j++;
        }
        i = j - 1;
        continue;
      }

      cleaned.push(node);
    }

    tree.children = cleaned;
  };
}

function ensureHeadingIds(tree: HastNode) {
  if (!Array.isArray(tree.children)) return;

  const existingIds = new Set<string>();
  const collectExisting = (node: HastNode) => {
    if (
      node.type === "element" &&
      typeof node.properties?.id === "string" &&
      node.properties.id.length > 0
    ) {
      existingIds.add(node.properties.id);
    }
    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        collectExisting(child);
      }
    }
  };
  collectExisting(tree);

  const slugger = new Slugger();
  const assignMissing = (node: HastNode) => {
    if (
      node.type === "element" &&
      typeof node.tagName === "string" &&
      /^h[1-6]$/.test(node.tagName)
    ) {
      node.properties ??= {};
      const currentId =
        typeof node.properties.id === "string" ? node.properties.id : "";
      if (!currentId) {
        const text = getHastText(node).trim();
        if (text) {
          let candidate = slugger.slug(text);
          while (existingIds.has(candidate)) {
            candidate = slugger.slug(text);
          }
          existingIds.add(candidate);
          node.properties.id = candidate;
        }
      } else {
        slugger.slug(getHastText(node).trim());
      }
    }

    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        assignMissing(child);
      }
    }
  };
  assignMissing(tree);
}

function createRehypeReadTocPlugin(
  toc: TocItem[],
  providedToc: TocItem[],
  options: { maxDepth: 2 | 3; includeIntroduction: boolean }
) {
  return () => (tree: HastNode) => {
    ensureHeadingIds(tree);

    if (providedToc.length > 0) {
      toc.push(...providedToc);
      return;
    }

    if (!Array.isArray(tree.children)) return;

    let hasIntroParagraphBeforeH2 = false;
    let seenFirstH2 = false;

    const visit = (node: HastNode) => {
      if (
        node.type === "element" &&
        (node.tagName === "h2" ||
          (options.maxDepth >= 3 && node.tagName === "h3"))
      ) {
        const depth: 2 | 3 = node.tagName === "h3" ? 3 : 2;
        if (depth === 2) {
          seenFirstH2 = true;
        }
        const id =
          typeof node.properties?.id === "string" ? node.properties.id : "";
        const text = getHastText(node).trim();
        if (id && text) {
          toc.push({ id, text, depth });
        }
      } else if (
        options.includeIntroduction &&
        !seenFirstH2 &&
        node.type === "element" &&
        node.tagName === "p" &&
        getHastText(node).trim().length > 0
      ) {
        hasIntroParagraphBeforeH2 = true;
      }

      if (Array.isArray(node.children)) {
        for (const child of node.children) {
          visit(child);
        }
      }
    };

    visit(tree);

    if (
      options.includeIntroduction &&
      toc.length > 0 &&
      hasIntroParagraphBeforeH2
    ) {
      toc.unshift({ id: "introduction", text: "Introduction", depth: 2 });
    }
  };
}

export async function compileMdxDocument(
  rawMdx: string,
  options: {
    pageTitle: string;
    filePath: string;
    maxTocDepth?: 2 | 3;
    includeIntroduction?: boolean;
  }
): Promise<{ compiledSource: string; toc: TocItem[] }> {
  const maxDepth = options.maxTocDepth ?? 2;
  const includeIntroduction = options.includeIntroduction ?? true;

  const compileWithFormat = async (format: "mdx" | "md") => {
    const toc: TocItem[] = [];
    const providedToc: TocItem[] = [];
    const compiledSource = await compileMdx(rawMdx, {
      filePath: options.filePath,
      latex: true,
      codeHighlight: true,
      mdxOptions: {
        format,
        remarkPlugins: [
          createRemarkCleanBlogPlugin(options.pageTitle, providedToc),
        ],
        rehypePlugins: [
          createRehypeReadTocPlugin(toc, providedToc, {
            maxDepth,
            includeIntroduction,
          }),
        ],
        rehypePrettyCodeOptions: {
          theme: {
            light: "one-light",
            dark: "one-dark-pro",
          },
          keepBackground: false,
          onVisitLine(node: HastNode) {
            if (!node.children || node.children.length === 0) {
              node.children = [{ type: "text", value: " " }];
            }
          },
        },
      },
    });
    return { compiledSource, toc };
  };

  try {
    return await compileWithFormat("mdx");
  } catch {
    return await compileWithFormat("md");
  }
}

export function countMarkdownHeadings(rawContent: string): {
  sectionCount: number;
  chapterCount: number;
} {
  let inFence = false;
  let sectionCount = 0;
  let chapterCount = 0;

  for (const line of rawContent.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed.startsWith("```") || trimmed.startsWith("~~~")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    if (/^##\s+/.test(trimmed)) {
      if (!/^##\s+table\s+of\s+contents$/i.test(trimmed)) {
        sectionCount++;
      }
    } else if (/^###\s+/.test(trimmed)) {
      chapterCount++;
    }
  }

  return { sectionCount, chapterCount };
}
