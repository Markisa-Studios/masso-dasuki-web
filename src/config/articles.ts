export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface Article {
  slug: string;
  category: string;
  title: string;
  description: string;
  datePublished: string;
  readingTime: string;
  lead: string;
  sections: ArticleSection[];
  closingNote: string;
}

export const ARTICLES: readonly Article[] = [
  {
    slug: 'designing-reliable-api-integrations',
    category: 'Backend Engineering',
    title: 'Designing reliable API integrations',
    description: 'A practical checklist for timeouts, retries, idempotency and observability.',
    datePublished: '2026-01-12',
    readingTime: '4 min read',
    lead: 'A dependable integration is designed for failure, not just the happy path.',
    sections: [
      {
        heading: '1. Set explicit timeouts',
        paragraphs: [
          'Every outbound request should have a deliberate connection and response timeout. An unbounded wait can tie up application resources and turn a slow dependency into a wider outage.',
        ],
      },
      {
        heading: '2. Retry selectively',
        paragraphs: [
          'Retries are useful for transient failures, but they can amplify load. Use bounded attempts, backoff and jitter. Avoid retrying non-idempotent operations unless the request is protected by an idempotency strategy.',
        ],
      },
      {
        heading: '3. Make operations safe to repeat',
        paragraphs: [
          'For operations that may be retried, define how duplicate requests are detected and handled. An idempotency key or equivalent business-level safeguard can prevent accidental duplicate effects.',
        ],
      },
      {
        heading: '4. Observe the integration',
        paragraphs: [
          'Capture useful outcomes such as latency, error rate, timeout count and dependency availability. Logs should help trace a request without exposing credentials or sensitive payloads.',
        ],
      },
      {
        heading: '5. Document operational behaviour',
        paragraphs: [
          'Record expected response codes, rate limits, authentication requirements, retry policy and escalation paths. This helps future maintainers operate the integration safely.',
        ],
      },
    ],
    closingNote: 'This article is general engineering guidance, not a description of a specific client or employer system.',
  },
  {
    slug: 'where-to-start-with-workflow-automation',
    category: 'AI & Automation',
    title: 'Where to start with workflow automation',
    description: 'Start with process friction and measurable outcomes — not the AI tool.',
    datePublished: '2026-02-02',
    readingTime: '4 min read',
    lead: 'The best first automation is usually a repetitive process with clear inputs, predictable decisions and a visible cost of delay.',
    sections: [
      {
        heading: 'Map the current process',
        paragraphs: [
          'Write down the trigger, inputs, steps, decisions, exceptions and final output. Include the people and systems involved.',
        ],
      },
      {
        heading: 'Find the friction',
        paragraphs: [
          'Look for repeated data entry, manual copying, delayed notifications, document classification or routine follow-ups. Estimate frequency and time spent before choosing a solution.',
        ],
      },
      {
        heading: 'Choose the smallest useful workflow',
        paragraphs: [
          'Automate one bounded process first. Keep human approval for consequential decisions and design a clear fallback for uncertain results.',
        ],
      },
      {
        heading: 'Measure the outcome',
        paragraphs: [
          'Track completion time, error rate, manual touches and exception rate. A workflow is useful when it improves an operational outcome — not merely because it uses AI.',
        ],
      },
      {
        heading: 'Plan for maintenance',
        paragraphs: [
          'Define ownership, monitoring, access control, data retention and what happens when an upstream system changes.',
        ],
      },
    ],
    closingNote: 'This article is general guidance. Suitability depends on the process, data and risk involved.',
  },
];
