/**
 * Single source of truth for services, scope and starting-from pricing.
 *
 * COMMERCIAL RULE: Every price below is an ENTRY POINT ("From RM..."), never a
 * fixed quotation or a spending ceiling. Final investment is scoped individually
 * against complexity, integrations, architecture, security, timeline and support.
 */

export interface ProcessStep {
  number: string;
  title: string;
  detail: string;
}

export interface Service {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  headline: string;
  summary: string;
  /** Entry-point price only. Never a cap or fixed package price. */
  startingPrice: string;
  startingAmountMYR: number;
  description: string;
  businessProblems: string[];
  scope: string[];
  deliverables: string[];
  technologyCapabilities: string[];
  suitableFor: string[];
  deliveryFocus: string;
  seoTitle: string;
  seoDescription: string;
}

export interface EnterpriseEngagement {
  name: string;
  priceLabel: string;
  description: string;
  suitableFor: string[];
  scope: string[];
}

export const PRICING_DISCLAIMER =
  'Starting prices are entry points for an engagement, not fixed quotations or maximum project values. Every project is scoped individually and quoted against actual requirements.';

export const PRICING_FACTORS: string[] = [
  'Technical complexity and architectural requirements',
  'Project scope and number of business workflows',
  'Number and reliability requirements of third-party integrations',
  'Condition and documentation of existing systems',
  'Security, access control and compliance requirements',
  'Data volumes, performance targets and availability needs',
  'Delivery timeline and coordination across teams',
  'Maintenance, monitoring and post-launch support requirements',
  'Business impact and operational criticality',
];

export const ENGAGEMENT_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    detail:
      'A focused conversation to understand the business problem, current environment, constraints and what a successful outcome looks like.',
  },
  {
    number: '02',
    title: 'Scope & architecture',
    detail:
      'Define deliverables, boundaries, integrations, assumptions and a sensible technical approach before any commitment is made.',
  },
  {
    number: '03',
    title: 'Proposal',
    detail:
      'A written quotation with milestones, timeline, exclusions and change control. The price reflects the agreed scope, not a ceiling on value.',
  },
  {
    number: '04',
    title: 'Engineering',
    detail:
      'Iterative implementation with clear checkpoints, version control, testing and transparent communication on progress and risks.',
  },
  {
    number: '05',
    title: 'Handover',
    detail:
      'Deployment, documentation and a walkthrough so your team can operate and extend the system with confidence.',
  },
];

