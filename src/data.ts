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
  /** Small before → after line under the value, e.g. "25s → 1.3s". */
  detail?: string
}

export interface Job {
  company: string
  product?: string
  role: string
  period: string
  location: string
  points: string[]
  stack: string[]
  /** Award shown as a badge next to the role. */
  award?: string
}

export interface RecognitionItem {
  kind: 'Award' | 'Publication'
  title: string
  issuer: string
  /** One line on what it is for. */
  note: string
  /** Optional impact numbers shown as chips under the note. */
  stats?: { value: string; label: string }[]
  href?: string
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
  /** Spans the full grid width and gets a "Latest" badge. */
  featured?: boolean
}

export interface SkillGroup {
  group: string
  items: string[]
  /** Colour for the group's title dot and chips (see .tone-* in styles.css). */
  tone: 'green' | 'cyan' | 'sky' | 'violet' | 'amber' | 'rose'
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
  /** Optional link to public source code, shown after the caption. */
  source?: { label: string; href: string }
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
    `Backend engineer. I turn 'why is this slow?' into 'oh, it's fast now'. Last seen at SaaSLabs (JustCall), shipping AI voice infrastructure and cutting p99 from 25s to 1.3s.`,
}

export const highlights: Highlight[] = [
  { value: '19× faster', detail: '25s → 1.3s', label: 'p99 contact search latency on sharded data' },
  { value: '1M+', label: 'rows per customer migrated without table locks' },
  // { value: '−10%', label: 'monthly support tickets via self-serve export' },
  { value: '16+', label: 'MCP tools taken to production' },
  { value: '3+', label: 'companies, 1.5+ yrs building backends' },
]

