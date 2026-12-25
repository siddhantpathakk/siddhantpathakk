export interface WorkProjectItem {
  /** Employer's folder name. A new employer gets its own folder. */
  company: string;
  slug: string;
  title: string;
  pitch: string;
  highlights: string[];
  href?: string;
  /** Headline figure for the home page's selected work; taken from the highlights. */
  figure?: { value: string; label: string };
  /** Diff lines restating the highlights. `before` only where the highlights give a real earlier value. */
  changes?: { before?: string; after: string }[];
}

// Figures as of December 2026, rounded for public use.
export const workProjects: WorkProjectItem[] = [
  {
    company: 'singapore-airlines',
    slug: 'ai-agent-platform',
    title: 'AI Agent Platform',
    pitch: 'Type the chore. Get a tested workflow back.',
    highlights: [
      'Picks the tools, designs the steps and test-runs the draft on the user’s own file. No code needed. A tested workflow is ready in a median 6 minutes.',
      'Over 1,900 staff have used it, and more than 1,800 workflows are live. They chain tools such as PDF reading, spreadsheet analysis, web search, email, SharePoint and Teams.',
      'Over 6,600 production runs at a 95% success rate.',
    ],
    changes: [
      { after: 'tested workflow in 6 minutes (median)' },
      { after: '1,800+ live workflows' },
    ],
    figure: { value: '1,800+', label: 'live workflows' },
  },
  {
    company: 'singapore-airlines',
    slug: 'ai-commercial-copilot',
    title: 'AI Commercial Copilot',
    pitch: 'Your market scan is waiting when you log in.',
    highlights: [
      'Answers revenue, pricing and network planning questions by querying dashboards and the data warehouse, then runs the analysis. The median answer arrives in under a minute.',
      'Runs a market scan at each analyst’s login, and gives each commercial team its own skills, knowledge and memory.',
      '92 users in 34 departments have asked over 8,000 questions.',
    ],
  },
  {
    company: 'singapore-airlines',
    slug: 'agentic-data-analyst',
    title: 'Agentic Data Analyst',
    pitch: 'Drop in a spreadsheet. Skip the formulas.',
    highlights: [
      'Writes and runs Python in an in-house sandbox, so company files never leave the company cloud. Every script is safety-checked and runs with no network access.',
      'Each department keeps its own skills, knowledge and memory. The agent loads only what a question needs, and a reviewed change goes live in 30 seconds.',
      'Over 1,200 staff in more than 100 departments and stations have asked 32,000+ questions.',
    ],
  },
  {
    company: 'singapore-airlines',
    slug: 'travel-agent-assistant',
    title: 'AI Answer Assistant for Travel Agents',
    pitch: 'Ask the manuals. Get the answer and the page.',
    highlights: [
      'Answers travel agents’ questions from 538 pages of manuals with page citations, in a median 19 seconds.',
      'A second AI checks each draft answer before it is shown.',
      'Over 15,000 questions since March 2026, used every day since launch, and 99.4% answered.',
    ],
    changes: [
      { after: 'cited answer in 19 seconds (median)' },
      { after: '99.4% of questions answered' },
    ],
    figure: { value: '19 s', label: 'median cited answer' },
  },
  {
    company: 'singapore-airlines',
    slug: 'llm-gateway',
    title: 'Company-wide LLM Gateway',
    pitch: 'Every AI model behind one front door.',
    highlights: [
      'One front door to AI models for every application: 470K+ requests a day, 137M+ to date, for 150 applications and over 100 teams a month.',
      'Each application has its own key, every call is costed to its team, repeated calls are answered from a cache, and personal data is masked before any outside model sees it.',
      'A new team goes live in a median 6 days. 99.98% server-side availability.',
    ],
    changes: [
      { after: '150 applications, 100+ teams a month' },
      { after: '99.98% server-side availability' },
    ],
    figure: { value: '100+', label: 'teams a month' },
  },
  {
    company: 'singapore-airlines',
    slug: 'ai-flight-search',
    title: 'AI Flight Search',
    pitch: 'Describe the trip. See the fares.',
    highlights: [
      'Customers describe a trip in one sentence and see cash and miles fares together.',
      'Searches grew 280% to 3.25 million in FY25/26.',
      'Rebuilt to run only when used: response time fell from 6 to 4 seconds, and running cost fell about 90%.',
    ],
    changes: [
      { before: 'response time 6 seconds', after: 'response time 4 seconds' },
      { after: 'running cost down about 90%' },
    ],
    figure: { value: '~90%', label: 'lower running cost' },
  },
  {
    company: 'singapore-airlines',
    slug: 'enterprise-rag',
    title: 'Enterprise Agentic RAG',
    pitch: 'Your team’s documents, now answering questions.',
    highlights: [
      'Built and owned as sole engineer. Handles 50+ document formats with parallel, LLM-free ingestion, atomic index publication and automatic rollback.',
      'Indexes over 1.6 million pages and handles 20,000+ query requests a month.',
    ],
  },
  {
    company: 'singapore-airlines',
    slug: 'llm-hosting',
    title: 'In-house LLM Hosting',
    pitch: 'AI for sensitive data that never leaves home.',
    highlights: [
      'Hosted open-source LLMs on on-premise Mac Studio clusters, so teams with sensitive data can use AI without the data leaving the company.',
    ],
  },
  {
    company: 'singapore-airlines',
    slug: 'fraud-scoring',
    title: 'Sign-up Fraud Scoring',
    pitch: 'The sign-ups worth a second look, first.',
    highlights: [
      'A graph neural network blended with boosted trees links related sign-ups and ranks them for the fraud team, which uses it in its daily review.',
    ],
  },
];
