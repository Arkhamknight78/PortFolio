// All editable site content lives here.

export interface Profile {
  name: string
  role: string
  location: string
  email: string
  /** Shown in the contact section; spaces are stripped for the tel: link. */
  phone: string
  github: string
  links: Record<'github' | 'linkedin' | 'leetcode' | 'resume', string>
  tagline: string
}

export interface Highlight {
  value: string
  label: string
}

export interface Job {
  company: string
  product?: string
  role: string
  period: string
  location: string
  points: string[]
  stack: string[]
}

export interface Project {
  /** GitHub repo name under the profile's account. */
  repo: string
  title: string
  summary: string
  /** Request path rendered as a flow diagram. */
  flow: string[]
  /** Optional [success, failure] fork at the end of the flow. */
  outcome?: [string, string]
  stack: string[]
  tag: string
}

export interface SkillGroup {
  group: string
  items: string[]
}

export interface ArchNode {
  label: string
  sub?: string
}

export interface ArchLink {
  /** Short label drawn on the connector to the next column. */
  label?: string
  /** 'loop' = repeated request/response, 'duplex' = two-way, default one-way. */
  kind?: 'oneway' | 'loop' | 'duplex'
}

export interface ArchColumn {
  title: string
  accent?: boolean
  /** Marks where the request enters the system. */
  entry?: string
  nodes: ArchNode[]
  /** Connector from this column to the next one. */
  link?: ArchLink
}

export interface SystemDesignView {
  id: string
  title: string
  caption: string
  columns: ArchColumn[]
  /** Optional numbered walkthrough shown under the diagram. */
  steps?: string[]
}

export const profile: Profile = {
  name: 'Vinayak Saxena',
  role: 'Backend Software Engineer',
  location: 'Noida, India',
  email: 'vinsxn02@gmail.com',
  phone: '+91 98688 53378',
  github: 'Arkhamknight78',
  links: {
    github: 'https://github.com/Arkhamknight78',
    linkedin: 'https://www.linkedin.com/in/vinayak-saxena-a88ba9229/',
    leetcode: 'https://leetcode.com/u/VinayakS78/',
    resume: 'https://drive.google.com/file/d/12rAcT4ujt9ZwXftxkyyfDPYesGQIglte/view?usp=sharing',
  },
  tagline:
    'I build APIs, microservices and data pipelines that stay fast and boring under load — currently shipping AI voice infrastructure at SaaSLabs (JustCall).',
}

export const highlights: Highlight[] = [
  { value: '10k+', label: 'contacts per export request' },
  { value: '16+', label: 'MCP tools shipped to production' },
  { value: '80%+', label: 'unit test coverage under CI gates' },
  { value: '3', label: 'companies, 1.5+ yrs building backends' },
]

export const experience: Job[] = [
  {
    company: 'SaaSLabs Software',
    product: 'JustCall',
    role: 'Software Development Engineer (SDE-1)',
    period: 'May 2025 — Present',
    location: 'Noida',
    points: [
      'Designed the Outbound AIVA orchestration API: AI-powered outbound calling with consent validation, dynamic variables, rate limiting and inter-service calls across AI and Voice platforms.',
      'Contributed to the production launch of JustCall’s MCP Server — validated and deployed 16+ tools, added endpoints, end-to-end tests and input sanitisation.',
      'Migrated critical parts of JustCall from PHP to NestJS: REST APIs for Contacts (blacklist & sharing) on MongoDB.',
      'Built bulk export pipelines handling 10,000+ contacts per request: the report service pages through the contacts service (MySQL), streams each page to Google Cloud Storage and emails the final CSV, at 80%+ coverage under CI quality gates.',
      'Implemented activity-driven contact discovery in JustCall Call Logs: a MySQL table pre-aggregated on every call event yields the distinct phone numbers with activity in the selected date range, which are cross-referenced with contact records using the search criteria, reducing dependence on paginated contact retrieval for high-cardinality searches.',
      'Integrated Zapier triggers and AI Voice Agent listing APIs with consistent API contracts.',
    ],
    stack: ['TypeScript', 'NestJS', 'MongoDB', 'MySQL', 'Google Cloud Storage', 'Docker', 'SonarQube', 'Zapier'],
  },
  {
    company: 'BluSmart Mobility',
    role: 'Software Engineer Intern',
    period: 'Feb 2025 — Apr 2025',
    location: 'Gurugram',
    points: [
      'Fixed critical backend bugs and re-engineered Slack alerting logic in Spring Boot for more reliable monitoring.',
      'Applied geohashing for efficient cab dispatch and location tracking.',
      'Documented and tested 15+ REST APIs, shortening debugging and QA cycles.',
    ],
    stack: ['Java', 'Spring Boot', 'Postman'],
  },
  {
    company: 'Idemia',
    role: 'Software Engineer Intern',
    period: 'Jun 2024 — Jul 2024',
    location: 'Noida',
    points: [
      'Implemented JWT-based authentication to secure endpoints and manage user access.',
      'Practised API testing and secure coding within a professional SDLC.',
    ],
    stack: ['JavaScript', 'JWT', 'Bcrypt'],
  },
]

