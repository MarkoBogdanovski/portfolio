export type CaseStudyRisk = {
  risk: string;
  mitigation: string;
};

export type CaseStudyItem = {
  title: string;
  description: string;
};

export type CaseStudyFlowStep = {
  step: string;
  title: string;
  detail: string;
  actor: string;
};

export type CaseStudyBoundaryLayer = {
  layer: string;
  role: string;
  controls: readonly string[];
};

export type CaseStudy = {
  slug: string;
  aliases?: readonly string[];
  number: string;
  projectName: string;
  projectType: string;
  focus: string;
  titleLine1: string;
  titleLine2: string;
  summary: string;
  tagline: string;
  liveUrl?: string;
  metadataSpecs: readonly {
    label: string;
    value: string;
  }[];
  challenge: {
    paragraphs: readonly string[];
    securityParagraphs: readonly string[];
    trustBoundaryTitle: string;
    trustBoundarySummary: string;
    risks: readonly CaseStudyRisk[];
    ongoingConsiderations: string;
  };
  solution: {
    intro: readonly string[];
    solves: readonly CaseStudyItem[];
    experienceSteps: readonly CaseStudyFlowStep[];
    boundaryLayers: readonly CaseStudyBoundaryLayer[];
    priorities: readonly CaseStudyItem[];
  };
  result: {
    outcomes: readonly string[];
    architectureSummary: readonly string[];
    stack: readonly string[];
  };
};

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: "virtuelni-asistent",
    aliases: ["chatbot"],
    number: "01",
    projectName: "Virtuelni Asistent",
    projectType: "AI SaaS platform",
    focus: "Knowledge discovery, customer self service, and organization specific chat",
    titleLine1: "Turning company knowledge",
    titleLine2: "into an AI assistant",
    summary:
      "Virtuelni Asistent is a platform that helps organizations make their website and documentation useful through conversation. Instead of sending visitors searching through pages or leaving teams to answer the same questions repeatedly, organizations can create an AI assistant grounded in their own content and embed it on their website.",
    tagline:
      "Treating AI output as content, not authority, while connecting customer questions directly to organization knowledge.",
    liveUrl: "https://asistent.site/",
    metadataSpecs: [
      {
        label: "Project type",
        value: "AI SaaS platform",
      },
      {
        label: "Focus",
        value: "Knowledge discovery & customer self service",
      },
      {
        label: "Architecture",
        value: "NestJS gateway, Python MCP servers, AWS Bedrock & Lambda",
      },
      {
        label: "Security model",
        value: "Auth0 validation, tenant scoping, shared secret webhooks",
      },
    ],
    challenge: {
      paragraphs: [
        "Useful information is often spread across websites, documents, and internal resources. Customers struggle to locate the right answer, while support teams spend time responding to recurring questions.",
        "A generic chatbot does not solve the whole problem: without reliable access to an organization's own knowledge, its responses may be irrelevant or unsupported. Even when an organization has that knowledge available, turning it into an assistant can involve complex setup, content management, and ongoing oversight.",
        "The challenge was to make that process more practical: help organizations turn existing content into an accessible, customizable assistant without losing control of its knowledge or experience.",
      ],
      securityParagraphs: [
        "A chatbot that can access organization specific information must protect more than login credentials. It must also prevent one organization's data from appearing in another organization's answers, and ensure the AI layer cannot grant itself access or permissions.",
        "The NestJS gateway serves as the security boundary between users and the platform. Auth0 tokens are validated there, and authorization and tenant context come from trusted server side identity rather than roles or organization IDs supplied by the browser. The chat service handles the conversation, without becoming the authority for who a user is or what they may access.",
      ],
      trustBoundaryTitle: "A deliberate trust boundary",
      trustBoundarySummary:
        "The key architectural decision was to treat AI output as content, not authority. The assistant helps users find information, while authentication, tenant resolution, and permission checks belong to the backend rather than the model, prompt, or client.",
      risks: [
        {
          risk: "Cross organization data exposure",
          mitigation:
            "The platform is designed around organization scoped content and requests, limiting retrieval to the requesting organization's knowledge base.",
        },
        {
          risk: "Untrusted identity or permissions",
          mitigation:
            "Auth0 token validation and role based access controls are centralized at the gateway, so the frontend is never treated as a trusted source of authorization.",
        },
        {
          risk: "Excessive privileges in the AI layer",
          mitigation:
            "The assistant generates responses from retrieved content while the gateway remains responsible for access decisions, keeping privileged actions and permission grants outside the model layer.",
        },
        {
          risk: "Unprotected service to service requests",
          mitigation:
            "Internal webhook calls require a shared secret, adding an explicit verification check for communication between platform services.",
        },
        {
          risk: "Credential exposure",
          mitigation:
            "Environment specific configuration and secret handling keep credentials out of ordinary application flows and support deployment specific settings.",
        },
      ],
      ongoingConsiderations:
        "As with any retrieval augmented assistant, prompt injection resilience and answer factual accuracy remain ongoing operational risks rather than fully solved problems. Tenant scoping across every retrieval path and active gateway RBAC checks are designed as core architectural boundaries that require continuous verification per deployment.",
    },
    solution: {
      intro: [
        "Virtuelni Asistent brings knowledge preparation and the customer facing conversation into one platform.",
        "Organizations add website content and documents as knowledge sources. The platform processes that content so relevant information can be surfaced when someone asks a question, and visitors interact with the assistant through the web experience or an embeddable widget.",
        "The goal is not simply to generate a response, but to connect a user's question with the organization's own information and make that information easier to access.",
      ],
      solves: [
        {
          title: "Makes existing knowledge easier to find",
          description:
            "Instead of requiring visitors to navigate a large website or documentation set, the assistant offers a conversational way to discover relevant information.",
        },
        {
          title: "Helps reduce repetitive support work",
          description:
            "By giving customers a self service path to common answers, the platform is designed to help support teams spend less time repeating basic information and more time on questions that need personal attention.",
        },
        {
          title: "Keeps responses tied to organizational content",
          description:
            "The assistant uses ingested website and document content to find relevant context for a response, providing a grounded foundation rather than answering without reference to company material.",
        },
        {
          title: "Gives organizations control over the experience",
          description:
            "Teams manage sites and documents, configure the widget's appearance, and guide users with suggested questions so the assistant fits their brand and support workflow.",
        },
        {
          title: "Supports multiple organizations and roles",
          description:
            "Organization aware data isolation and role based access controls allow teams to manage their own content and settings within a multi tenant product.",
        },
      ],
      experienceSteps: [
        {
          step: "01",
          title: "Add knowledge",
          detail:
            "An organization connects a website or uploads documents as structured knowledge sources.",
          actor: "Admin dashboard",
        },
        {
          step: "02",
          title: "Prepare content",
          detail:
            "The platform processes and indexes the material so relevant passages can be searched accurately.",
          actor: "Ingestion pipeline",
        },
        {
          step: "03",
          title: "Configure the assistant",
          detail:
            "The organization customizes the embeddable widget appearance and defines suggested starter questions.",
          actor: "Widget configuration",
        },
        {
          step: "04",
          title: "Answer questions",
          detail:
            "A visitor asks a question in natural language directly on the organization's website or web app.",
          actor: "Embeddable widget",
        },
        {
          step: "05",
          title: "Find relevant context",
          detail:
            "The system searches the organization's scoped knowledge base and shapes a response grounded in those results.",
          actor: "Scoped retrieval",
        },
      ],
      boundaryLayers: [
        {
          layer: "Browser & Embeddable Widget",
          role: "Untrusted presentation surface",
          controls: [
            "Sends visitor prompts or authenticated user tokens",
            "Never trusted for tenant IDs or role assertions",
            "Renders suggested questions and branded widget UI",
          ],
        },
        {
          layer: "NestJS API Gateway",
          role: "Central security & tenant boundary",
          controls: [
            "Validates Auth0 tokens on protected routes",
            "Resolves tenant context from server side identity",
            "Enforces role based access control policies",
          ],
        },
        {
          layer: "Chat & Ingestion Services",
          role: "Scoped execution & retrieval",
          controls: [
            "Queries only the resolved organization's content",
            "Verifies internal webhooks with a shared secret",
            "Separates content processing from chat workloads",
          ],
        },
      ],
      priorities: [
        {
          title: "Useful answers over novelty",
          description:
            "The assistant is valuable when it helps people find accurate information, not simply because it uses AI.",
        },
        {
          title: "Organization owned knowledge",
          description:
            "Responses are grounded in the websites and documents each organization provides and maintains.",
        },
        {
          title: "Simple customer access",
          description:
            "An embeddable widget brings conversational discovery directly to the organization's existing website.",
        },
        {
          title: "Manageability",
          description:
            "Content sources, widget settings, users, and organizational controls live in one cohesive platform rather than separate workflows.",
        },
        {
          title: "Room to scale",
          description:
            "Content processing and chat workloads are separated into distinct services so each part can be operated and scaled independently.",
        },
      ],
    },
    result: {
      outcomes: [
        "The project brings together a content management workflow and a conversational interface, giving organizations a practical way to expose their knowledge through a branded AI assistant.",
        "For visitors, the intended benefit is a direct route to relevant answers without digging through scattered documentation. For organizations, it provides a configurable self service channel anchored in their own content and guarded by clear tenant boundaries.",
      ],
      architectureSummary: [
        "The experience is supported by a web application for managing organizations, content sources, and widget settings, backed by a service oriented architecture combining NestJS orchestration, Python based MCP servers, and LangChain agentic workflows.",
        "Embedding, reranking, and document summarization run on AWS Bedrock and Lambda with AWS SQS message queuing, Redis semantic search caching, and PostgreSQL persistence, while identity, tenancy, and permission enforcement remain inside the NestJS gateway.",
      ],
      stack: [
        "NestJS",
        "Python MCP",
        "LangChain",
        "AWS Bedrock",
        "AWS Lambda",
        "AWS SQS",
        "Redis",
        "PostgreSQL",
        "Auth0",
        "RBAC",
        "Embeddable JS widget",
      ],
    },
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}

export function getCaseStudyByAlias(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.aliases?.includes(slug));
}