export const SERVICES: readonly Service[] = [
  {
    slug: 'backend-engineering',
    number: '01',
    name: 'Backend Engineering',
    shortName: 'Backend',
    headline: 'Dependable server-side foundations.',
    summary: 'REST APIs, backend architecture, databases, authentication and performance for products that need to hold up under real use.',
    startingPrice: 'From RM3,000',
    startingAmountMYR: 3000,
    description:
      'The backend is where business rules, data integrity and integrations meet. MASSODASUKI designs and builds server-side systems that are clear to maintain, secure by default and ready to grow with the business — without unnecessary architectural overhead.',
    businessProblems: [
      'Business logic scattered across ad-hoc scripts with no clear ownership',
      'Slow endpoints, unreliable jobs or database bottlenecks affecting daily operations',
      'Weak authentication and inconsistent access control across internal tools',
      'A product idea that needs a solid API foundation before frontend or mobile work can scale',
    ],
    scope: [
      'REST API development',
      'Backend architecture and service boundaries',
      'Database design, migrations and query optimisation',
      'Authentication and authorisation',
      'Performance optimisation and caching strategy',
      'Third-party integration and background processing',
    ],
    deliverables: [
      'Versioned source code with a clean project structure',
      'Documented API contract (OpenAPI or equivalent)',
      'Database schema and migration scripts',
      'Automated tests for critical paths',
      'Deployment configuration and environment documentation',
      'Technical handover notes',
    ],
    technologyCapabilities: ['Node.js', 'NestJS', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'REST APIs'],
    suitableFor: [
      'Startups building a first production backend',
      'Businesses stabilising an existing application',
      'Teams needing a well-defined API layer for web or mobile products',
    ],
    deliveryFocus:
      'Architecture is chosen to match the actual load and team capability — from a focused single-service API to a modular NestJS or Spring Boot backend with PostgreSQL and Redis.',
    seoTitle: 'Backend Engineering Services Malaysia | MASSODASUKI',
    seoDescription:
      'Backend engineering in Malaysia from RM3,000. REST APIs, database design, authentication, performance optimisation and third-party integrations by an independent software consultant.',
  },
  {
    slug: 'ai-automation',
    number: '02',
    name: 'AI Automation',
    shortName: 'AI Automation',
    headline: 'Practical AI, wired into real operations.',
    summary: 'LLM integration, document processing and intelligent workflows that remove repetitive manual work without losing human control.',
    startingPrice: 'From RM2,500',
    startingAmountMYR: 2500,
    description:
      'AI is only valuable when it fits a real workflow. MASSODASUKI identifies the repetitive, rule-heavy steps that slow teams down and builds governed automation around LLM APIs, document processing and existing business tools — with clear fallbacks, logging and human review where decisions matter.',
    businessProblems: [
      'Teams manually copying data between systems or re-keying documents',
      'High-volume inquiries, documents or reports that need triage and structuring',
      'Manual follow-ups and notifications that delay operations',
      'Uncertainty about where AI adds value versus where it introduces risk',
    ],
    scope: [
      'AI-powered workflow automation',
      'LLM API integration and prompt/response orchestration',
      'Document parsing, extraction and classification',
      'Intelligent business workflows and approval paths',
      'Internal AI tools for teams',
      'Process automation across existing software',
    ],
    deliverables: [
      'Workflow map and automation specification',
      'Working integration connected to your tools and data sources',
      'Error handling, retry logic and human-review checkpoints',
      'Usage logging and operational monitoring hooks',
      'Configuration and credential-handling documentation',
      'Handover and runbook for the team',
    ],
    technologyCapabilities: ['Node.js', 'TypeScript', 'REST APIs', 'LLM API integration', 'Document processing', 'Workflow orchestration', 'PostgreSQL'],
    suitableFor: [
      'Operations teams drowning in repetitive manual steps',
      'Businesses wanting a bounded, measurable first AI project',
      'Organisations that need governance and human approval in the loop',
    ],
    deliveryFocus:
      'Every automation starts with a bounded process, defined inputs and outputs, explicit failure handling and a clear point where a person stays accountable.',
    seoTitle: 'AI Automation Services Malaysia | MASSODASUKI',
    seoDescription:
      'AI automation services in Malaysia from RM2,500. LLM API integration, document processing and intelligent business workflow automation built by an independent technology consultant.',
  },
  {
    slug: 'business-systems',
    number: '03',
    name: 'Business Systems Development',
    shortName: 'Business Systems',
    headline: 'Software shaped around how you operate.',
    summary: 'Custom internal applications, operational software and admin dashboards that replace spreadsheets and fragmented tools.',
    startingPrice: 'From RM5,000',
    startingAmountMYR: 5000,
    description:
      'Off-the-shelf tools rarely match the way a business actually runs. MASSODASUKI builds focused internal systems that reflect your real processes, permissions and reporting needs — intentionally scoped so they are adopted, maintained and extended rather than abandoned.',
    businessProblems: [
      'Critical operations depend on spreadsheets, email threads and manual reconciliation',
      'Multiple disconnected tools create duplicate entry and inconsistent data',
      'Management lacks a single reliable view of operational activity',
      'Off-the-shelf software forces awkward workarounds around core processes',
    ],
    scope: [
      'Custom internal applications',
      'Business workflow systems and approval flows',
      'Admin dashboards and reporting views',
      'Operational software for day-to-day teams',
      'User roles and access management',
      'System integration with existing tools',
    ],
    deliverables: [
      'Agreed functional scope and workflow specification',
      'Web application frontend and backend',
      'Structured database and role-based access control',
      'Core automated tests and deployment setup',
      'User and administrator documentation',
      'Handover walkthrough and support arrangements',
    ],
    technologyCapabilities: ['TypeScript', 'Node.js', 'NestJS', 'PostgreSQL', 'Redis', 'REST APIs', 'Modern web UI'],
    suitableFor: [
      'SMEs outgrowing spreadsheets and manual coordination',
      'Operations teams needing a single source of truth',
      'Businesses replacing a patchwork of generic SaaS tools',
    ],
    deliveryFocus:
      'Delivery starts with a precise map of roles, workflows and data ownership so the first release solves a real operational problem instead of replicating existing mess.',
    seoTitle: 'Custom Business Systems Development Malaysia | MASSODASUKI',
    seoDescription:
      'Business systems development in Malaysia from RM5,000. Custom internal applications, admin dashboards and operational software designed around your workflows.',
  },
  {
    slug: 'legacy-modernisation',
    number: '04',
    name: 'Legacy Modernisation',
    shortName: 'Legacy Modernisation',
    headline: 'Modernise without breaking what works.',
    summary: 'Assessment, incremental refactoring, API modernisation and migration planning for established systems that still run the business.',
    startingPrice: 'From RM8,000',
    startingAmountMYR: 8000,
    description:
      'Replacing a working system outright is risky and often unnecessary. MASSODASUKI helps teams understand technical debt, stabilise critical components and modernise incrementally — improving maintainability, security and integration capability while protecting business continuity.',
    businessProblems: [
      'A critical application is hard to change because nobody fully understands it',
      'Outdated frameworks, databases or dependencies create security and hiring risk',
      'The existing system cannot expose reliable APIs for new channels or partners',
      'A "big bang" rewrite feels too risky to approve',
    ],
    scope: [
      'Legacy system assessment and architecture review',
      'Backend refactoring and decomposition',
      'API modernisation and contract redesign',
      'Database optimisation and schema evolution',
      'Migration planning and data migration strategy',
      'Incremental system replacement',
    ],
    deliverables: [
      'Assessment of current architecture, risks and technical debt',
      'Prioritised modernisation roadmap',
      'Refactored components or modernised API layer',
      'Migration plan with rollback considerations',
      'Updated technical documentation',
      'Knowledge transfer to the internal team',
    ],
    technologyCapabilities: ['Java', 'Spring Boot', 'Node.js', 'NestJS', 'PostgreSQL', 'MySQL', 'Redis', 'REST APIs'],
    suitableFor: [
      'Businesses running long-lived internal or customer-facing applications',
      'Teams planning a phased replacement rather than a high-risk rewrite',
      'Organisations needing to integrate an older system with newer platforms',
    ],
    deliveryFocus:
      'Work is sequenced in safe, verifiable increments so each stage can be tested against real behaviour before the next begins.',
    seoTitle: 'Legacy System Modernisation Malaysia | MASSODASUKI',
    seoDescription:
      'Legacy modernisation services in Malaysia from RM8,000. System assessment, backend refactoring, API modernisation, database optimisation and incremental migration planning.',
  },
  {
    slug: 'api-development-integration',
    number: '05',
    name: 'API Development & Integration',
    shortName: 'API & Integration',
    headline: 'Connect systems without creating fragility.',
    summary: 'REST API design, third-party integrations, payment connectors and reliable data synchronisation between the tools your business depends on.',
    startingPrice: 'From RM2,500',
    startingAmountMYR: 2500,
    description:
      'Integrations fail quietly when timeouts, retries, authentication and data mismatches are left to chance. MASSODASUKI designs and implements resilient API connections with explicit contracts, observability and safe handling of third-party rate limits and failures.',
    businessProblems: [
      'Payment, ERP, CRM or logistics providers are not talking to internal systems',
      'Data must be synchronised across platforms but is still moved manually',
      'Existing integrations break silently with no useful logs or alerts',
      'Partners or customers need a stable API to build against',
    ],
    scope: [
      'REST API design and development',
      'Third-party service integration',
      'Payment integration',
      'Data synchronisation and mapping',
      'System interoperability and middleware',
      'API documentation and operational observability',
    ],
    deliverables: [
      'Integration architecture and data-flow specification',
      'Implemented endpoints or connectors',
      'Timeout, retry, idempotency and error-handling strategy',
      'Logging and monitoring hooks without leaking sensitive payloads',
      'API documentation and credential management guidance',
      'Handover and operational runbook',
    ],
    technologyCapabilities: ['REST APIs', 'Node.js', 'NestJS', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'Webhooks'],
    suitableFor: [
      'Businesses connecting payment gateways, CRMs, ERPs or internal databases',
      'Product teams exposing a public or partner API',
      'Operations teams replacing manual data transfer with reliable sync',
    ],
    deliveryFocus:
      'Each connection is designed for the unhappy path first: explicit timeouts, bounded retries, idempotency where needed and clear escalation when a dependency is unavailable.',
    seoTitle: 'API Development & Integration Services Malaysia | MASSODASUKI',
    seoDescription:
      'API development and integration in Malaysia from RM2,500. REST APIs, third-party connectors, payment integration and data synchronisation engineered for reliability.',
  },
  {
    slug: 'custom-software-engineering',
    number: '06',
    name: 'Custom Software Engineering',
    shortName: 'Custom Software',
    headline: 'Purpose-built software from first principles.',
    summary: 'Bespoke web applications, full-stack platforms and MVP engineering when your business needs something off-the-shelf cannot provide.',
    startingPrice: 'From RM5,000',
    startingAmountMYR: 5000,
    description:
      'When a product or internal platform is central to how you compete, generic templates become a constraint. MASSODASUKI engineers custom web applications end to end — from clarifying the first scoped release to building a maintainable full-stack foundation that can grow with the business.',
    businessProblems: [
      'No existing product fits a distinctive business model or workflow',
      'An MVP needs to be built properly enough to validate with real users',
      'A growing platform has outgrown its original prototype',
      'Off-the-shelf tools cannot support required data, permissions or integrations',
    ],
    scope: [
      'Bespoke web applications',
      'Full-stack development',
      'MVP engineering and phased product delivery',
      'Business-specific digital platforms',
      'Data modelling and API architecture',
      'Deployment, testing and technical documentation',
    ],
    deliverables: [
      'Scoped product specification and release plan',
      'Working full-stack application',
      'Database schema, API layer and authentication',
      'Automated tests for critical flows',
      'Deployment setup and environment configuration',
      'Source code, documentation and handover',
    ],
    technologyCapabilities: ['TypeScript', 'Node.js', 'NestJS', 'PostgreSQL', 'Redis', 'REST APIs', 'Modern frontend architecture'],
    suitableFor: [
      'Founders validating a serious product idea',
      'Businesses commissioning a platform tailored to their operations',
      'Teams needing a credible technical foundation before scaling',
    ],
    deliveryFocus:
      'Scope is shaped around a valuable first release with a clean architecture underneath, so later phases extend the system rather than rewriting it.',
    seoTitle: 'Custom Software Development Malaysia | MASSODASUKI',
    seoDescription:
      'Custom software engineering in Malaysia from RM5,000. Bespoke web applications, full-stack development and MVP engineering by an independent technology consultant.',
  },
] as const;

export const ENTERPRISE: EnterpriseEngagement = {
  name: 'Enterprise Solutions',
  priceLabel: 'Custom Quote',
  description:
    'Enterprise engagements are assessed based on requirements. Contact MASSODASUKI to discuss complex architecture, multi-system integration, security expectations and long-term technical partnerships.',
  suitableFor: [
    'Multi-system programmes and organisation-wide platforms',
    'Engagements involving strict security, governance or compliance requirements',
    'Long-term engineering partnerships and phased modernisation programmes',
  ],
  scope: [
    'Technical discovery and architecture definition',
    'Complex backend and platform engineering',
    'Multi-system integration and data architecture',
    'Security, access control and observability design',
    'Phased delivery planning and technical advisory',
  ],
};

export const getServiceBySlug = (slug: string): Service | undefined =>
  SERVICES.find((service) => service.slug === slug);

/** Composite label used consistently across cards, pricing and service pages. */
export const startingPriceLabel = (service: Service): string => `Starting from ${service.startingPrice.replace(/^From\s+/i, '')}`;
