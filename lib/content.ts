// All public copy lives here. Rule: no client or talent names in text.

export const site = {
  name: "Rodelo Escueta",
  url: "https://rodelodev.vercel.app",
  email: "rodeloescuetacx@gmail.com",
  linkedin: "https://www.linkedin.com/in/rodelo-escueta-7267751a4/",
  github: "https://github.com/rodeloescueta",
  location: "Philippines · UTC+8 · Remote",
  description:
    "Rodelo Escueta is a full-stack engineer who ships AI into real operations: the platform and role-scoped AI agents behind a 30k-subscriber ISP, and an AI content OS with a production MCP connector.",
};

export const hero = {
  status: "Building AI into operations",
  headline: ["I ship AI into ", "real operations", ", not demos."],
  lede: [
    { t: "A forward-deployed engineer at heart: I go where the problem lives, build the system end to end, and stay until the team uses it every day. " },
    { t: "Limitless OS", b: true },
    { t: " runs a media agency with Claude plugged in; " },
    { t: "IRIS", b: true },
    { t: " runs an ISP with 30k+ subscribers." },
  ],
};

export const stats = [
  { v: "150", k: "Limitless OS releases" },
  { v: "34", k: "MCP tools for Claude" },
  { v: "30k+", k: "subscribers on IRIS" },
  { v: "6", k: "AI agents in daily use" },
];

export type Stat = { v: string; k: string };

export type CaseStudy = {
  slug: string;
  title: string;
  company: string;
  oneLiner: string;
  summary: string;
  image: string;
  pills: string[];
  live: string;
  role: string;
  team: string;
  timeline: string;
  status: string;
  stack: string[];
  stats: Stat[];
  tldr: { problem: string; built: string; result: string };
  gallery: { src: string; caption: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "limitless-os",
    title: "Limitless OS",
    company: "The Limitless Company",
    oneLiner: "The operating system for a creator-led media agency. Humans create, AI coordinates.",
    summary:
      "One app takes a piece of content from idea to published post, with AI handling the coordination. I led the engineering: architecture, infra, releases, the AI layer, and an MCP connector that lets Claude work inside the app.",
    image: "/limitless-os/card-publish-status.png",
    pills: ["The Limitless Company", "MCP · OAuth 2.1", "150 releases"],
    live: "LIVE · v0.150.0",
    role: "Lead Engineer",
    team: "2 engineers, a PM, and the founder as product owner.",
    timeline: "May 2026 to now",
    status: "Live in production, used by the agency team and its clients every day.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma 7", "PostgreSQL", "Supabase", "Vercel", "OpenRouter", "MCP", "OAuth 2.1", "Mux", "GitHub Actions"],
    stats: [
      { v: "150", k: "production releases" },
      { v: "1,672", k: "merged pull requests" },
      { v: "16,077", k: "automated tests" },
      { v: "107", k: "data models" },
      { v: "34", k: "MCP tools" },
      { v: "19", k: "team members on it" },
    ],
    tldr: {
      problem: "A content agency ran on disconnected tools, so every handoff between researcher, writer, editor and client lost context.",
      built: "One app that takes content from idea to published post, with a client portal, video review, publishing, an in-app AI layer and an MCP connector for Claude.",
      result: "150 production releases since May 2026, used every day by the agency team and its clients.",
    },
    gallery: [
      { src: "/limitless-os/card-publish-status.png", caption: "A card's publish status: every platform confirmed live" },
      { src: "/limitless-os/pipeline-kanban.png", caption: "The content pipeline, Kanban view (QA test data)" },
      { src: "/limitless-os/client-approvals.png", caption: "Client portal: pieces waiting on the client's review" },
      { src: "/limitless-os/permissions.png", caption: "Per-person permissions, starting from a role" },
      { src: "/limitless-os/integrations.png", caption: "AI connectors: Claude and other AI apps reach Limitless OS over MCP" },
      { src: "/limitless-os.png", caption: "Sign-in" },
    ],
  },
  {
    slug: "iris",
    title: "IRIS",
    company: "Imperial Network",
    oneLiner: "The operating platform for a Philippine ISP, with AI agents its staff use every day.",
    summary:
      "The platform that runs a Philippine ISP: billing, support, network actions and finance for 30k+ subscribers across 9 branches. It replaced UISP branch by branch and gives staff role-scoped AI agents that read live customer and network data through a least-privilege API.",
    image: "/iris/01-dashboard.png",
    pills: ["Imperial Network", "30k+ subscribers", "6 AI agents"],
    live: "LIVE · 9 branches",
    role: "Principal Systems Architect. Architect and technical lead of IRIS.",
    team: "Me, a full-stack developer reporting to me, a second developer (fiber and devices), a NOC developer, a QA maintainer, and the network engineering team.",
    timeline: "2026 to now",
    status: "Live in production. Used daily by billing, support, NOC, finance, sales and warehouse staff.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma 7", "PostgreSQL", "Redis", "BullMQ", "Docker", "MikroTik REST", "LLM agents"],
    stats: [
      { v: "9", k: "branches on IRIS" },
      { v: "30k+", k: "subscribers" },
      { v: "160k+", k: "invoices issued" },
      { v: "42k+", k: "support tickets" },
      { v: "850+", k: "merged pull requests" },
      { v: "6", k: "role-based AI agents" },
    ],
    tldr: {
      problem: "The ISP ran on a vendor suite that could not manage its MikroTik network or bend to how it bills and collects, plus side tools and spreadsheets.",
      built: "An in-house platform for billing, support, network actions and finance, with role-scoped AI agents that read live data through a least-privilege API.",
      result: "9 branches and 30k+ subscribers moved off UISP, support in one place, and AI used daily by about 17 staff.",
    },
    gallery: [
      { src: "/iris/01-dashboard.png", caption: "Operations dashboard" },
      { src: "/iris/02-client-detail.png", caption: "Customer profile with line status and billing" },
      { src: "/iris/03-invoice.png", caption: "Invoice" },
      { src: "/iris/04-deal-pipeline.png", caption: "B2B deal pipeline (demo deals)" },
      { src: "/iris/05-tickets.png", caption: "Support queue, fed by Messenger" },
      { src: "/iris/06-ticket-detail.png", caption: "Ticket with line check, outage notice and billing" },
      { src: "/iris/07-agent-hq.png", caption: "Agent HQ inside IRIS" },
      { src: "/iris/08-architecture.png", caption: "How the pieces fit" },
    ],
  },
];

