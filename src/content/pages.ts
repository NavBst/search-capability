export interface PageSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface PageContent {
  route: string;
  title: string;
  description: string;
  category: string;
  keywords: string[];
  featured: boolean;
  eyebrow?: string;
  ctaLabel?: string;
  ctaHref?: string;
  sections: PageSection[];
}

export const PAGES: PageContent[] = [
  {
    route: '/',
    title: 'Brightlane Labs — Product Engineering & Automation Studio',
    description:
      'Brightlane Labs designs and ships SaaS web applications, workflow automation systems, mobile products, and technical search architecture for growing companies.',
    category: 'home',
    keywords: ['brightlane labs', 'software studio', 'saas engineering', 'automation', 'technical seo'],
    featured: true,
    eyebrow: 'Independent Product & Engineering Studio',
    ctaLabel: 'Start a project scope',
    ctaHref: '/contact',
    sections: [
      {
        id: 'overview',
        heading: 'Practical engineering for teams that ship',
        paragraphs: [
          'Brightlane Labs partners with product leaders and operations teams to replace fragmented spreadsheets and brittle legacy tools with reliable web software. Every engagement starts with a scoped technical blueprint, measurable delivery milestones, and clean source code your team owns outright.',
          'Our engineers work across TypeScript, Next.js, relational databases, and event-driven automation pipelines. Instead of handing over slide decks, we build and deploy production systems alongside your internal stakeholders.'
        ]
      },
      {
        id: 'capabilities',
        heading: 'Core services and software products',
        paragraphs: [
          'We divide our work into four engineering practices: SaaS web applications, AI workflow automation, technical SEO architecture, and cross-platform mobile apps. Alongside client delivery, we maintain three focused software products built from recurring operational needs.',
          'Clients frequently combine a core web platform with automated internal workflows so customer onboarding, reporting, and support triage run without manual copy-paste work.'
        ]
      },
      {
        id: 'evidence',
        heading: 'Measured outcomes across recent client launches',
        paragraphs: [
          'Across recent logistics and retail engagements, Brightlane Labs reduced weekly reporting overhead by 14 hours per operations manager and cut average customer support resolution time from 18 minutes to under 3 minutes.',
          'Every system ships with structured observability, automated build checks, and clear operational documentation so your engineering staff can extend it confidently.'
        ]
      }
    ]
  },
  {
    route: '/services',
    title: 'Engineering Services',
    description:
      'Explore Brightlane Labs consulting services: SaaS web applications, AI workflow automation, technical SEO, and mobile app development.',
    category: 'service',
    keywords: ['services', 'consulting', 'software development', 'custom engineering'],
    featured: true,
    eyebrow: 'Services',
    ctaLabel: 'Request a scoping call',
    ctaHref: '/contact',
    sections: [
      {
        id: 'overview',
        heading: 'How our engineering practices work',
        paragraphs: [
          'Each service line at Brightlane Labs is staffed by senior product engineers, designers, and systems architects who stay with a project from discovery through production deployment. We run two-week delivery cycles with working staging builds.',
          'Whether you are launching an initial subscription product or modernizing a high-traffic marketing and search architecture, we align technical choices with your team size and maintenance budget.'
        ]
      },
      {
        id: 'delivery-model',
        heading: 'Fixed-scope discovery and iterative sprints',
        paragraphs: [
          'Every new client engagement opens with a focused two-week architecture sprint. During discovery we audit existing infrastructure, map data models, verify third-party integrations, and produce an itemized delivery schedule.',
          'After discovery, teams choose either milestone-based project delivery or an embedded monthly engineering pod. Both tracks include automated test coverage, staging previews, and structured handoff training.'
        ]
      }
    ]
  },
  {
    route: '/services/saas-web-apps',
    title: 'SaaS Web Applications',
    description:
      'Custom multi-tenant SaaS web apps built with Next.js, TypeScript, and resilient backend APIs designed for long-term maintainability.',
    category: 'service',
    keywords: ['saas', 'web app', 'subscription software', 'nextjs', 'typescript', 'multi-tenant'],
    featured: true,
    eyebrow: 'Service · Web Engineering',
    ctaLabel: 'Discuss your web app',
    ctaHref: '/contact',
    sections: [
      {
        id: 'architecture',
        heading: 'Multi-tenant web application architecture',
        paragraphs: [
          'We design subscription software and customer portals using TypeScript, React, and Next.js App Router. Role-based permissions, billing webhooks, audit trails, and clean API boundaries are built into the foundation rather than bolted on later.',
          'Our architectures prioritize fast page loads, predictable state management, and strict input validation so enterprise customers trust the product from their first login. We also build clean internal admin tools so non-technical staff can manage accounts safely.'
        ]
      },
      {
        id: 'pricing',
        heading: 'Engagement tiers and pricing structure',
        paragraphs: [
          'SaaS MVP engagements typically run 8 to 12 weeks and start at $28,000 for core authentication, workspace billing, primary product workflows, and production deployment.',
          'Platform modernization and ongoing feature pods are billed monthly based on dedicated engineering capacity, with transparent weekly burn reports and zero hidden licensing fees.'
        ]
      },
      {
        id: 'handoff',
        heading: 'Deployment, documentation, and team handoff',
        paragraphs: [
          'All repositories ship with typed environment validation, CI build checks, database migration history, and runbooks covering incident recovery and release rollbacks.',
          'Before final sign-off, we conduct pair-programming walkthroughs with your incoming maintainers so there are no single points of failure.'
        ]
      }
    ]
  },
  {
    route: '/services/ai-automation',
    title: 'AI Workflow Automation',
    description:
      'Practical AI agents, document triage pipelines, and deterministic workflow automation integrated cleanly into your existing tools.',
    category: 'service',
    keywords: ['ai automation', 'ai agents', 'workflow automation', 'triage', 'support bots'],
    featured: true,
    eyebrow: 'Service · Automation',
    ctaLabel: 'Scope an automation pilot',
    ctaHref: '/contact',
    sections: [
      {
        id: 'workflows',
        heading: 'Deterministic pipelines with targeted AI agents',
        paragraphs: [
          'Useful automation combines predictable software rules with language models only where unstructured text or classification is genuinely required. We build AI agents that draft support replies, extract fields from vendor invoices, and route inbound requests with human approval checkpoints.',
          'Every automated step writes structured logs, enforces strict JSON schema validation on model outputs, and falls back gracefully when confidence thresholds are not met.'
        ]
      },
      {
        id: 'integrations',
        heading: 'Connecting CRM, helpdesk, and internal APIs',
        paragraphs: [
          'Our pipelines integrate directly with ticketing platforms, ERP systems, Slack channels, and warehouse databases using idempotent webhooks and retry queues. Teams stop copying ticket summaries between tabs and start reviewing clean, pre-populated action queues.',
          'We enforce data minimization rules before any prompt leaves your boundary so sensitive customer identifiers are redacted or kept strictly in-house.'
        ]
      },
      {
        id: 'evaluation',
        heading: 'Accuracy benchmarks and ongoing monitoring',
        paragraphs: [
          'Before an automation workflow moves into live production, we assemble a labeled benchmark dataset of 200 historical examples from your operations team and measure precision, latency, and unit cost per run.',
          'Ongoing dashboards track fallback rates and manual override frequency so quality stays consistent as input volume grows.'
        ]
      }
    ]
  },
  {
    route: '/services/technical-seo',
    title: 'Technical SEO & Web Performance',
    description:
      'Crawl architecture, Core Web Vitals optimization, structured schema markup, and fast static site search for B2B growth.',
    category: 'service',
    keywords: ['technical seo', 'core web vitals', 'structured data', 'indexing', 'organic traffic'],
    featured: false,
    eyebrow: 'Service · Search & Speed',
    ctaLabel: 'Book a technical audit',
    ctaHref: '/contact',
    sections: [
      {
        id: 'crawlability',
        heading: 'Crawl efficiency and clean information architecture',
        paragraphs: [
          'Search engines reward websites with shallow link hierarchies, clean canonical tags, accurate XML sitemaps, and zero duplicate parameter pages. We audit server logs and rendering output to eliminate index bloat and orphan pages.',
          'By pairing server-rendered or statically generated routes with logical breadcrumb navigation, both crawlers and human visitors reach key product pages in two clicks.'
        ]
      },
      {
        id: 'vitals',
        heading: 'Core Web Vitals and bundle optimization',
        paragraphs: [
          'Slow JavaScript bundles and layout shifts quietly erode conversion rates and search rankings. We profile main-thread blocking time, optimize font loading, eliminate CLS from dynamic banners, and configure edge caching headers.',
          'Most client sites achieve sub-second First Contentful Paint and green Core Web Vitals across mobile and desktop within four weeks of deployment.'
        ]
      },
      {
        id: 'schema',
        heading: 'Structured data and internal site search',
        paragraphs: [
          'We implement validated JSON-LD structured data for products, articles, organizations, and FAQs alongside fast client-side global search so visitors arriving from organic queries find exact sections immediately.'
        ]
      }
    ]
  },
  {
    route: '/services/mobile-apps',
    title: 'Mobile App Development',
    description:
      'Cross-platform iOS and Android applications engineered with offline-first sync, clean navigation, and shared TypeScript logic.',
    category: 'service',
    keywords: ['mobile apps', 'ios', 'android', 'react native', 'offline sync'],
    featured: false,
    eyebrow: 'Service · Mobile',
    ctaLabel: 'Plan your mobile release',
    ctaHref: '/contact',
    sections: [
      {
        id: 'cross-platform',
        heading: 'Shared codebases for iOS and Android',
        paragraphs: [
          'We build responsive iOS and Android apps with React Native and TypeScript, sharing validation rules and API clients directly with your web platform. Native modules are added selectively for barcode scanning, background location, or biometric sign-in.',
          'Consistent design tokens and accessible touch targets ensure the app feels natural on both platforms without maintaining two separate engineering teams.'
        ]
      },
      {
        id: 'offline-sync',
        heading: 'Offline resilience for field and retail teams',
        paragraphs: [
          'Field technicians and warehouse staff cannot afford lost inspection forms when cellular coverage drops. Our mobile architectures queue mutations locally and reconcile conflicts automatically once connectivity returns.',
          'Automated end-to-end smoke checks run before every TestFlight and Play Console submission to keep release cycles predictable.'
        ]
      }
    ]
  },
  {
    route: '/products',
    title: 'Brightlane Software Products',
    description:
      'Focused, lightweight software tools built by Brightlane Labs for analytics reporting, customer review triage, and property operations.',
    category: 'product',
    keywords: ['products', 'saas tools', 'analytics hub', 'review assistant', 'property manager'],
    featured: true,
    eyebrow: 'Products',
    ctaLabel: 'Schedule a product walkthrough',
    ctaHref: '/contact',
    sections: [
      {
        id: 'overview',
        heading: 'Tools born from real client operations',
        paragraphs: [
          'Every product in the Brightlane Labs catalog began as an internal tool solving a recurring operational bottleneck. We keep each product deliberately narrow, fast to deploy, and free of bloated enterprise menus.',
          'Customers can license individual products standalone or connect them via webhooks into an existing data stack.'
        ]
      },
      {
        id: 'suite',
        heading: 'Included across all three products',
        paragraphs: [
          'All Brightlane products provide role-based access controls, CSV and JSON exports, single sign-on compatibility, and transparent monthly pricing with no per-seat surprises for read-only stakeholders.'
        ]
      }
    ]
  },
  {
    route: '/products/analytics-hub',
    title: 'Analytics Hub',
    description:
      'Unified product, web, and revenue telemetry in a clean workspace built for weekly executive and engineering reviews.',
    category: 'product',
    keywords: ['analytics hub', 'dashboards', 'kpi reporting', 'telemetry', 'metrics'],
    featured: true,
    eyebrow: 'Product · Telemetry',
    ctaLabel: 'Request Analytics Hub trial',
    ctaHref: '/contact',
    sections: [
      {
        id: 'metrics',
        heading: 'Clean operational metrics without SQL bottlenecks',
        paragraphs: [
          'Analytics Hub connects to PostgreSQL read replicas, Stripe billing events, and website search logs to surface retention, activation funnels, and support load in one consistent view.',
          'Product managers define verified metric definitions once, preventing conflicting numbers across Monday leadership meetings.'
        ]
      },
      {
        id: 'digests',
        heading: 'Scheduled weekly digests and anomaly alerts',
        paragraphs: [
          'Instead of requiring everyone to check dashboards daily, Analytics Hub sends concise Monday morning digests summarizing week-over-week movement and flagging unusual latency or conversion drops.'
        ]
      }
    ]
  },
  {
    route: '/products/review-assistant',
    title: 'Review Assistant',
    description:
      'Automated customer feedback categorization and response drafting for multi-location service and retail businesses.',
    category: 'product',
    keywords: ['review assistant', 'customer feedback', 'response drafting', 'sentiment triage'],
    featured: false,
    eyebrow: 'Product · Customer Operations',
    ctaLabel: 'Explore Review Assistant',
    ctaHref: '/contact',
    sections: [
      {
        id: 'triage',
        heading: 'Centralized feedback collection and topic tagging',
        paragraphs: [
          'Review Assistant aggregates post-purchase surveys, app store reviews, and public directory comments into a single inbox. Incoming messages are tagged automatically by location, product line, and urgency.',
          'Operations leads spot recurring shipping delays or sizing issues days before they compound into refund spikes.'
        ]
      },
      {
        id: 'drafting',
        heading: 'Brand-safe reply drafts with human sign-off',
        paragraphs: [
          'Support coordinators receive concise, policy-compliant reply drafts tailored to each customer message. Nothing is published externally without a single-click approval from a team member.'
        ]
      }
    ]
  },
  {
    route: '/products/property-manager',
    title: 'Property Manager',
    description:
      'Lease tracking, maintenance ticket routing, and owner statements in one calm interface for residential and commercial portfolios.',
    category: 'product',
    keywords: ['property manager', 'real estate software', 'lease tracking', 'maintenance requests'],
    featured: false,
    eyebrow: 'Product · Real Estate Ops',
    ctaLabel: 'Book a Property Manager demo',
    ctaHref: '/contact',
    sections: [
      {
        id: 'leases',
        heading: 'Lease schedules, renewals, and document vaults',
        paragraphs: [
          'Property Manager centralizes unit rosters, lease expiration dates, rent escalations, and inspection photos. Automated reminders notify asset managers 90 days before renewal windows open.',
          'Every tenant record keeps signed addenda and communication history in an indexed timeline.'
        ]
      },
      {
        id: 'maintenance',
        heading: 'Vendor dispatch and monthly owner statements',
        paragraphs: [
          'Tenants submit maintenance photos through a mobile-friendly link that routes directly to approved plumbing, electrical, or HVAC contractors with work-order tracking and itemized invoice reconciliation.'
        ]
      }
    ]
  },
  {
    route: '/case-studies',
    title: 'Client Case Studies',
    description:
      'Detailed engineering breakdowns showing how Brightlane Labs modernized logistics dashboards and retail customer support systems.',
    category: 'case-study',
    keywords: ['case studies', 'client work', 'portfolio', 'engineering outcomes'],
    featured: false,
    eyebrow: 'Case Studies',
    ctaLabel: 'Start a similar project',
    ctaHref: '/contact',
    sections: [
      {
        id: 'overview',
        heading: 'Documented system architecture and outcomes',
        paragraphs: [
          'Our case studies document the constraints, technical trade-offs, and post-launch numbers behind each engagement. Rather than hiding behind vague marketing claims, we explain what broke before and how the replacement was built.',
          'Explore detailed write-ups covering fleet logistics telemetry and automated retail order triage.'
        ]
      },
      {
        id: 'standards',
        heading: 'How we measure project success',
        paragraphs: [
          'Every Brightlane Labs build is evaluated ninety days after launch against concrete operational metrics: median page response time, reduction in manual ticket handling, and uptime during peak traffic.'
        ]
      }
    ]
  },
  {
    route: '/case-studies/logistics-dashboard',
    title: 'Freight Dispatch & Logistics Dashboard',
    description:
      'How Brightlane Labs replaced legacy spreadsheets with a real-time fleet dispatch portal backed by Nginx reverse-proxy caching and Next.js.',
    category: 'case-study',
    keywords: ['logistics dashboard', 'fleet tracking', 'nginx', 'dispatch software', 'case study'],
    featured: true,
    eyebrow: 'Case Study · Logistics',
    ctaLabel: 'Discuss a custom portal',
    ctaHref: '/contact',
    sections: [
      {
        id: 'challenge',
        heading: 'Eliminating dispatch delays across regional hubs',
        paragraphs: [
          'Northstar Freight coordinated 140 regional trucks using nightly CSV exports and shared workbooks that frequently conflicted during morning dispatch. Dispatchers spent over two hours daily reconciling bill-of-lading numbers before routes could be released.',
          'They needed a single web portal capable of handling live manifest updates, carrier check-ins, and instant exception alerts without slowing down on older warehouse terminals.'
        ]
      },
      {
        id: 'solution',
        heading: 'Edge routing with Nginx and low-latency web views',
        paragraphs: [
          'We built a multi-hub dispatch interface in Next.js and TypeScript backed by PostgreSQL and an Ubuntu application cluster. An Nginx reverse proxy handled TLS termination, gzip compression, and micro-cached static lookup endpoints so warehouse browsers loaded manifest views in under 180 milliseconds.',
          'Role-based views gave regional coordinators live dock schedules while giving finance teams clean, immutable delivery proofs ready for same-day invoicing.'
        ]
      },
      {
        id: 'results',
        heading: 'Measured results ninety days after rollout',
        paragraphs: [
          'Morning dispatch preparation dropped from 130 minutes to 19 minutes across all four regional hubs. Billing discrepancies fell by 64 percent in the first quarter because carrier photos and signed receipts attached directly to each shipment ID.'
        ]
      }
    ]
  },
  {
    route: '/case-studies/retail-chatbot',
    title: 'Omnichannel Retail Support Assistant',
    description:
      'Designing a grounded order-lookup chatbot and escalation workflow for a 45-SKU consumer home goods retailer.',
    category: 'case-study',
    keywords: ['retail chatbot', 'customer support', 'ai agent', 'order lookup', 'case study'],
    featured: false,
    eyebrow: 'Case Study · Retail',
    ctaLabel: 'Build a grounded assistant',
    ctaHref: '/contact',
    sections: [
      {
        id: 'context',
        heading: 'High ticket volume during seasonal sales',
        paragraphs: [
          'Alder Home Goods saw support queues triple during holiday promotions, with 68 percent of incoming messages asking routine questions about shipment tracking, return windows, and replacement parts.',
          'Previous rule-based widgets frustrated shoppers because they could not answer multi-part questions or pull live carrier statuses.'
        ]
      },
      {
        id: 'implementation',
        heading: 'Strict tool grounding and instant human handoff',
        paragraphs: [
          'Brightlane Labs implemented an assistant grounded strictly in verified warehouse APIs and published store policies. Whenever a shopper enters an order number and postal code, deterministic server tools fetch live carrier milestones before the assistant composes a plain-language summary.',
          'Damaged-item claims or policy exceptions escalate immediately to a human specialist with the full conversation transcript and order metadata pre-attached.'
        ]
      },
      {
        id: 'impact',
        heading: 'Resolution speed and customer satisfaction',
        paragraphs: [
          'First-response time dropped from 4 hours to 12 seconds for order-status inquiries, deflecting 54 percent of repetitive tickets while lifting post-chat satisfaction scores from 3.9 to 4.7 out of 5.'
        ]
      }
    ]
  },
  {
    route: '/program',
    title: 'Brightlane Engineering Fellowship Program',
    description:
      'A 12-week paid engineering apprenticeship and mentorship program for early-career developers learning production TypeScript and web systems.',
    category: 'program',
    keywords: ['internship', 'fellowship', 'career', 'apprenticeship', 'learn to code', 'program'],
    featured: true,
    eyebrow: 'Fellowship Program',
    ctaLabel: 'Inquire about upcoming cohorts',
    ctaHref: '/contact',
    sections: [
      {
        id: 'curriculum',
        heading: 'Production engineering mentorship over 12 weeks',
        paragraphs: [
          'The Brightlane Engineering Fellowship is a paid 12-week program designed for computer science graduates and self-taught builders transitioning into production software roles. Fellows pair directly with senior engineers on internal tools, accessibility audits, and real search and analytics modules.',
          'Instead of toy exercises, every cohort ships tested pull requests, writes technical documentation, and practices thorough code reviews.'
        ]
      },
      {
        id: 'eligibility',
        heading: 'Who should apply and cohort schedule',
        paragraphs: [
          'We open two cohorts each year in Spring and Autumn. Applicants should be comfortable with JavaScript or TypeScript fundamentals, Git workflows, and basic relational data modeling.',
          'Fellows receive a monthly stipend, weekly architecture workshops, and direct consideration for full-time junior engineering roles at Brightlane Labs or partner startups.'
        ]
      }
    ]
  },
  {
    route: '/blog',
    title: 'Engineering & Product Journal',
    description:
      'Field notes from Brightlane Labs covering stack selection, practical AI automation, and technical SEO fundamentals for startups.',
    category: 'blog',
    keywords: ['blog', 'articles', 'engineering notes', 'guides'],
    featured: false,
    eyebrow: 'Journal',
    ctaLabel: 'Subscribe via inquiry',
    ctaHref: '/contact',
    sections: [
      {
        id: 'overview',
        heading: 'Practical notes without hype',
        paragraphs: [
          'Our engineers publish concise guides drawn directly from architecture reviews and client launches. We write about boring technology choices that age well, measurable automation patterns, and search engineering.',
          'Browse recent essays below or use global search to jump straight to any technical section.'
        ]
      },
      {
        id: 'topics',
        heading: 'Core editorial themes',
        paragraphs: [
          'Articles focus on three recurring questions founders bring to us: how to select a durable web stack, where AI automation pays off reliably, and how early-stage teams build organic search momentum without bloated tooling.'
        ]
      }
    ]
  },
  {
    route: '/blog/choosing-a-tech-stack',
    title: 'Choosing a Boring, Durable Web Stack in 2026',
    description:
      'Why TypeScript, Next.js, PostgreSQL, and minimal client dependencies outperform trendy microservices for small product teams.',
    category: 'blog',
    keywords: ['tech stack', 'typescript', 'nextjs', 'postgresql', 'architecture'],
    featured: false,
    eyebrow: 'Blog · Architecture',
    ctaLabel: 'Request an architecture review',
    ctaHref: '/contact',
    sections: [
      {
        id: 'criteria',
        heading: 'Three criteria that matter after year one',
        paragraphs: [
          'Most stack debates fixate on synthetic benchmarks that rarely reflect real product bottlenecks. For teams under thirty engineers, hiring familiarity, end-to-end type safety, and predictable debugging matter far more than squeezing five percent off a microbenchmark.',
          'A unified TypeScript codebase across Next.js routes, validation schemas, and background scripts eliminates whole classes of contract drift.'
        ]
      },
      {
        id: 'monolith-first',
        heading: 'Start with a modular monolith before splitting services',
        paragraphs: [
          'Splitting an early SaaS product into eight independent services adds network latency, distributed tracing headaches, and deployment friction before product-market fit is even settled. Keep clean module boundaries inside one repository until scaling pressure proves a service boundary is needed.'
        ]
      }
    ]
  },
  {
    route: '/blog/what-is-ai-automation',
    title: 'What AI Automation Actually Looks Like in Operations',
    description:
      'Separating reliable workflow automation from fragile demos using schema validation, human checkpoints, and clear fallbacks.',
    category: 'blog',
    keywords: ['ai automation', 'operations', 'workflows', 'llm reliability', 'agents'],
    featured: false,
    eyebrow: 'Blog · Automation',
    ctaLabel: 'Explore AI automation services',
    ctaHref: '/services/ai-automation',
    sections: [
      {
        id: 'definition',
        heading: 'Where language models fit inside business workflows',
        paragraphs: [
          'AI automation works best when treated as a smart parsing and drafting layer inside an otherwise deterministic software pipeline. Instead of letting an agent roam freely across production databases, constrain its job to classifying tickets, summarizing call notes, or normalizing messy PDF line items.',
          'Traditional code then validates the structured output, verifies permissions, and executes the database write or API call safely.'
        ]
      },
      {
        id: 'guardrails',
        heading: 'Measuring cost, latency, and fallback paths',
        paragraphs: [
          'Every automated step needs an explicit fallback path when confidence is low or an upstream provider times out. Routing uncertain items to a human review queue preserves customer trust while still automating 70 to 80 percent of routine volume.'
        ]
      }
    ]
  },
  {
    route: '/blog/seo-basics-for-startups',
    title: 'Technical SEO Basics Every SaaS Startup Should Ship First',
    description:
      'A practical checklist covering static rendering, semantic headings, internal linking, and fast site search before investing in content volume.',
    category: 'blog',
    keywords: ['seo basics', 'startups', 'google ranking', 'semantic html', 'site speed'],
    featured: false,
    eyebrow: 'Blog · Search',
    ctaLabel: 'See technical SEO services',
    ctaHref: '/services/technical-seo',
    sections: [
      {
        id: 'foundations',
        heading: 'Clean HTML structure and unique page metadata',
        paragraphs: [
          'Before commissioning dozens of blog posts, verify that every product and service route renders real HTML on the server with one clear H1 heading, unique title and meta description tags, and clean descriptive URLs.',
          'Avoid locking critical capability descriptions inside client-only tabs or generic marketing slogans that carry no search intent.'
        ]
      },
      {
        id: 'internal-links',
        heading: 'Descriptive internal links and fast global search',
        paragraphs: [
          'Connect high-level service pages to relevant case studies and technical guides using clear anchor text. Pairing clean navigation with instant site search helps visitors from Google land directly on the paragraph or pricing table they came to evaluate.'
        ]
      }
    ]
  },
  {
    route: '/about',
    title: 'About Brightlane Labs',
    description:
      'Meet the engineering and design studio behind Brightlane Labs, our operating principles, and how we partner with product teams.',
    category: 'company',
    keywords: ['about', 'brightlane labs', 'company', 'engineering team', 'values'],
    featured: false,
    eyebrow: 'Company',
    ctaLabel: 'Work with our team',
    ctaHref: '/contact',
    sections: [
      {
        id: 'story',
        heading: 'Built around calm, durable software engineering',
        paragraphs: [
          'Brightlane Labs was founded by product engineers who spent years rescuing over-engineered agency handoffs and brittle no-code prototypes. We keep our studio intentionally small so senior builders stay hands-on in every repository.',
          'From our offices in Portland and Toronto, we work remotely with B2B software startups, logistics operators, and digital publishers across North America and Europe.'
        ]
      },
      {
        id: 'principles',
        heading: 'How we approach every codebase',
        paragraphs: [
          'We favor readable TypeScript, minimal runtime dependencies, explicit error handling, and fast static delivery wherever dynamic rendering is unnecessary. Clear writing and honest trade-off discussions are as important to us as clean code.'
        ]
      }
    ]
  },
  {
    route: '/contact',
    title: 'Contact Brightlane Labs',
    description:
      'Send a project brief, request a technical SEO or SaaS architecture scoping call, or inquire about the Brightlane Engineering Fellowship.',
    category: 'company',
    keywords: ['contact', 'quote', 'pricing inquiry', 'sales', 'scoping call'],
    featured: false,
    eyebrow: 'Contact',
    sections: [
      {
        id: 'inquiry',
        heading: 'Start a conversation about your project',
        paragraphs: [
          'Share a short outline of what you are building, your target timeline, and any existing repository or infrastructure constraints. An engineering partner—never a commissioned sales rep—replies within one business day.',
          'You can also reach us directly for Analytics Hub trials, Review Assistant demos, or upcoming Fellowship cohorts.'
        ]
      },
      {
        id: 'expectations',
        heading: 'What happens after you send a note',
        paragraphs: [
          'We schedule a focused 30-minute technical call to clarify scope and confirm whether Brightlane Labs is the right fit. Following the call, you receive a written architecture outline with timeline and budget ranges.'
        ]
      }
    ]
  }
];

export const PAGES_BY_ROUTE = new Map<string, PageContent>(
  PAGES.map((page) => [page.route, page])
);

export function getPageByRoute(route: string): PageContent {
  const page = PAGES_BY_ROUTE.get(route);
  if (!page) {
    throw new Error(`Missing page definition in src/content/pages.ts for route: ${route}`);
  }
  return page;
}
