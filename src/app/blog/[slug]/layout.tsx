import { getBlogPosts } from "@/data/blog";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map(({ slug }) => ({ slug }));
}

export default function BlogPostLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
