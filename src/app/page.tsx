import { CaseStudiesBand } from "@/components/case-study-band";
import { ExperienceArchive } from "@/components/experience-archive";
import { companySlug } from "@/lib/utils";
import { Icons } from "@/components/icons";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  EnvelopeIcon,
  FileDownloadIcon,
} from "@/components/monograph-icons";
import { SectionReveal, TaglineReveal } from "@/components/monograph-motion";
import { ProjectCard } from "@/components/project-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getBlogPosts } from "@/data/blog";
import { DATA, formatResumeDate, SKILL_LABELS } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import Script from "next/script";

export default async function Page() {
  const posts = (await getBlogPosts()).sort((a, b) =>
    new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1
  );

  const secondaryProjects = DATA.projects.slice(1);

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section
        id="about"
        className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8"
      >
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="caption-3 text-foreground">MTS @ Perplexity</span>
            <span className="font-mono caption-4 text-muted-foreground">
              00 / OVERVIEW
            </span>
          </div>

          <h1 className="heading-1 mt-6 max-w-[680px] bg-gradient-to-r from-neutral-950 to-neutral-600 bg-clip-text text-transparent dark:from-white dark:to-neutral-400">
            Marko Bogdanovski
            <br />
            Architecting AI &amp; Distributed Systems
          </h1>

          <p className="body-3 mt-6 max-w-[680px] text-muted-foreground">
            Senior Software Engineer with 9+ years designing, architecting, and
            delivering scalable platforms across agentic AI, cloud
            infrastructure, and full stack engineering.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#case-studies"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 button-md text-background transition-all duration-300 ease-monograph hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>Explore case studies</span>
              <ArrowRightIcon className="size-4" />
            </Link>
            <Link
              href={DATA.contact.social.Resume.url}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 button-md text-foreground transition-colors duration-300 ease-monograph hover:bg-secondary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <FileDownloadIcon className="size-4" />
              <span>Resume PDF</span>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2.5">
              <Avatar className="size-7 border border-border">
                <AvatarImage src={DATA.avatarUrl} alt={DATA.name} />
                <AvatarFallback className="caption-4">
                  {DATA.initials}
                </AvatarFallback>
              </Avatar>
              <span className="caption-1 text-foreground">{DATA.location}</span>
            </div>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <Link
              href={DATA.contact.social.GitHub.url}
              target="_blank"
              className="inline-flex items-center gap-1.5 caption-1 transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              <Icons.github className="size-3.5" />
              <span>GitHub</span>
            </Link>
            <Link
              href={DATA.contact.social.LinkedIn.url}
              target="_blank"
              className="inline-flex items-center gap-1.5 caption-1 transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              <Icons.linkedin className="size-3.5" />
              <span>LinkedIn</span>
            </Link>
          </div>
        </div>

        {/* Career trust strip */}
        <div className="mt-14 rounded-2xl border border-border bg-card p-2">
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-6">
            {DATA.work.map((entry) => (
              <Link
                key={entry.company}
                href={`#role-${companySlug(entry.company)}`}
                className="flex flex-col items-center justify-center rounded-lg px-3 py-3 text-center transition-colors duration-300 ease-monograph hover:bg-secondary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="title-4 text-foreground">{entry.company}</span>
                <span className="caption-5 text-muted-foreground truncate max-w-full">
                  {entry.role}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 01: Selected Case Studies */}
      <section
        id="case-studies"
        className="scroll-mt-24 mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <SectionReveal>
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
                01 · Selected Case Studies
              </p>
              <h2 className="heading-3 text-foreground">
                Systems engineered for production scale
              </h2>
            </div>
            <div className="flex flex-col items-start gap-2 sm:items-end">
              <p className="body-6 max-w-md text-muted-foreground sm:text-right">
                Representative architecture across AI SaaS platforms, enterprise
                governance, and real time security.
              </p>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-1.5 caption-1 text-foreground transition-opacity duration-300 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                <span>All case studies</span>
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>
          </div>
          <CaseStudiesBand />
        </SectionReveal>
      </section>

      {/* Mandatory Tagline Reveal Section */}
      <section className="my-12 border-y border-border bg-card/50 py-20 sm:my-16 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground mb-4">
            Engineering Philosophy
          </p>
          <TaglineReveal text="Engineering software that holds up under production load, strict data governance, and real customer scale." />
        </div>
      </section>

      {/* 02: Work Experience */}
      <section
        id="experience"
        className="scroll-mt-24 mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <SectionReveal>
          <div className="mb-8 space-y-2">
            <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
              02 · Experience Archive
            </p>
            <h2 className="heading-3 text-foreground">
              Nine years across AI, fintech, and cloud infrastructure
            </h2>
          </div>
          <ExperienceArchive entries={DATA.work} />
        </SectionReveal>
      </section>

      {/* 03: Shipped Projects */}
      <section
        id="projects"
        className="scroll-mt-24 mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <SectionReveal>
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
                03 · Shipped Products
              </p>
              <h2 className="heading-3 text-foreground">
                Earlier platforms and independent builds
              </h2>
            </div>
            <p className="body-6 max-w-md text-muted-foreground">
              Full stack applications shipped from early product concepts to
              live multi vendor and publishing platforms.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {secondaryProjects.map((project) => (
              <ProjectCard
                key={project.title}
                href={project.href}
                title={project.title}
                description={project.description}
                dates={project.dates}
                tags={project.technologies}
                image={project.image}
                video={project.video}
                links={project.links}
              />
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* 04: Capabilities & Credentials */}
      <section
        id="skills"
        className="scroll-mt-24 mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <SectionReveal>
          <div className="mb-8 space-y-2">
            <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
              04 · Capabilities &amp; Credentials
            </p>
            <h2 className="heading-3 text-foreground">
              Technical stack, certifications, and education
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(DATA.skills).map(([category, skills]) => (
              <div
                key={category}
                className="rounded-2xl border border-border bg-card p-5 space-y-3"
              >
                <h3 className="title-4 text-foreground">
                  {SKILL_LABELS[category] ?? category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="rounded-md font-mono caption-5 font-normal"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {DATA.certificates.map((certificate) => (
              <div
                key={certificate.title}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5"
              >
                <div className="space-y-1">
                  <p className="font-mono caption-4 text-muted-foreground">
                    Certificate · {certificate.issuer}
                  </p>
                  <h3 className="title-3 text-foreground">
                    {certificate.title}
                  </h3>
                </div>
                <div className="mt-4 flex items-center justify-between pt-2">
                  <span className="font-mono caption-5 text-muted-foreground">
                    Issued {formatResumeDate(certificate.date)}
                  </span>
                  {"href" in certificate && certificate.href ? (
                    <Link
                      href={certificate.href}
                      target="_blank"
                      className="inline-flex items-center gap-1 caption-3 text-foreground hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    >
                      <span>Verify</span>
                      <ArrowUpRightIcon className="size-3.5" />
                    </Link>
                  ) : null}
                </div>
              </div>
            ))}

            {DATA.education.map((edu) => (
              <div
                key={edu.school}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5"
              >
                <div className="space-y-1">
                  <p className="font-mono caption-4 text-muted-foreground">
                    Education
                  </p>
                  <h3 className="title-3 text-foreground">{edu.school}</h3>
                </div>
                <div className="mt-4 flex items-center justify-between pt-2">
                  <span className="caption-5 text-muted-foreground">
                    {edu.degree}
                  </span>
                  {edu.href ? (
                    <Link
                      href={edu.href}
                      target="_blank"
                      className="inline-flex items-center gap-1 caption-3 text-foreground hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                    >
                      <span>School</span>
                      <ArrowUpRightIcon className="size-3.5" />
                    </Link>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* 05: Technical Writing */}
      {posts.length > 0 ? (
        <section
          id="writing"
          className="scroll-mt-24 mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
        >
          <SectionReveal>
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
                  05 · Technical Writing
                </p>
                <h2 className="heading-3 text-foreground">
                  Notes on security and software engineering
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 caption-1 text-foreground transition-opacity duration-300 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                <span>All posts</span>
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors duration-300 ease-monograph hover:bg-secondary/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="space-y-2">
                    <time className="font-mono caption-4 text-muted-foreground">
                      {formatDate(post.metadata.publishedAt)}
                    </time>
                    <h3 className="title-1 text-foreground">
                      {post.metadata.title}
                    </h3>
                    <p className="body-6 text-muted-foreground">
                      {post.metadata.summary}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 caption-3 text-foreground">
                    <span>Read article</span>
                    <ArrowRightIcon className="size-3.5 transition-transform duration-300 ease-monograph group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </SectionReveal>
        </section>
      ) : null}

      {/* Contact & Footer */}
      <footer
        id="contact"
        className="scroll-mt-24 mx-auto max-w-5xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8"
      >
        <SectionReveal>
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="space-y-4 lg:col-span-8">
                <p className="font-mono caption-4 uppercase tracking-wider text-muted-foreground">
                  06 · Get in Touch
                </p>
                <h2 className="heading-3 max-w-[680px] text-foreground">
                  Open to technical discussions on AI systems and platform
                  architecture
                </h2>
                <p className="body-3 max-w-[600px] text-muted-foreground">
                  Reach out directly by email or LinkedIn for engineering
                  conversations and architecture notes.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  href={`mailto:${DATA.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 button-md text-background transition-opacity duration-300 hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <EnvelopeIcon className="size-4" />
                  <span>Send email</span>
                </Link>
                <Link
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 button-md text-foreground transition-colors duration-300 hover:bg-secondary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon className="size-4" />
                </Link>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="caption-4 text-muted-foreground">
                © {new Date().getFullYear()} {DATA.name}. {DATA.location}.
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href={DATA.contact.social.GitHub.url}
                  target="_blank"
                  className="caption-4 text-muted-foreground hover:text-foreground"
                >
                  GitHub
                </Link>
                <Link
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  className="caption-4 text-muted-foreground hover:text-foreground"
                >
                  LinkedIn
                </Link>
                <Link
                  href={DATA.contact.social.Resume.url}
                  target="_blank"
                  className="caption-4 text-muted-foreground hover:text-foreground"
                >
                  Resume PDF
                </Link>
                <Link
                  href="/blog"
                  className="caption-4 text-muted-foreground hover:text-foreground"
                >
                  Blog
                </Link>
              </div>
            </div>
          </div>
        </SectionReveal>
      </footer>

      <Script
        src="https://www.asistent.site/widget/chatbot-widget.js"
        data-chat-base="https://chat.asistent.site/"
        data-widget-key="091e1f797e1093fab8909944990ebaba"
        strategy="afterInteractive"
        defer
      />
    </main>
  );
}
