import type { DisciplineId } from "./profile";

export interface ArchitectureNode {
  stage: string;
  component: string;
  detail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  year: string;
  updatedAt: string;
  status: "Production" | "Active" | "Open Source";
  featured: boolean;
  primaryDiscipline: DisciplineId;
  disciplines: DisciplineId[];
  summary: string;
  problem: string;
  solution: string;
  /** Optional preview screenshot stored under /public/projects/... */
  image?: {
    src: string;
    alt: string;
  };
  impactMetric: ProjectMetric;
  metrics: ProjectMetric[];
  stack: string[];
  architecture: ArchitectureNode[];
  engineeringDecisions: string[];
  outcomes: string[];
  links: {
    repository?: string;
    live?: string;
  };
}

/**
 * Project catalog for andbandu.com based on personal project builds.
 */
export const PROJECTS: Project[] = [
  {
    slug: "upview-pulse",
    code: "PRJ-01",
    title: "Upview Pulse — B2B Client Feedback & Product Roadmap SaaS",
    subtitle:
      "Multi-tenant TypeScript monorepo built with Next.js App Router, Express, PostgreSQL, Prisma, Docker, and AWS EC2",
    year: "2025",
    updatedAt: "2026-11-01",
    status: "Production",
    featured: true,
    primaryDiscipline: "software-engineering",
    disciplines: ["software-engineering", "devops"],
    summary:
      "Full-stack B2B SaaS platform in a TypeScript monorepo covering client feedback capture, internal triage, quarter-based roadmap planning, and release changelogs behind Nginx with HTTPS on AWS EC2.",
    problem:
      "B2B product teams needed a unified, strictly isolated workspace to collect client requests, triage priorities internally, schedule quarterly roadmaps, and publish changelog releases without breaking tenant boundaries.",
    solution:
      "Engineered a Next.js App Router + Express TypeScript monorepo backed by PostgreSQL and Prisma, fronted by a Next.js BFF proxy using HMAC-SHA256 signed HTTP-only session cookies and role-based access control.",
    image: {
      src: "/projects/upview-pulse.jpg",
      alt: "Upview Pulse dark mode interface displaying Client Feedback Triage board, Quarterly Roadmap columns, and Release Changelog Feed",
    },
    impactMetric: { label: "Security", value: "HMAC + RBAC" },
    metrics: [
      { label: "Frontend", value: "Next.js BFF" },
      { label: "Backend", value: "Express + Prisma" },
      { label: "Testing", value: "Vitest + Supertest" },
      { label: "Hosting", value: "Docker · AWS EC2" },
    ],
    stack: [
      "Next.js",
      "Express",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Docker",
      "AWS EC2",
      "Nginx",
      "Vitest",
    ],
    architecture: [
      {
        stage: "01 Gateway",
        component: "Next.js App Router BFF Proxy",
        detail:
          "Authenticates requests using HMAC-SHA256 signed HTTP-only session cookies before forwarding to backend APIs.",
      },
      {
        stage: "02 Core API",
        component: "Express & Prisma Service",
        detail:
          "Enforces strict multi-tenant organization isolation, role-based access control, and request lifecycle transitions.",
      },
      {
        stage: "03 Data",
        component: "PostgreSQL Relational Schema",
        detail:
          "Models client feedback, internal triage states, quarterly roadmaps, and transactional release publishing.",
      },
      {
        stage: "04 Deploy",
        component: "Multi-Stage Docker & Nginx",
        detail:
          "Verified with Vitest and Supertest coverage and deployed behind Nginx with HTTPS on AWS EC2.",
      },
    ],
    engineeringDecisions: [
      "Implemented transactional release publishing so publishing a changelog release atomically resolves linked client feedback requests.",
      "Used a Next.js BFF proxy with HMAC-SHA256 signed HTTP-only cookies to enforce strict multi-tenant isolation and RBAC boundaries.",
      "Added automated Vitest and Supertest integration coverage across lifecycle state machines before containerized deployment.",
    ],
    outcomes: [
      "Delivered unified workflows across client feedback capture, internal triage, quarter-based roadmaps, and release changelogs.",
      "Deployed the full stack via multi-stage Docker builds behind Nginx with HTTPS on AWS EC2.",
    ],
    links: {
      repository: "https://github.com/andbandu",
    },
  },
  {
    slug: "resha",
    code: "PRJ-02",
    title: "Resha — Full-Stack Online Clothing Store & Admin Platform",
    subtitle:
      "E-commerce storefront and role-protected admin dashboard powered by Next.js, Django, Docker, Amazon S3, and AWS Lightsail",
    year: "2025",
    updatedAt: "2026-09-15",
    status: "Production",
    featured: true,
    primaryDiscipline: "software-engineering",
    disciplines: ["software-engineering", "devops"],
    summary:
      "Full-stack e-commerce platform combining a responsive Next.js customer storefront with Django REST APIs, an admin dashboard for catalog, order, and inventory management, S3 media storage, and Docker deployment on AWS Lightsail.",
    problem:
      "Needed an integrated apparel storefront and operations backend where product filtering, cart/checkout flows, stock management, and product imagery stayed synchronized in production.",
    solution:
      "Built RESTful APIs in Django paired with a responsive Next.js storefront, role-protected administrative controls, Amazon S3 media asset storage, and containerized deployment on AWS Lightsail.",
    image: {
      src: "/projects/resha-store.jpg",
      alt: "Resha full-stack clothing storefront paired with admin inventory, order table, and Django S3 status UI",
    },
    impactMetric: { label: "Stack", value: "Next.js · Django" },
    metrics: [
      { label: "Storefront", value: "Next.js" },
      { label: "Backend API", value: "Django REST" },
      { label: "Media Store", value: "Amazon S3" },
      { label: "Deploy", value: "AWS Lightsail" },
    ],
    stack: ["Next.js", "Django", "Python", "Docker", "AWS Lightsail", "Amazon S3"],
    architecture: [
      {
        stage: "01 Storefront",
        component: "Next.js Responsive UI",
        detail:
          "Delivers product filtering, collection browsing, and complete customer cart and checkout workflows.",
      },
      {
        stage: "02 API",
        component: "Django REST Backend",
        detail:
          "Exposes endpoints for catalog listings, customer orders, stock updates, and role-protected admin operations.",
      },
      {
        stage: "03 Media",
        component: "Amazon S3 Asset Storage",
        detail:
          "Stores and serves garment product photography and storefront assets outside application containers.",
      },
      {
        stage: "04 Hosting",
        component: "Docker on AWS Lightsail",
        detail:
          "Packages frontend and Django services in Docker containers for reproducible production runs.",
      },
    ],
    engineeringDecisions: [
      "Separated Django REST backend and Next.js frontend cleanly behind role-protected administrative controls.",
      "Offloaded product media storage to Amazon S3 to keep containerized deployments lightweight on AWS Lightsail.",
    ],
    outcomes: [
      "Unified customer shopping workflows with internal catalog, order, and inventory management inside one platform.",
      "Shipped the containerized stack to AWS Lightsail using Docker and Amazon S3.",
    ],
    links: {
      repository: "https://github.com/andbandu",
    },
  },
  {
    slug: "horizon-attendance",
    code: "PRJ-03",
    title: "Attendance & Field-Tracking Mobile App — Horizon Electrical PLC",
    subtitle:
      "Custom React Native mobile application with Firebase and Cloud Firestore real-time shift verification",
    year: "2024",
    updatedAt: "2026-06-10",
    status: "Production",
    featured: true,
    primaryDiscipline: "software-engineering",
    disciplines: ["software-engineering", "data-engineering", "data-analytics"],
    summary:
      "Custom React Native mobile application built for Horizon Electrical PLC to digitize employee attendance and field-duty tracking, backed by real-time Cloud Firestore schemas for location timestamps, site check-ins, and shift durations.",
    problem:
      "Manual paper attendance logs made it slow and error-prone for HR to verify office shifts alongside external electrical site visits.",
    solution:
      "Built a React Native mobile client connected to Firebase and Cloud Firestore with real-time NoSQL schemas capturing location timestamps, site check-ins, and calculated shift durations.",
    image: {
      src: "/projects/horizon-attendance.jpg",
      alt: "Horizon Attendance React Native mobile UI displaying GPS field duty verification, shift duration timer, and Cloud Firestore HR operations feed",
    },
    impactMetric: { label: "Database", value: "Cloud Firestore" },
    metrics: [
      { label: "Mobile App", value: "React Native" },
      { label: "Data Store", value: "Cloud Firestore" },
      { label: "Platform", value: "Firebase" },
      { label: "Client", value: "Horizon Elec." },
    ],
    stack: ["React Native", "Firebase", "Cloud Firestore", "TypeScript", "NoSQL"],
    architecture: [
      {
        stage: "01 Mobile",
        component: "React Native Field Client",
        detail:
          "Supports digital attendance check-ins and field-duty verification for both office shifts and external site visits.",
      },
      {
        stage: "02 Sync",
        component: "Firebase Services",
        detail:
          "Synchronizes live attendance activity and mobile session state directly with backend cloud storage.",
      },
      {
        stage: "03 Model",
        component: "Real-Time NoSQL Schemas",
        detail:
          "Structures Cloud Firestore records around location timestamps, site check-ins, and shift duration telemetry.",
      },
    ],
    engineeringDecisions: [
      "Modeled Cloud Firestore collections around timestamped site check-ins and shift durations so HR gets immediate operational visibility.",
      "Designed a unified mobile workflow handling both fixed office shifts and external field-site visits.",
    ],
    outcomes: [
      "Replaced manual paper attendance logs with verifiable digital records across office and field staff.",
      "Gave HR immediate real-time visibility into field operations and shift durations.",
    ],
    links: {
      repository: "https://github.com/andbandu",
    },
  },
  {
    slug: "blocks-lk",
    code: "PRJ-04",
    title: "Blocks.lk — Sri Lanka Cryptocurrency News & Media Platform",
    subtitle:
      "Ghost CMS & Handlebars editorial publication optimized for search discoverability and mobile reading",
    year: "2024",
    updatedAt: "2026-03-20",
    status: "Production",
    featured: true,
    primaryDiscipline: "software-engineering",
    disciplines: ["software-engineering"],
    summary:
      "Cryptocurrency news and educational publication built for Sri Lankan readers using Ghost CMS, custom Handlebars templates, category taxonomy, newsletter subscriptions, and structured SEO metadata.",
    problem:
      "Local readers lacked a fast, mobile-friendly digital publication organizing cryptocurrency news and educational guides with structured categorization and newsletter distribution.",
    solution:
      "Designed and deployed a custom Ghost CMS theme with Handlebars and JavaScript, implementing category tagging, newsletter subscription flows, structured metadata, and responsive performance optimizations.",
    image: {
      src: "/projects/blocks-lk.jpg",
      alt: "Blocks.lk Sri Lanka crypto news publication dark UI showing editorial article grid, category tags, and newsletter signup",
    },
    impactMetric: { label: "Engine", value: "Ghost CMS" },
    metrics: [
      { label: "Platform", value: "Ghost CMS" },
      { label: "Templating", value: "Handlebars" },
      { label: "Scripting", value: "JavaScript" },
      { label: "Growth", value: "Technical SEO" },
    ],
    stack: ["Ghost CMS", "Handlebars", "JavaScript", "Technical SEO", "HTML/CSS"],
    architecture: [
      {
        stage: "01 Publish",
        component: "Ghost CMS Core",
        detail:
          "Powers editorial publishing, category taxonomy tagging, and native newsletter subscription workflows.",
      },
      {
        stage: "02 Theme",
        component: "Custom Handlebars Templates",
        detail:
          "Implements responsive reading layouts and tailored category hubs across desktop and mobile viewports.",
      },
      {
        stage: "03 Discover",
        component: "Structured SEO Metadata",
        detail:
          "Optimizes page performance and metadata structure for stronger organic search discoverability.",
      },
    ],
    engineeringDecisions: [
      "Built custom Handlebars theme components over Ghost CMS to balance editorial reading speed with clean content categorization.",
      "Embedded structured metadata and mobile-first responsive layouts directly into article and tag templates.",
    ],
    outcomes: [
      "Launched a dedicated Sri Lankan cryptocurrency news and educational publication with integrated newsletter workflows.",
      "Improved search discoverability and mobile reading experience through theme performance optimization.",
    ],
    links: {
      repository: "https://github.com/andbandu",
    },
  },
  {
    slug: "haycarb-analysis",
    code: "PRJ-05",
    title: "Equity & Financial Statement Analysis — Haycarb PLC (CSE: HAYC)",
    subtitle:
      "Multi-year fundamental analysis using Horizontal, Vertical (Common-Size), Trend & 3-Step DuPont ROE decomposition",
    year: "2025",
    updatedAt: "2026-10-12",
    status: "Active",
    featured: true,
    primaryDiscipline: "equity-research",
    disciplines: ["equity-research", "data-analytics"],
    summary:
      "Multi-year fundamental analysis of Haycarb PLC's audited financial statements using Horizontal, Vertical (Common-Size), and Trend analysis, alongside liquidity, solvency, efficiency, and profitability ratios and a 3-step DuPont ROE decomposition.",
    problem:
      "Evaluating a manufacturing business across multiple reporting cycles requires separating headline revenue expansion from shifts in gross margin structure, asset utilization, and financial leverage.",
    solution:
      "Constructed Horizontal, Vertical (Common-Size), and multi-year Trend schedules from audited CSE: HAYC filings, pairing core liquidity/solvency/efficiency ratios with a 3-step DuPont decomposition of Return on Equity (ROE).",
    image: {
      src: "/projects/haycarb-analysis.jpg",
      alt: "Haycarb PLC equity and financial statement analysis dashboard showing 3-step DuPont ROE decomposition, common-size income trends, and liquidity/solvency ratios",
    },
    impactMetric: { label: "Method", value: "3-Step DuPont" },
    metrics: [
      { label: "Security", value: "CSE: HAYC" },
      { label: "Statements", value: "Common-Size" },
      { label: "Framework", value: "3-Step DuPont" },
      { label: "Scope", value: "ROE & Solvency" },
    ],
    stack: [
      "Financial Modeling",
      "Excel",
      "Ratio Analysis",
      "DuPont Analysis",
      "Common-Size Statements",
    ],
    architecture: [
      {
        stage: "01 Restate",
        component: "Audited Financial Statements",
        detail:
          "Normalized multi-year income statement, balance sheet, and cash-flow lines from Haycarb PLC's audited reports.",
      },
      {
        stage: "02 Screen",
        component: "Horizontal, Vertical & Trend",
        detail:
          "Measured year-over-year growth, common-size cost structure shifts, and margin resilience across periods.",
      },
      {
        stage: "03 Decompose",
        component: "3-Step DuPont ROE Bridge",
        detail:
          "Isolated Net Profit Margin, Asset Turnover, and Equity Multiplier drivers behind Return on Equity (ROE).",
      },
      {
        stage: "04 Evaluate",
        component: "Liquidity & Solvency Scorecard",
        detail:
          "Assessed liquidity, solvency, efficiency, and profitability ratios to gauge capital structure and balance-sheet health.",
      },
    ],
    engineeringDecisions: [
      "Combined Vertical (Common-Size) analysis with Horizontal trend indexing so margin shifts and operating cost proportions are comparable across revenue cycles.",
      "Used a 3-step DuPont decomposition to separate genuine operational efficiency from capital-structure leverage effects in ROE.",
    ],
    outcomes: [
      "Evaluated revenue growth trajectories, cost structure shifts, and margin resilience from audited CSE: HAYC financials.",
      "Isolated operational profitability and financial leverage drivers across multi-year liquidity, solvency, efficiency, and ROE profiles.",
    ],
    links: {
      repository: "https://github.com/andbandu",
    },
  },
  {
    slug: "prefect-etl-pipeline",
    code: "PRJ-06",
    title: "Automated API Data Ingestion & Schema Validation Pipeline",
    subtitle:
      "Prefect-orchestrated ETL workflow normalizing nested REST JSON into Pandera-validated PyArrow Parquet datasets",
    year: "2026",
    updatedAt: "2026-11-10",
    status: "Production",
    featured: true,
    primaryDiscipline: "data-engineering",
    disciplines: ["data-engineering", "software-engineering", "devops"],
    summary:
      "End-to-end ETL workflow orchestrated with Prefect to ingest nested REST API payloads, normalize hierarchical JSON records via Pandas, enforce strict Pandera schema validation gates, and write standardized Parquet datasets via PyArrow on an hourly Asia/Colombo Cron schedule.",
    problem:
      "Nested REST API feeds frequently introduce irregular JSON shapes, unexpected nulls, type drift, or malformed strings that corrupt downstream analytical tables if ingested unchecked.",
    solution:
      "Engineered a Prefect Cron-scheduled pipeline (`Asia/Colombo` with UTC ingestion timestamps) combining Pandas normalization, strict Pandera data-contract validation gates, and PyArrow columnar Parquet output.",
    image: {
      src: "/projects/prefect-etl-pipeline.jpg",
      alt: "Prefect ETL monitoring pipeline showing REST API ingestion, Pandas normalization, Pandera validation gates, and PyArrow Parquet sink",
    },
    impactMetric: { label: "Schedule", value: "Hourly Cron" },
    metrics: [
      { label: "Orchestration", value: "Prefect Cron" },
      { label: "Validation", value: "Pandera Gates" },
      { label: "Format", value: "PyArrow Parquet" },
      { label: "Audit Time", value: "Asia/Colombo · UTC" },
    ],
    stack: ["Python", "Prefect", "Pandas", "Pandera", "PyArrow", "Parquet"],
    architecture: [
      {
        stage: "01 Extract",
        component: "Hourly Prefect Cron Flow",
        detail:
          "Triggers hourly under `Asia/Colombo` Cron scheduling, fetching nested REST API payloads with UTC ingestion timestamps.",
      },
      {
        stage: "02 Transform",
        component: "Pandas JSON Normalization",
        detail:
          "Flattens and normalizes hierarchical JSON records into consistent tabular column structures.",
      },
      {
        stage: "03 Validate",
        component: "Pandera Schema Gates",
        detail:
          "Enforces data types, non-null constraints, regex patterns, uniqueness, and numeric range checks prior to persistence.",
      },
      {
        stage: "04 Load",
        component: "PyArrow Parquet Sink",
        detail:
          "Writes verified datasets cleanly to standardized columnar Parquet files via PyArrow.",
      },
    ],
    engineeringDecisions: [
      "Placed automated Pandera quality gates strictly ahead of storage writes so invalid types, duplicate keys, or regex mismatches fail fast before hitting Parquet output.",
      "Paired `Asia/Colombo` Prefect Cron execution with explicit UTC ingestion timestamps for unambiguous pipeline auditability.",
    ],
    outcomes: [
      "Automated end-to-end ingestion of nested REST payloads into typed, standardized Parquet datasets.",
      "Protected downstream storage with automated type, non-null, regex, uniqueness, and numeric range contract enforcement.",
    ],
    links: {
      repository: "https://github.com/andbandu",
    },
  },
  {
    slug: "retail-pos-eda",
    code: "PRJ-07",
    title: "Retail Transaction Data Cleansing & Exploratory Analysis",
    subtitle:
      "Deterministic Python & Pandas data wrangling pipeline standardizing 10,000 POS records for revenue EDA",
    year: "2025",
    updatedAt: "2026-08-05",
    status: "Active",
    featured: false,
    primaryDiscipline: "data-analytics",
    disciplines: ["data-analytics", "data-engineering"],
    summary:
      "Cleaned and standardized a 10,000-record retail point-of-sale transaction dataset containing missing fields, corrupted entries, and inconsistent date formats using deterministic business rules and Pandas EDA.",
    problem:
      "Raw 10,000-row POS transaction extracts contained corrupted values, mixed date representations, and missing price/quantity/total cells that skewed category reporting.",
    solution:
      "Implemented a reproducible Python & Pandas cleansing workflow applying deterministic cross-field business rules to reconstruct missing pricing, quantity, and revenue columns ahead of product and revenue trend EDA.",
    image: {
      src: "/projects/retail-pos-eda.jpg",
      alt: "Retail POS transaction cleansing and exploratory analysis UI showing 10,000-record quality audit and category revenue distribution",
    },
    impactMetric: { label: "Dataset", value: "10,000 rows" },
    metrics: [
      { label: "Records", value: "10,000 POS" },
      { label: "Stack", value: "Python · Pandas" },
      { label: "Imputation", value: "Deterministic" },
      { label: "Analysis", value: "Revenue EDA" },
    ],
    stack: ["Python", "Pandas", "Data Wrangling", "Exploratory Data Analysis"],
    architecture: [
      {
        stage: "01 Audit",
        component: "Raw POS Profiling",
        detail:
          "Cataloged missing fields, corrupted records, and mixed date formats across the 10,000-record dataset.",
      },
      {
        stage: "02 Repair",
        component: "Deterministic Rule Engine",
        detail:
          "Reconstructed missing unit pricing, quantity, and line-item revenue cleanly from relational arithmetic constraints.",
      },
      {
        stage: "03 Standardize",
        component: "Pandas Type & Date Pipeline",
        detail:
          "Normalized timestamps and numeric dtypes into an analysis-ready Pandas dataframe.",
      },
      {
        stage: "04 Explore",
        component: "Product & Revenue EDA",
        detail:
          "Analyzed category contribution, SKU performance, and temporal revenue patterns across cleansed transactions.",
      },
    ],
    engineeringDecisions: [
      "Used deterministic unit-price × quantity arithmetic rather than statistical guesswork to recover missing transactional figures without distorting totals.",
      "Preserved clear cleansing transformation stages in Pandas so every standardized metric can be audited back to raw POS inputs.",
    ],
    outcomes: [
      "Turned a noisy 10,000-record POS extract with inconsistent dates and gaps into an auditable analytical dataset.",
      "Surfaced reliable product performance rankings and temporal revenue trends via structured exploratory analysis.",
    ],
    links: {
      repository: "https://github.com/andbandu",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((p) => p.featured);
}
