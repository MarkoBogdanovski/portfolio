import { PageTransition } from "@/components/monograph-motion";

export default function BlogTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}
