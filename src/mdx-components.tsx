import { BlogMermaid } from "@/components/blog-mermaid";
import { useMDXComponents as getNextraMDXComponents } from "nextra/mdx-components";
import type { MDXComponents } from "nextra/mdx-components";

const nextraComponents = getNextraMDXComponents();

export function useMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...nextraComponents,
    Mermaid: BlogMermaid,
    ...components,
  };
}