export const featuredExtra = {
  title: "Websites",
  company: "The Limitless Company · Imperial Network",
  summary:
    "Lead developer on The Limitless Company's web properties (the agency site, the founder's brand site rebuilt from WordPress, and the application funnel) and, since 2025, Imperial Network's public site. CRM-wired lead forms, full tracking, 12 uptime monitors, and a homepage about 2.8 MB lighter.",
  slides: [
    { src: "/sites/limitless-inc.png", label: "limitless.inc", href: "https://limitless.inc", note: "Agency site, blog and admin. Moved off a VPS to Vercel + Supabase." },
    { src: "/sites/ajkumar.png", label: "ajkumar.com", href: "https://ajkumar.com", note: "Founder's brand site, rebuilt from WordPress for speed and AI search." },
    { src: "/sites/go-limitless.png", label: "go.limitless.inc", href: "https://go.limitless.inc", note: "Application funnel: video, multi-step application, booking." },
    { src: "/sites/imperialnetworkph.png", label: "imperialnetworkph.com", href: "https://imperialnetworkph.com", note: "Imperial Network's public site with coverage search. Where my Imperial work started, as a freelancer in 2025." },
  ],
};

export const alsoBuilt = [
  { title: "Better Seller", href: "https://agency.betterseller.com/", image: "/better-seller.png", text: "Amazon seller analytics and a full CRM, from lead to proposal to client. Integrates Amazon SP-API, Rainforest, Gmail, Braintree and Zoho.", tags: ["React", "Node", "PostgreSQL", "Redis", "AWS"] },
  { title: "WordPress Submitter", image: "/Wordpress-submitter.png", text: "Publish posts and pages across many WordPress sites from one place, without logging into each.", tags: ["Next.js", "Drizzle", "PostgreSQL", "WordPress API"] },
  { title: "Search Console Rank Tracker", image: "/scrt.png", text: "Keeps Search Console history past its 16-month limit, across many sites, with reporting.", tags: ["Next.js", "Express", "PostgreSQL", "Google API"] },
  { title: "Wiki-Tool", image: "/wiki-tool.png", text: "Wikipedia backlink and outlink analysis over compressed Wikipedia dumps, with worker queues.", tags: ["Next.js", "Express", "BullMQ", "Redis"] },
  { title: "Article Generation Tool", image: "/article-tool.png", text: "Scrapes a topic, drafts SEO articles with an LLM, and publishes to WordPress.", tags: ["Next.js", "Python", "OpenAI"] },
  { title: "Konker", href: "https://konker.io", image: "/konker.png", text: "Freelancer marketplace. Early frontend modules and real-time chat.", tags: ["Next.js", "Socket.io", "shadcn/ui"] },
];