// Featured backend projects. `repo` is the GitHub repo name — stars, language
// and last-push date are fetched live. `flow` renders the request-path diagram.
export const projects: Project[] = [
  {
    repo: 'SpringBoot-Rate-limiter',
    title: 'Distributed Rate Limiter',
    summary:
      'Gateway-level API rate limiter using the Token Bucket algorithm. Bucket state lives in Redis, so limits hold across every gateway instance.',
    flow: ['Client', 'Spring Cloud Gateway', 'Token Bucket', 'Redis'],
    outcome: ['200 OK', '429 Too Many'],
    stack: ['Java', 'Spring Cloud Gateway', 'Redis'],
    tag: 'Distributed systems',
  },
  {
    repo: 'Leetcode-Github-CLI',
    title: 'leetcode-sync',
    summary:
      'One NestJS codebase with two entry points: a REST API that serves the LeetCode stats on this page from MongoDB, and a CLI that triggers syncs and exports JSON. Reads never hit LeetCode.',
    flow: ['CLI / Portfolio', 'StatsController', 'StatsService', 'MongoDB'],
    stack: ['TypeScript', 'NestJS', 'MongoDB', 'Swagger', 'Docker'],
    tag: 'API + CLI',
  },
  {
    repo: 'TubeForge',
    title: 'TubeForge',
    summary:
      'Video-platform backend with users, uploads, comments, likes, playlists, subscriptions and a creator dashboard — separate modules per domain.',
    flow: ['Client', 'Express + JWT', 'Multer', 'Cloudinary', 'MongoDB'],
    stack: ['Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    tag: 'REST API',
  },
  {
    repo: 'Journaling_App',
    title: 'Journal API',
    summary:
      'Secure journaling service: Spring Security auth, role-based access, transactional writes and full CRUD over MongoDB, with Postman collections.',
    flow: ['Client', 'Spring Security', 'Controllers', 'Services', 'MongoDB'],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'MongoDB'],
    tag: 'REST API',
  },
  {
    repo: 'Farmart_sol',
    title: '1 TB Log Extractor',
    summary:
      'Extracts every log line for a given date from a ~1 TB file in constant memory by streaming line-by-line; write-up compares full-load and indexed binary-search approaches.',
    flow: ['1 TB log file', 'Stream reader', 'Date filter', 'output_<date>.txt'],
    stack: ['C++', 'File I/O'],
    tag: 'Systems',
  },
  {
    repo: 'Reels-pro-nextjs',
    title: 'Reels Pro',
    summary:
      'Short-video app with NextAuth credentials auth, route-protecting middleware, signed ImageKit uploads and MongoDB models for users and videos.',
    flow: ['Next.js', 'NextAuth', 'API Routes', 'ImageKit', 'MongoDB'],
    stack: ['TypeScript', 'Next.js', 'MongoDB', 'ImageKit'],
    tag: 'Full stack',
  },
]

export const skills: SkillGroup[] = [
  { group: 'Languages', items: ['Java', 'TypeScript', 'JavaScript', 'C++', 'SQL'] },
  { group: 'Backend', items: ['Spring Boot', 'NestJS', 'Node.js', 'Express', 'REST', 'GraphQL', 'JWT / OAuth'] },
  { group: 'Data', items: ['MongoDB', 'MySQL', 'Redis', 'ClickHouse'] },
  { group: 'Infra & tooling', items: ['Docker', 'Git', 'GitHub Actions', 'SonarQube', 'Postman', 'Netlify'] },
  { group: 'AI tools', items: ['Claude', 'ChatGPT'] },
  { group: 'Foundations', items: ['System design', 'DSA', 'OOP', 'DBMS', 'Operating systems', 'Networks'] },
]

export const publication: { title: string; venue: string } = {
  title: 'Hybrid Integration of PV, Fuel Cell and Battery for DC Microgrid',
  venue: 'IEEE conference',
}

