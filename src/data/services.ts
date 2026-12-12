import { BRAND } from "@/config/branding";

export type ServiceSlug =
  | "digital-product-engineering"
  | "commerce-solutions"
  | "intelligent-systems-automation";

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceOffering {
  slug: ServiceSlug;
  number: string;
  eyebrow: string;
  title: string;
  outcomeHeadline: string;
  summary: string;
  painPoints: string[];
  deliverables: ServiceDeliverable[];
  processSteps: {
    title: string;
    description: string;
  }[];
  faqs: ServiceFaq[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

/**
 * Shared company details for service-page components and enquiry CTAs.
 * Keep legal identity and contact information sourced from branding.ts.
 */
export const SERVICE_CONTACT = {
  companyName: BRAND.legalName,
  email: BRAND.email,
  registrationNumber: BRAND.regulatoryIds.find((item) => item.name === "RC Number")?.value,
  href: "/contact",
} as const;

export const SERVICES: ServiceOffering[] = [
  {
    slug: "digital-product-engineering",
    number: "01",
    eyebrow: "Design & Development",
    title: "Digital Product Engineering",
    outcomeHeadline: "Turn a clear business idea into a digital product people can use.",
    summary:
      "We help shape, design and develop websites, web applications and tailored digital tools around real business requirements. From the first product decisions to a working release, the focus stays on usability, maintainability and a dependable experience across devices.",
    painPoints: [
      "A promising idea is still difficult to explain, scope or turn into a practical first release.",
      "An existing website or application no longer supports the way customers or teams need to work.",
      "Unclear requirements and disconnected design and development decisions are creating rework.",
      "The product feels slow, difficult to use or unreliable on everyday mobile devices.",
    ],
    deliverables: [
      {
        title: "Product discovery & technical direction",
        description:
          "A structured understanding of the users, business goals, requirements and constraints, translated into a practical scope and implementation direction.",
      },
      {
        title: "Interface & experience design",
        description:
          "Clear user flows, page structures and responsive interface designs that make the product easier to understand and use.",
      },
      {
        title: "Website & application development",
        description:
          "Responsive websites and web applications built around the agreed requirements, with maintainable code and considered technical foundations.",
      },
      {
        title: "Testing, launch & handover",
        description:
          "Functional and responsive checks, deployment support, and a handover covering the delivered work and agreed next steps.",
      },
    ],
    processSteps: [
      {
        title: "Understand & scope",
        description:
          "Clarify the problem, intended users, business priorities, essential features and delivery constraints.",
      },
      {
        title: "Plan & design",
        description:
          "Define the product structure and technical approach, then shape the key screens and user journeys.",
      },
      {
        title: "Build & verify",
        description:
          "Develop the agreed product in focused stages and check its core functionality, responsiveness and quality.",
      },
      {
        title: "Launch & hand over",
        description:
          "Prepare the release, support deployment and provide a clear handover with recommendations for what comes next.",
      },
    ],
    faqs: [
      {
        question: "Can you help if I only have an idea?",
        answer:
          "Yes. We can begin by clarifying the problem, intended users and essential requirements, then define a realistic first scope before development begins.",
      },
      {
        question: "Do you build both websites and web applications?",
        answer:
          "Yes. The right approach depends on the job: this service can cover business websites, landing pages, web applications and tailored browser-based tools.",
      },
      {
        question: "How long does a project take?",
        answer:
          "Timing depends on the scope, integrations, content readiness and review process. We establish a delivery plan after understanding the requirements rather than promising a one-size-fits-all timeline.",
      },
      {
        question: "How do we get started?",
        answer:
          "Share what you want to build, who it is for and what outcome matters most through the project enquiry form. We will use that information to discuss a suitable scope.",
      },
    ],
    seo: {
      title: "Digital Product Engineering in Nigeria",
      description:
        "Legit Creations designs and develops business websites, web applications and tailored digital products for organisations in Nigeria and West Africa.",
      keywords: [
        "digital product engineering Nigeria",
        "web application development Nigeria",
        "business website development",
        "custom software development",
        "web development West Africa",
      ],
    },
  },
  {
    slug: "commerce-solutions",
    number: "02",
    eyebrow: "Digital Commerce",
    title: "Commerce Solutions",
    outcomeHeadline: "Make buying simpler, from the first product view to checkout.",
    summary:
      "We build and improve digital commerce experiences for businesses that sell online. That can mean a new storefront, a better mobile shopping journey or carefully scoped connections between products, payments and order workflows.",
    painPoints: [
      "A storefront takes too long to load or feels difficult to use on a mobile phone.",
      "Product information, categories and navigation make it harder for customers to find what they want.",
      "The path from product selection to checkout contains unnecessary steps or confusing interactions.",
      "Storefront, payment and order processes are disconnected and require avoidable manual work.",
    ],
    deliverables: [
      {
        title: "Storefront design & development",
        description:
          "A responsive online storefront shaped around the catalogue, customer journey and operating needs of the business.",
      },
      {
        title: "Product catalogue & discovery",
        description:
          "Organised product categories, detail pages and browsing patterns that help customers understand and find products.",
      },
      {
        title: "Cart, checkout & payment integration",
        description:
          "A considered purchase flow and, where agreed, integration with suitable payment providers and commerce services.",
      },
      {
        title: "Performance, testing & handover",
        description:
          "Checks across key shopping journeys, mobile layouts and agreed performance measures, followed by deployment support and handover.",
      },
    ],
    processSteps: [
      {
        title: "Review the commerce journey",
        description:
          "Understand the catalogue, customers, current platform, checkout friction and operational requirements.",
      },
      {
        title: "Plan the storefront",
        description:
          "Agree the platform approach, information structure, key shopping flows and integrations required for the project.",
      },
      {
        title: "Build & integrate",
        description:
          "Develop the storefront and implement the agreed catalogue, checkout and service connections.",
      },
      {
        title: "Test & launch",
        description:
          "Verify the essential shopping journeys across devices, prepare deployment and hand over the delivered system.",
      },
    ],
    faqs: [
      {
        question: "Can you improve an online store we already have?",
        answer:
          "Yes. We can review the current storefront and identify practical improvements to its experience, performance, structure or integrations before agreeing the work.",
      },
      {
        question: "Can you connect payment providers?",
        answer:
          "Payment integration can be included where the provider, account access, platform and technical requirements are suitable. The exact integration is confirmed during scoping.",
      },
      {
        question: "Do you only build custom or headless stores?",
        answer:
          "No. The best approach depends on the business, budget, existing platform and required flexibility. We assess those factors before recommending a build approach.",
      },
      {
        question: "How do I start a commerce project?",
        answer:
          "Share your current store URL if you have one, the products or services you sell, the main issue you want to solve and your intended timeline through the project enquiry form.",
      },
    ],
    seo: {
      title: "E-commerce & Commerce Solutions in Nigeria",
      description:
        "Build or improve your online store with responsive storefronts, organised product catalogues and practical checkout integrations from Legit Creations.",
      keywords: [
        "ecommerce website development Nigeria",
        "online store development",
        "ecommerce solutions Nigeria",
        "ecommerce platform development",
        "online storefront design",
        "digital commerce West Africa",
      ],
    },
  },
  {
    slug: "intelligent-systems-automation",
    number: "03",
    eyebrow: "Systems & Integration",
    title: "Intelligent Systems & Automation",
    outcomeHeadline: "Connect everyday tools and reduce repetitive business work.",
    summary:
      "We help businesses make their digital operations work together. From workflow automation and system integrations to carefully scoped AI-enabled features, we focus on practical improvements that reduce manual steps and make information easier to move through a business.",
    painPoints: [
      "Teams repeatedly copy information between spreadsheets, forms and business applications.",
      "Routine requests and administrative tasks depend on manual follow-up at every stage.",
      "Business tools hold separate pieces of information and do not share updates reliably.",
      "A potential AI use case is clear, but its place in the workflow and the safeguards it needs are not.",
    ],
    deliverables: [
      {
        title: "Workflow mapping & automation",
        description:
          "A documented view of the current process and agreed automations for suitable repetitive tasks, with clear hand-off and exception points.",
      },
      {
        title: "Business system integration",
        description:
          "Practical connections between supported tools and services so agreed information can move between systems with less manual handling.",
      },
      {
        title: "AI-enabled workflow features",
        description:
          "Scoped AI integrations for suitable tasks such as drafting, classification, information extraction or assisted search, with human review where appropriate.",
      },
      {
        title: "Configuration, testing & documentation",
        description:
          "Testing of normal and exception paths, configuration notes and a handover explaining how the delivered workflow operates.",
      },
    ],
    processSteps: [
      {
        title: "Map the current workflow",
        description:
          "Identify the people, tools, repeated tasks, data involved and points where work slows down or errors occur.",
      },
      {
        title: "Define the right intervention",
        description:
          "Choose which steps should be simplified, integrated or automated, and identify access, privacy and review requirements.",
      },
      {
        title: "Configure & integrate",
        description:
          "Implement the agreed workflow and connect the required systems or AI services within the defined scope.",
      },
      {
        title: "Test & hand over",
        description:
          "Check expected outcomes and exception handling, document the workflow and explain how to operate and maintain it.",
      },
    ],
    faqs: [
      {
        question: "Do we need to replace our existing business software?",
        answer:
          "Not necessarily. We first review the tools you already use and determine whether they can be connected or configured to support the intended workflow.",
      },
      {
        question: "Can AI make decisions or run processes without staff?",
        answer:
          "Some tasks can be automated, but the appropriate level of autonomy depends on risk and business context. Sensitive or consequential workflows should include clear human review and escalation.",
      },
      {
        question: "What systems can you integrate?",
        answer:
          "This depends on the tools involved and the integration options they provide, such as APIs, webhooks or supported automation services. We confirm feasibility during discovery.",
      },
      {
        question: "How do we begin?",
        answer:
          "Describe the repetitive task or disconnected process, the tools involved and what a better outcome would look like. We can then assess whether automation or integration is appropriate.",
      },
    ],
    seo: {
      title: "Business Automation & AI Integration",
      description:
        "Connect business software, automate repetitive workflows and integrate practical AI features with Legit Creations' intelligent systems services.",
      keywords: [
        "business process automation Nigeria",
        "workflow automation services",
        "AI integration for business",
        "business systems integration",
        "workflow automation Nigeria",
        "intelligent business systems",
      ],
    },
  },
];

export const SERVICE_INQUIRY_OPTIONS = [
  { value: "general-inquiry", label: "General Inquiry" },
  ...SERVICES.map((service) => ({
    value: service.slug,
    label: service.title,
  })),
  { value: "business-partnership", label: "Business / Partnership" },
  { value: "investment-growth", label: "Investment / Growth" },
] as const;

export function getServiceBySlug(slug: string): ServiceOffering | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