export const experience = [
  {
    role: "Growth Systems Engineer",
    org: "The Limitless Company · US, remote",
    date: "Since 2025",
    text: "Lead engineer on Limitless OS: architecture, infrastructure, release pipeline, the AI Intelligence Layer, and an MCP connector with its own OAuth 2.1 server. Lead developer on the company's websites and lead funnels.",
  },
  {
    role: "Principal Systems Architect",
    org: "Imperial Network · Philippines",
    date: "2025",
    text: "Started in 2025 as a freelancer building the company website, then joined as Principal Systems Architect. Architect and technical lead of IRIS, the in-house platform that runs the ISP: billing, support, network actions and finance for 30k+ subscribers across 9 branches. Replaced UISP branch by branch. Designed the role-scoped AI agents staff use every day and built the least-privilege API they read from.",
  },
  {
    role: "Technical Lead",
    org: "Polianna · US, remote",
    date: "2024",
    text: "Technical lead for an SEO company's internal tooling: multi-site WordPress publishing, Common Crawl data pipelines and link-research tools.",
  },
  {
    role: "Lead Software Engineer",
    org: "Outgive · Canada, remote",
    date: "2021 to 2026",
    text: "Built analytics on clients' Amazon sales and profit across Rainforest, Amazon SP-API, Gmail, Braintree and Zoho, plus a CRM covering lead to proposal to client. Stayed on as the sole developer after the team shrank from 12.",
  },
  {
    role: "AutoCAD designer to Full-Stack Team Lead",
    org: "HRD (Japanese company) · Philippines",
    date: "2010 to 2021",
    text: "Started as an AutoCAD designer and cost estimator, taught myself to code in 2015, and was promoted to Full-Stack Team Lead in 2017. Led internal systems: document control, production monitoring, internal mail and a single sign-on hub.",
  },
];

export const skills = [
  { group: "AI & agents", items: ["MCP servers", "OAuth 2.1", "LLM APIs (OpenRouter, OpenAI, Gemini)", "Agent tool design", "Scoped agent keys", "pgvector retrieval", "AI-assisted engineering"] },
  { group: "Backend", items: ["TypeScript", "Node.js", "Next.js server", "Prisma", "Drizzle", "BullMQ", "Express", "Python"] },
  { group: "Data", items: ["PostgreSQL", "Redis", "Supabase", "DynamoDB", "MySQL", "CouchDB"] },
  { group: "Infra", items: ["Docker", "Nginx", "Ubuntu", "Proxmox", "Vercel", "AWS", "Cloudflare", "GitHub Actions", "Sentry"] },
  { group: "Integrations", items: ["MikroTik REST", "UISP", "Meta Pixel + CAPI", "GTM", "GoHighLevel", "Mux", "Amazon SP-API", "Braintree", "Zoho", "WordPress API"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind", "shadcn/ui", "Motion"] },
];