export const experience: Job[] = [
  {
    company: 'SaaSLabs Software',
    product: 'JustCall',
    role: 'Software Development Engineer (SDE-1)',
    period: 'Jun 2025 — Jun 2026',
    location: 'Noida',
    points: [
      'Improved contact search on large sharded datasets by redesigning retrieval workflows and adding composite indexes, cutting p99 latency from 25s to 1.3s and p99.9 from 5 min to 8s, and eliminating production queries running 2000+ seconds.',
      'Built a Golang bulk migration service using goroutines to run phased schema migrations across sharded tables of 1M+ rows per customer, rolling out composite indexes without production table locks.',
      'Designed a scalable self-serve contact export pipeline with asynchronous, cursor-based retrieval across microservices in 10k-record batches, cutting 10% of monthly support tickets.',
      'Built a pre-aggregated call activity store (composite indexes, event-driven Pub/Sub pipeline, Golang backfill jobs) to surface relevant JustCall Call Log contacts by date range, reducing missed results where one name maps to thousands of numbers.',
      'Migrated legacy PHP modules to NestJS microservices, building scalable REST APIs for Contact Management, Blacklisting and Contact Sharing on MongoDB, with Redis caching for contact detail fetches and cache invalidation on updates.',
      'Developed backend APIs for Outbound AI voice calling: campaign orchestration, AI Voice Agent lifecycle integration, and Zapier workflow automation with external CRMs.',
      'Contributed to the launch of JustCall’s open-source MCP Server: tested every tool before release, sanity-checked requests and responses against the JustCall API and made the required corrections, then added the list_blacklist_contacts tool.',
      'Maintained 80%+ unit test coverage with GitHub Actions CI/CD, and took part in code reviews of teammates’ pull requests.',
    ],
    award: 'Best New Joinee Award',
    stack: ['TypeScript', 'NestJS', 'Golang', 'MongoDB', 'MySQL', 'Redis', 'Google Cloud Pub/Sub', 'Google Cloud Storage', 'Docker', 'GitHub Actions', 'Zapier'],
  },
  {
    company: 'BluSmart Mobility',
    role: 'Software Engineer Intern',
    period: 'Feb 2025 — Jun 2025',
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
    featured: true,
    title: 'Distributed Rate Limiter',
    summary:
      'Token Bucket rate limiter at the Spring Cloud Gateway layer with configurable burst and sustained rates, using Redis-backed shared state for consistent limits across horizontally scaled instances.',
    flow: ['Client', 'Spring Cloud Gateway', 'Token Bucket', 'Redis'],
    outcome: ['200 OK', '429 Too Many'],
    stack: ['Java', 'Spring Boot', 'Spring Cloud Gateway', 'Redis', 'Gradle'],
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
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Golang', 'Java', 'C++', 'SQL'], tone: 'sky' },
  { group: 'Backend', items: ['Spring Boot', 'NestJS', 'Node.js', 'Express', 'REST', 'GraphQL', 'JWT / OAuth'], tone: 'green' },
  { group: 'Data', items: ['MongoDB', 'MySQL', 'Redis', 'ClickHouse'], tone: 'cyan' },
  { group: 'Infra & tooling', items: ['GCP', 'Google Cloud Pub/Sub', 'Docker', 'Git', 'GitHub Actions', 'Postman', 'Netlify'], tone: 'amber' },
  { group: 'AI tools', items: ['Claude', 'ChatGPT', 'Cursor'], tone: 'violet' },
  { group: 'Foundations', items: ['System design', 'DSA', 'OOP', 'DBMS', 'Operating systems', 'Networks'], tone: 'rose' },
]

export const recognition: RecognitionItem[] = [
  {
    kind: 'Award',
    title: 'Best New Joinee Award',
    issuer: 'SaaSLabs · JustCall',
    note: 'Recognised in my first year on the backend team. Some of what shipped in that year:',
    stats: [
      { value: '25s → 1.3s', label: 'p99 contact search' },
      { value: '16+', label: 'MCP tools in production' },
      { value: '−10%', label: 'monthly support tickets' },
    ],
  },
  {
    kind: 'Publication',
    title: 'Hybrid Integration of PV, Fuel Cell and Battery for DC Microgrid',
    issuer: 'IEEE conference',
    note: 'International research paper, presented at an IEEE conference.',
  },
]

// High-level system design views for the SaaSLabs role (kept to what is public
// on the resume — no internal service names or infra details).
export const saaslabsDesigns: SystemDesignView[] = [
  {
    id: 'mcp',
    title: 'JustCall MCP Server',
    caption:
      'JustCall’s open-source MCP server: 60+ tools that let Claude, ChatGPT and Cursor run calls, SMS, contacts and campaigns on JustCall and SalesDialer.',
    source: { label: 'Arkhamknight78/justcall-mcp-server', href: 'https://github.com/Arkhamknight78/justcall-mcp-server' },
    columns: [
      {
        title: 'AI clients',
        entry: 'User prompt',
        nodes: [
          { label: 'Claude · ChatGPT · Cursor', sub: 'LLM picks a tool' },
          { label: 'Tool arguments', sub: 'filled from the chat' },
        ],
        link: { label: 'tool call · Bearer token', kind: 'duplex' },
      },
      {
        title: 'Cloudflare Worker',
        nodes: [
          { label: '/mcp · /sse', sub: 'Streamable HTTP + SSE' },
          { label: 'Auth', sub: 'OAuth2 (PKCE) or API key' },
        ],
        link: { label: 'MCP session' },
      },
      {
        title: 'MCP Server',
        accent: true,
        nodes: [
          { label: 'Tool registry', sub: 'JustCall + SalesDialer tools' },
          { label: 'Zod input schemas', sub: 'describe each argument' },
          { label: 'Tool handler', sub: 'API result → MCP response' },
        ],
        link: { label: 'REST · user’s credentials', kind: 'duplex' },
      },
      {
        title: 'Platform',
        nodes: [
          { label: 'JustCall API v2.1', sub: 'api.justcall.io' },
          { label: 'SalesDialer API', sub: 'campaigns · calls' },
        ],
      },
    ],
    steps: [
      'A user asks Claude or ChatGPT to do something in JustCall. The LLM picks a tool and fills its arguments from the conversation, asking the user for anything missing; each tool’s schema descriptions tell it what every field means.',
      'The client calls mcp.justcall.host/mcp with a Bearer token (an OAuth2 token or the user’s API key and secret). The Cloudflare Worker refuses requests without one.',
      'The MCP server routes the call to the tool’s handler, which calls the JustCall or SalesDialer API with the user’s own credentials.',
      'The API response, or its error, is wrapped as an MCP result and returned to the LLM, which answers the user.',
    ],
  },
  {
    id: 'search',
    title: 'Call logs contact search',
    caption:
      'One contact name can map to thousands of phone numbers, so paging through matching contacts and then looking for their calls missed results. The search now starts from the numbers that actually had calls in the date range, read from a pre-aggregated call activity store fed by Pub/Sub events and backfilled by Golang jobs.',
    columns: [
      {
        title: 'Event pipeline',
        nodes: [
          { label: 'Call events', sub: 'via Pub/Sub' },
          { label: 'Golang backfill', sub: 'historical calls' },
        ],
        link: { label: 'pre-aggregate' },
      },
      {
        title: 'Call activity store',
        nodes: [{ label: 'MySQL', sub: 'composite indexes' }],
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
      'Call events flow through Pub/Sub into a MySQL call activity store that pre-aggregates which phone numbers had calls, per customer and date. Golang backfill jobs filled in historical data.',
      'A search arrives with a date range and contact search criteria.',
      'The search reads the distinct phone numbers with call activity in that range from the pre-aggregated table.',
      'Those numbers are cross-referenced with contact records using the search criteria, so only contacts that actually had calls are considered.',
    ],
  },
    {
    id: 'export',
    title: 'Bulk contact export',
    caption:
      'A self-serve export that cut 10% of monthly support tickets. The report service retrieves contacts asynchronously from the contacts service in 10k-record batches until there are none left, streaming every batch into a file on Google Cloud Storage, so exports of any size never sit in memory at once.',
    columns: [
      {
        title: 'Contacts service',
        nodes: [
          { label: 'Contacts API', sub: 'id > lastId · LIMIT 10,001' },
          { label: 'MySQL', sub: 'contacts store' },
        ],
        link: { label: 'lastId ⇄ 10k rows + hasNext', kind: 'loop' },
      },
      {
        title: 'Report service',
        accent: true,
        entry: 'Export request',
        nodes: [
          { label: 'Keyset cursor', sub: 'lastId = 10,000th row' },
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
      'The report service asks the contacts service for the rows after its cursor (lastId). MySQL reads id > lastId with LIMIT 10,001: the first 10k are returned, and the extra row only tells the service whether hasNext is true.',
      'Each page is appended to the export object on Google Cloud Storage, then lastId becomes the id of the 10,000th row and the loop repeats, so the lookahead row is fetched again as the first row of the next batch.',
      'When hasNext is false, the object is packed into a CSV and the email service is triggered to deliver it.',
    ],
  },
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
]