// High-level system design views for the SaaSLabs role (kept to what is public
// on the resume — no internal service names or infra details).
export const saaslabsDesigns: SystemDesignView[] = [
  {
    id: 'aiva',
    title: 'Outbound AIVA orchestration',
    caption:
      'One API fronts AI-powered outbound calling. Every request is consent-checked, has its dynamic variables resolved and is rate limited before being fanned out to the AI and Voice platforms.',
    columns: [
      { title: 'Callers', nodes: [{ label: 'Public API' }, { label: 'Zapier trigger' }, { label: 'Campaigns' }] },
      {
        title: 'Orchestration API',
        accent: true,
        nodes: [
          { label: 'Consent validation', sub: 'reject if no opt-in' },
          { label: 'Variable resolver', sub: 'dynamic call context' },
          { label: 'Rate limiter', sub: 'throttle outbound' },
        ],
      },
      { title: 'Platforms', nodes: [{ label: 'AI Voice Agent', sub: 'conversation' }, { label: 'Voice platform', sub: 'telephony' }] },
      { title: 'Result', nodes: [{ label: 'Outbound AI call' }] },
    ],
  },
  {
    id: 'mcp',
    title: 'JustCall MCP Server',
    caption:
      'A Model Context Protocol server that lets AI clients act on JustCall. 16+ tools were validated, sanitised and tested end to end before launch.',
    columns: [
      { title: 'Clients', nodes: [{ label: 'LLM apps' }, { label: 'AI agents' }] },
      {
        title: 'MCP Server',
        accent: true,
        nodes: [
          { label: 'Tool registry', sub: '16+ tools' },
          { label: 'Input sanitisation', sub: 'schema validation' },
          { label: 'End-to-end tests', sub: 'per tool' },
        ],
      },
      { title: 'Platform', nodes: [{ label: 'JustCall REST APIs', sub: 'existing + new endpoints' }] },
    ],
  },
  {
    id: 'export',
    title: 'Bulk contact export',
    caption:
      'Exports of 10,000+ contacts never load in one go: the report service pages through the contacts service and streams each page into a file on Google Cloud Storage, so memory stays flat however large the export is.',
    columns: [
      {
        title: 'Contacts service',
        nodes: [
          { label: 'Contacts API', sub: 'page by offset' },
          { label: 'MySQL', sub: 'contacts store' },
        ],
        link: { label: 'offset ⇄ page + hasNext', kind: 'loop' },
      },
      {
        title: 'Report service',
        accent: true,
        entry: 'Export request',
        nodes: [
          { label: 'Pagination loop', sub: 'offset += limit' },
          { label: 'Page appender', sub: 'one page at a time' },
        ],
        link: { label: 'append each page' },
      },
      {
        title: 'Google Cloud Storage',
        nodes: [{ label: 'Export object', sub: 'packed to CSV at end' }],
        link: { label: 'hasNext = false' },
      },
      { title: 'Email service', nodes: [{ label: 'Export email', sub: 'CSV delivered' }] },
    ],
    steps: [
      'An export request hits the report service.',
      'The report service calls the contacts service with an offset; it returns one page of contacts from MySQL plus a hasNext flag.',
      'Each page is appended to the export object on Google Cloud Storage, then the offset moves forward and the loop repeats.',
      'When hasNext is false, the object is packed into a CSV and the email service is triggered to deliver it.',
    ],
  },
  {
    id: 'search',
    title: 'Call logs contact search',
    caption:
      'Activity-driven contact discovery: instead of paging through every contact that matches a search and then looking for their calls, the search starts from the much smaller set of numbers that actually had calls in the date range, read from a MySQL table pre-aggregated on every call event. High-cardinality searches no longer depend on paginated contact retrieval.',
    columns: [
      {
        title: 'Call events',
        nodes: [{ label: 'Every call', sub: 'customer · number · time' }],
        link: { label: 'pre-aggregate' },
      },
      {
        title: 'MySQL',
        nodes: [{ label: 'Call activity table', sub: 'numbers with calls, by date' }],
        link: { label: 'distinct numbers in date range', kind: 'duplex' },
      },
      {
        title: 'Call logs search',
        accent: true,
        entry: 'Search request',
        nodes: [
          { label: 'Active numbers', sub: 'selected date range' },
          { label: 'Contact matcher', sub: 'applies search criteria' },
        ],
        link: { label: 'cross-reference by number', kind: 'duplex' },
      },
      { title: 'Contact records', nodes: [{ label: 'Matching contacts', sub: 'with call activity' }] },
    ],
    steps: [
      'Every call event updates a separate MySQL table that pre-aggregates which phone numbers had call activity, per customer and date.',
      'A search arrives with a date range and contact search criteria.',
      'The search reads the distinct phone numbers with call activity in that range from the pre-aggregated table.',
      'Those numbers are cross-referenced with contact records using the search criteria, so only contacts that actually had calls are considered.',
    ],
  },
]
