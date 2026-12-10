import { getCaseStudies } from "@/data/case-studies";

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.map(({ slug }) => ({ slug }));
}

export default function CaseStudyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
