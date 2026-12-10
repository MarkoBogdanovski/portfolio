import { PageTransition } from "@/components/monograph-motion";

export default function CaseStudiesTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}
