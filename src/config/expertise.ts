/** Verified technical capability areas and positioning copy. */

export const TICKER_ITEMS: readonly string[] = [
  'Backend Engineering',
  'AI Automation',
  'Business Systems',
  'Legacy Modernisation',
  'API Development',
  'System Integration',
  'Node.js',
  'NestJS',
  'Java',
  'Spring Boot',
  'TypeScript',
  'PostgreSQL',
  'Redis',
  'REST APIs',
  'Custom Software',
];

export const EXPERTISE_GROUPS: ReadonlyArray<{ title: string; items: readonly string[]; note: string }> = [
  {
    title: 'Backend & APIs',
    items: ['Node.js', 'NestJS', 'Java', 'Spring Boot', 'TypeScript', 'REST APIs', 'Authentication & Authorisation'],
    note: 'Server-side architecture designed for clarity, data integrity and maintainable growth.',
  },
  {
    title: 'Data & Infrastructure',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'RabbitMQ', 'AWS', 'Alibaba Cloud'],
    note: 'Storage, caching and messaging selected to fit real workload and operational needs.',
  },
  {
    title: 'Intelligence & Automation',
    items: ['LLM API Integration', 'Document Processing', 'Workflow Automation', 'System Integration', 'Observability'],
    note: 'Practical automation with explicit boundaries, error handling and human oversight.',
  },
];

export const ENGINEERING_PRINCIPLES: ReadonlyArray<{ number: string; title: string; body: string }> = [
  {
    number: '01',
    title: 'Start with the business problem',
    body: 'The right architecture follows a clear understanding of the operational outcome, constraints and cost of getting it wrong.',
  },
  {
    number: '02',
    title: 'Choose appropriate complexity',
    body: 'Simple, well-structured systems beat fashionable architectures that a team cannot operate or extend.',
  },
  {
    number: '03',
    title: 'Design integrations for failure',
    body: 'Timeouts, retries, idempotency and observability are part of the design — not afterthoughts once something breaks.',
  },
  {
    number: '04',
    title: 'Leave ownership with your team',
    body: 'Documented decisions, readable code and a clear handover mean you are never locked into opaque work.',
  },
];

export interface AiDeliveryPrinciple {
  number: string;
  title: string;
  body: string;
}

/**
 * AI-enabled delivery positioning.
 * AI is a productivity layer inside a human-led engineering process — not an
 * AI-only or no-code service, and never a basis for unverified multipliers.
 */
export const AI_DELIVERY = {
  eyebrow: 'Delivery model',
  title: 'AI-Powered Engineering.',
  titleAccent: 'Human-Led Delivery.',
  lead:
    'MASSODASUKI strategically integrates AI tools into software engineering and service delivery workflows to remove friction, improve productivity and support faster implementation — while architecture, judgement and accountability stay human.',
  boundary:
    'This is not an AI-only or no-code practice. AI assists the engineering process; it does not replace software engineering, technical judgement or responsibility for what ships.',
  principles: [
    {
      number: '01',
      title: 'AI-assisted software development',
      body: 'AI tools support implementation, refactoring and exploration, while structure, business rules and final code are shaped and reviewed by an engineer.',
    },
    {
      number: '02',
      title: 'AI-enhanced research and technical problem-solving',
      body: 'Faster exploration of documentation, APIs, design options and failure modes supports better-reasoned decisions with less manual information gathering.',
    },
    {
      number: '03',
      title: 'Faster prototyping and implementation',
      body: 'Bounded prototypes and working interfaces can be explored earlier, helping validate scope, feasibility and user value before full implementation.',
    },
    {
      number: '04',
      title: 'Automated repetitive engineering workflows',
      body: 'Routine scaffolding, mechanical changes, repetitive checks and migration preparation are automated where safe, keeping attention on logic and reliability.',
    },
    {
      number: '05',
      title: 'AI-assisted testing and documentation',
      body: 'Test cases, edge-case checklists and technical documentation can be drafted with AI assistance, then verified against real behaviour and requirements.',
    },
    {
      number: '06',
      title: 'Human-led architecture, technical decisions and quality assurance',
      body: 'System boundaries, technology choices, security posture, integration design and final review remain human decisions made in the context of your business.',
    },
    {
      number: '07',
      title: 'Human accountability for final deliverables',
      body: 'You deal directly with the engineer responsible for the outcome. Every integration, recommendation and release is reviewed and owned before handover.',
    },
  ] as readonly AiDeliveryPrinciple[],
  valueStatement:
    'Clients pay for engineering expertise, problem-solving capability and business outcomes — not the number of hours spent manually writing code.',
  guardrail:
    'No specific productivity multipliers, guaranteed delivery times or unverified cost savings are claimed. Timelines and pricing are agreed after scoping.',
};

export const WHY_MASSODASUKI: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: 'Direct engineering accountability',
    body: 'You speak with the engineer designing and building the system. No layers of account management or handoffs between teams.',
  },
  {
    title: 'Commercial clarity before commitment',
    body: 'Scope, assumptions, exclusions and starting-from pricing are discussed openly before work begins. Projects are quoted individually.',
  },
  {
    title: 'Built to be maintained',
    body: 'Emphasis on readable code, sensible architecture and documentation so the system remains an asset after launch.',
  },
  {
    title: 'Practical, not trend-driven',
    body: 'AI and automation are applied where they improve an actual workflow — not added to a proposal for novelty.',
  },
];
