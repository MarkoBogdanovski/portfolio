import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export type WorkProject = {
  name: string;
  problem: string | null;
  solutionAndImplementation: readonly string[];
};

export type WorkSectionKey =
  | "engineeringAndImplementation"
  | "result"
  | "productAndPlatformDelivery"
  | "technicalOwnershipAndLeadership";

export type WorkExperience = {
  company: string;
  role: string;
  href?: string;
  logoUrl?: string;
  startDate: string;
  endDate: string;
  location: string | null;
  context: string | null;
  highlights: readonly string[];
  projects: readonly WorkProject[];
  sections: Partial<Record<WorkSectionKey, readonly string[]>> | null;
  technologies: readonly string[];
};

export type IndependentProject = {
  name: string;
  role: string;
  href?: string;
  logoUrl?: string;
  startDate: string;
  endDate: string;
  overview: string;
  architectureAndImplementation: readonly string[];
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export function formatResumeDate(value: string) {
  if (value === "Present") return "Present";
  const [year, month] = value.split("-");
  const monthIndex = Number(month) - 1;
  if (!year || monthIndex < 0 || monthIndex > 11) return value;
  return `${MONTHS[monthIndex]} ${year}`;
}

export function formatResumePeriod(start: string, end: string) {
  return `${formatResumeDate(start)} - ${formatResumeDate(end)}`;
}

function work(
  entry: Omit<
    WorkExperience,
    "location" | "context" | "highlights" | "projects" | "sections" | "technologies"
  > &
    Partial<
      Pick<
        WorkExperience,
        "location" | "context" | "highlights" | "projects" | "sections" | "technologies"
      >
    >
): WorkExperience {
  return {
    location: entry.location ?? null,
    context: entry.context ?? null,
    highlights: entry.highlights ?? [],
    projects: entry.projects ?? [],
    sections: entry.sections ?? null,
    technologies: entry.technologies ?? [],
    company: entry.company,
    role: entry.role,
    href: entry.href,
    logoUrl: entry.logoUrl,
    startDate: entry.startDate,
    endDate: entry.endDate,
  };
}

export const WORK_SECTION_LABELS: Record<WorkSectionKey, string> = {
  engineeringAndImplementation: "Engineering & Implementation",
  result: "Result",
  productAndPlatformDelivery: "Product & Platform Delivery",
  technicalOwnershipAndLeadership: "Technical Ownership & Leadership",
};

export const SKILL_LABELS: Record<string, string> = {
  languagesAndBackend: "Languages & Backend",
  frontend: "Frontend",
  aiAndData: "AI & Data",
  cloudAndInfrastructure: "Cloud & Infrastructure",
  databasesAndSystems: "Databases & Systems",
  engineeringPractices: "Engineering Practices",
};

export const DATA = {
  name: "Marko Bogdanovski",
  initials: "MB",
  url: "https://markobogdanovski.site",
  location: "Belgrade, Serbia",
  locationLink: "https://www.google.com/maps/place/belgrade",
  description: "Senior Software Engineer | AI & Platform Engineering",
  summary:
    "Senior Software Engineer with 9+ years of experience designing, architecting, and delivering scalable software platforms across AI, cloud infrastructure, and full-stack development. Experienced in leading technical initiatives, translating complex business requirements into robust architectures, and driving products from initial concept to production. Focused on distributed systems, AI-powered applications, system reliability, and engineering solutions that balance technical excellence with business impact.",
  avatarUrl: "/marko-bogdanovski.jpg",
  skills: {
    languagesAndBackend: [
      "NestJS",
      "Express.js",
      "Python",
      "PHP",
      "FastAPI",
      "Laravel",
    ],
    frontend: [
      "React",
      "Next.js",
      "Vue.js",
      "Nuxt.js",
      "Svelte",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
    ],
    aiAndData: [
      "LLMs",
      "LangChain",
      "LangGraph",
      "MCP",
      "RAG",
      "Azure AI Search",
      "Azure AI Document Intelligence",
      "Snowflake Cortex",
    ],
    cloudAndInfrastructure: [
      "AWS",
      "Azure",
      "Snowflake",
      "Docker",
      "S3",
      "Lambda",
      "SQS",
      "AWS Rekognition",
    ],
    databasesAndSystems: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Redis",
      "WebSockets",
    ],
    engineeringPractices: [
      "System Architecture",
      "RBAC",
      "CI/CD",
      "System Integration",
      "Microservices",
    ],
  },
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "me@markobogdanovski.site",
    tel: "#",
    social: {
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/markobogdanovski/",
        icon: Icons.linkedin,
        navbar: true,
      },
      GitHub: {
        name: "GitHub",
        url: "https://github.com/markobogdanovski",
        icon: Icons.github,
        navbar: true,
      },
      Resume: {
        name: "Resume",
        url: "/Marko Bogdanovski Resume.pdf",
        icon: Icons.file,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:me@markobogdanovski.site",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  work: [
    work({
      company: "Perplexity",
      role: "Member of the Technical Staff",
      href: "https://perplexity.ai/",
      logoUrl: "/perplexity.webp",
      startDate: "2026-10",
      endDate: "Present",
      highlights: [
        "Contribute to technical initiatives across AI systems and platform engineering, focusing on reliability, scalability, and practical product execution from concept to production.",
        "Architect and deliver distributed backend and AI capabilities aligned with core system reliability and performance goals.",
      ],
    }),
    work({
      company: "BlueCloud",
      role: "AI Implementation Strategist",
      href: "https://blue.cloud/",
      logoUrl: "/bluecloudservices_logo.jpeg",
      startDate: "2024-09",
      endDate: "2026-03",
      location: "Remote",
      projects: [
        {
          name: "Confidential Banking Client — AI-Native CRM Platform",
          problem:
            "A global network of partners managed client relationships through separate systems. Critical features and infrastructure built on top of those systems increased architectural complexity and made maintenance, integration, and trust more difficult.",
          solutionAndImplementation: [
            "Architected an AI-native platform designed to build richer customer context from purchase and interaction data.",
            "Built automated ETL and RAG pipelines using FastAPI to collect and process raw user data.",
            "Developed an agentic support bot using NestJS and LangGraph to provide user-specific information and perform user-specific actions.",
            "Developed KYC verification capabilities using AWS Rekognition and AWS IDP.",
            "Implemented governance and security strictly with Snowflake products, keeping access control and data security within the Snowflake environment.",
            "Collaborated with client-side infrastructure, data, and ML stakeholders to understand existing systems, dependencies, constraints, and data requirements.",
          ],
        },
        {
          name: "Global Audience Measurement & Marketing Analytics Company — Snowflake Native AI Analytics Platform",
          problem: null,
          solutionAndImplementation: [
            "Designed a Snowflake Native App architecture that keeps data processing within Snowflake, preserving data isolation and security boundaries.",
            "Worked with Snowflake Cortex AI and LLM capabilities to extend the existing analytics infrastructure.",
            "Co-developed an LLM-powered Analyses Flow to interpret queries, generate optimized SQL queries, and return interactive analytical results.",
            "Enabled sales forecasting capabilities, allowing product teams to predict future sales using brand-level information.",
          ],
        },
        {
          name: "Global Biotech Company — Enterprise AI Governance & Security",
          problem:
            "AI adoption across research and enterprise teams had outpaced governance capabilities. The organization lacked consistent controls over who could develop and consume AI capabilities, introducing compliance and security risks within a regulated environment.",
          solutionAndImplementation: [
            "Led the design and deployment of a role-based access control (RBAC) framework across Snowflake Cortex environments.",
            "Established a structured role hierarchy aligned with organizational business functions.",
            "Implemented separation of duties between AI creators and AI consumers.",
            "Established consistent governance and access-control policies across Snowflake Cortex resources.",
            "Leveraged Snowflake Cortex Code (CoCo) to translate security requirements into precise SQL grant statements and access configurations.",
            "Resolved a separate cloud-access issue blocking critical business workflows in under one hour.",
          ],
        },
      ],
    }),
    work({
      company: "Ledger Leopard",
      role: "Tech Lead",
      href: "https://ledgerleopard.com/",
      logoUrl: "/ledger_leopard_logo.jpeg",
      startDate: "2023-08",
      endDate: "2024-03",
      location: "Remote",
      context:
        "Joined an ongoing platform development effort after the original lead developer departed, taking ownership of the existing codebase and its technical direction as the product approached production deployment.",
      sections: {
        engineeringAndImplementation: [
          "Took ownership of platform stability, security, and scalability, identifying architectural weaknesses and addressing critical issues ahead of production.",
          "Ran stress tests with Grafana k6, analyzed application bottlenecks, and optimized existing workflows, improving platform performance and operational efficiency by approximately 20%.",
          "Integrated OpenAI and Azure AI services into the existing platform, developing Azure AI Document Intelligence worker services for automated document processing and scraper/parser worker services to ingest business website content as a knowledge source for chatbot systems.",
          "Implemented role-based access control (RBAC) and policy management to strengthen platform security.",
        ],
        result: [
          "Stabilized, hardened, and brought the platform into production-ready shape in 2 months.",
        ],
      },
    }),
    work({
      company: "Elemental",
      role: "Frontend Lead",
      href: "https://sendelemental.com",
      logoUrl: "/sendelemental_logo.jpeg",
      startDate: "2021-06",
      endDate: "2023-08",
      location: "Remote",
      context:
        "Joined to take full ownership of frontend engineering, working alongside the CTO, who led backend development. The existing backend infrastructure supported the parent company's services and customers, with Campaigns as its initial product capability.",
      sections: {
        productAndPlatformDelivery: [
          "Built a proof of concept within the first 2–3 months covering basic user management, Campaigns, and an interactive workflow graph editor to validate Journeys as a core platform capability.",
          "Expanded Journeys into a reusable MVP with workflow building blocks including campaign configuration, source groups, conditional branching, filters, and wait nodes, alongside LLM-powered workflow template generation and recommendations based on successful templates in the same business niche.",
          "Post-MVP, led a built-from-scratch rebuild with a new design focused exclusively on Journeys, overhauling frontend architecture and optimizing application performance.",
        ],
        technicalOwnershipAndLeadership: [
          "Owned frontend engineering and contributed to platform architecture, roadmap planning, and product direction alongside the CTO.",
          "Coordinated frontend execution and cross-team delivery, aligning releases with product timelines and priorities.",
          "Mentored frontend developers, participated in technical interviews and onboarding, and helped resolve cross-team blockers.",
          "Implemented AWS S3 and Lambda workflows for asset storage, resizing, and parsing.",
          "Worked directly with Beefree and React Flow developers to address security concerns and resolve complex integration and implementation issues.",
        ],
      },
    }),
    work({
      company: "Momnt",
      role: "Senior Frontend Developer",
      href: "https://www.momnt.com/",
      logoUrl: "/momnt.svg",
      startDate: "2020-01",
      endDate: "2021-06",
      location: "Remote",
      context:
        "Joined as a replacement for the existing frontend developer, taking responsibility for frontend development within a small cross-functional team consisting of frontend, backend, QA, and DevOps/product ownership.",
      highlights: [
        "Took ownership of frontend development and maintenance of the merchant-facing dashboard, which also served as the merchant's operational workspace.",
        "Focused on delivering a reliable, polished, and high-quality user experience.",
        "Developed platform components from Figma designs.",
        "Developed onboarding and fraud-check widgets embedded in client websites.",
      ],
      technologies: [
        "Vue.js",
        "Nuxt.js",
        "Tailwind CSS",
        "TypeScript",
        "Figma",
        "GitLab CI/CD",
      ],
    }),
    work({
      company: "Serbia BroadBand (SBB)",
      role: "Software Engineer",
      href: "https://sbb.rs/",
      logoUrl: "/sbb_serbia_broadband_logo.jpeg",
      startDate: "2016-08",
      endDate: "2021-06",
      location: "Belgrade",
      context:
        "Joined a very small team of developers straight from high school, taking full ownership of 2 projects from the start. Worked closely with other teams, notably network engineers and sysadmins.",
      projects: [
        {
          name: "Unified User Management & Platform Integration",
          problem:
            "SBB's hosting ecosystem consisted of several independent platforms, including traditional server hosting, cloud hosting, and a landing/client dashboard. All relied on an aging PHP-based core billing platform for user management, creating tight coupling between customer identity and billing infrastructure.",
          solutionAndImplementation: [
            "Designed and developed a centralized User service using Laravel Lumen, acting as an integration gateway for user management across the hosting ecosystem.",
            "Moved common user-related functionality behind a shared integration layer, reducing direct dependency on the legacy billing platform.",
            "Implemented cross-domain session handling to support authentication and user sessions across different platforms.",
          ],
        },
        {
          name: "Hosting Platform UI Modernization",
          problem:
            "The hosting ecosystem had evolved through independently developed platforms over several years. Traditional hosting, cloud hosting, and customer-facing interfaces had inconsistent visual languages and branding, resulting in a fragmented user experience.",
          solutionAndImplementation: [
            "Led the UI modernization across the Hosting and Cloud Platform, establishing a more consistent visual identity and unified customer experience.",
            "Refreshed existing interfaces primarily through CSS updates, modernizing layouts, styling, and visual presentation while preserving established functionality.",
          ],
        },
        {
          name: "Hosting & Cloud Infrastructure",
          problem: null,
          solutionAndImplementation: [
            "Collaborated with network engineers and system administrators to develop and deploy product instances for Montenegro and Bosnia and Herzegovina.",
            "Integrated a 3D Secure payment gateway.",
            "Extended OnApp cloud hosting capabilities with Remote Terminal Console, disk resizing, automated operating system installation, and server and disk renaming.",
          ],
        },
      ],
      technologies: [
        "PHP",
        "Laravel Lumen",
        "Symfony 2",
        "Zend 1",
        "JavaScript",
        "jQuery",
        "CSS",
        "Oracle DB",
        "JWT",
        "WebSockets",
        "OnApp",
      ],
    }),
  ],
  independentProjects: [
    {
      name: "Virtuelni Asistent — Agentic AI Platform",
      role: "Independent Project",
      href: "https://asistent.site/",
      logoUrl: "/virtuelni-asistent.jpeg",
      startDate: "2026-03",
      endDate: "Present",
      overview:
        "An independently developed platform exploring agentic AI workflows, distributed agent orchestration, and service-oriented architecture.",
      architectureAndImplementation: [
        "Designed a service-oriented architecture using NestJS and Python-based MCP servers.",
        "Integrated LLM capabilities and agentic workflows using LangChain.",
        "Built embedding, re-ranking, and document summarization workflows using AWS Bedrock and Lambda.",
        "Implemented Redis-based semantic search caching and AWS SQS message queuing.",
        "Integrated PostgreSQL for persistent application data.",
      ],
    },
  ] satisfies IndependentProject[],
  education: [
    {
      school: "Electrical Engineering High School ”Nikola Tesla”",
      href: "https://etsntesla.edu.rs/",
      degree: "High School Diploma, Multimedia",
      logoUrl: "/ets nikola tesla.png",
      start: "",
      end: "",
    },
  ],
  certificates: [
    {
      issuer: "Microsoft",
      href: "https://coursera.org/verify/FBSV8914GN1E",
      title: "Foundations of AI and Machine Learning",
      logoUrl: "/microsoft-certified-fundamentals-badge.svg",
      date: "2026-05",
    },
    {
      issuer: "IBM",
      title: "Agentic AI with LangChain and LangGraph",
      date: "2026-05",
    },
  ],
  projects: [
    {
      title: "Aisec",
      href: "https://aisec.vercel.app/",
      dates: "March 2026",
      active: true,
      description:
        "A web platform for an AI-powered Web3 security platform that provides smart contract analysis, vulnerability detection, and real-time security monitoring.",
      technologies: [
        "NextJs",
        "NestJS",
        "Supabase",
        "Github Actions",
        "Azure",
        "Docker",
        "Tailwind",
        "WebSockets",
      ],
      links: [
        {
          type: "Official Repository",
          href: "https://github.com/MarkoBogdanovski/aisec",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://res.cloudinary.com/dwl9ar0hz/video/upload/v1776333236/linkedin-video_rqerle.mp4",
    },
    {
      title: "Obba",
      href: "https://www.producthunt.com/products/obba-store",
      dates: "Sep 2019 - Aug 2020",
      active: false,
      description: "Developed multi vendor e-commerce platform.",
      technologies: [
        "Laravel",
        "NuxtJS",
        "Vuex",
        "Gitlab CI/CD",
        "EC2",
        "S3",
        "Docker",
        "PostgreSQL",
        "Tailwind",
        "Socket.io",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.producthunt.com/products/obba-store",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://res.cloudinary.com/dwl9ar0hz/video/upload/f_webm,vc_vp9,q_auto/v1724614434/w45jzs4k2fvj0pvsesqm",
    },
    {
      title: "Glorious CMS",
      href: "https://glorious.free.nf",
      dates: "February 2016",
      active: true,
      description:
        "Developed back in 2016 for a hackaton for the university scholarship.",
      technologies: ["PHP", "jQuery", "Bootstrap", "MySQL"],
      links: [
        {
          type: "Website",
          href: "https://glorious.free.nf",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://res.cloudinary.com/dwl9ar0hz/video/upload/f_webm,vc_vp9,q_auto/v1724614368/rueqfc4o5jssbmfctcf4",
    },
  ],
};
