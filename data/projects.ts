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
 * Project catalog for andbandu.com.
 * Add a new object to `PROJECTS` to publish a new project on `/`, `/projects`,
 * `/projects/[slug]`, dynamic OG images, and `/sitemap.xml`.
 */
export const PROJECTS: Project[] = [
  {
    slug: "edgar-lakehouse",
    code: "PRJ-01",
    title: "SEC Filings & Fundamentals Lakehouse",
    subtitle: "Point-in-time market & XBRL financial data pipeline backed by ClickHouse and FastAPI",
    year: "2026",
    updatedAt: "2026-11-18",
    status: "Production",
    featured: true,
    primaryDiscipline: "data-engineering",
    disciplines: ["data-engineering", "software-engineering", "equity-research"],
    summary:
      "Ingests SEC XBRL filings and daily market prices into partitioned Parquet and ClickHouse tables, serving normalized multi-year fundamentals through a typed FastAPI service.",
    problem:
      "Fundamental screening scripts kept breaking on ticker changes, corporate restatements, and slow multi-year SQL joins across unindexed JSON dumps.",
    solution:
      "Normalized ingestion around permanent CIK identifiers with bitemporal timestamps (period_end and filed_at), staged raw archives in Parquet, and exposed pre-aggregated TTM endpoints via FastAPI + Redis.",
    image: {
      src: "/projects/edgar-lakehouse.jpg",
      alt: "SEC Filings & Fundamentals Lakehouse UI showing EDGAR to ClickHouse data pipeline and normalized financial fundamentals table",
    },
    impactMetric: { label: "Query p95", value: "42 ms" },
    metrics: [
      { label: "Query p95", value: "42 ms" },
      { label: "Daily Rows", value: "18M+" },
      { label: "dbt Tests", value: "140+" },
      { label: "History Depth", value: "10+ yrs" },
    ],
    stack: ["Python", "ClickHouse", "dbt", "DuckDB", "Kafka", "FastAPI", "PostgreSQL"],
    architecture: [
      {
        stage: "01 Ingest",
        component: "Async EDGAR & Price Workers",
        detail: "Rate-limited fetchers validate XBRL payloads with Pydantic and write immutable Parquet partitions.",
      },
      {
        stage: "02 Store",
        component: "ClickHouse ReplacingMergeTree",
        detail: "Deduplicates amended filings cleanly while preserving full restatement history.",
      },
      {
        stage: "03 Model",
        component: "dbt TTM & Ratio Layer",
        detail: "Computes point-in-time trailing twelve-month margins, ROIC, and split-adjusted shares.",
      },
      {
        stage: "04 Serve",
        component: "FastAPI + Redis Cache",
        detail: "Provides sub-50ms screening and financial statement endpoints for valuation tools.",
      },
    ],
    engineeringDecisions: [
      "Stored both reporting period and filing timestamp so historical screens never leak future restatements.",
      "Kept raw filings immutable on disk so schema fixes only require re-running deterministic transforms.",
      "Rejected malformed records at the ingestion boundary rather than silently coercing numbers.",
    ],
    outcomes: [
      "Cut multi-factor universe screen execution from ~14 minutes to under 1.2 seconds.",
      "Eliminated manual ticker-mapping fixes across mergers and share-class splits.",
    ],
    links: {
      repository: "https://github.com/andbandu",
    },
  },
  {
    slug: "dcf-workbench",
    code: "PRJ-02",
    title: "Programmable DCF & Sensitivity Workbench",
    subtitle: "TypeScript and Python valuation engine replacing fragile multi-tab spreadsheets",
    year: "2026",
    updatedAt: "2026-10-29",
    status: "Active",
    featured: true,
    primaryDiscipline: "equity-research",
    disciplines: ["equity-research", "software-engineering", "data-analytics"],
    summary:
      "A web-based valuation terminal with versioned 3-statement assumptions, WACC/terminal-growth sensitivity tables, Monte Carlo dispersion, and peer comps benchmarking.",
    problem:
      "Complex Excel valuation models become hard to diff over time, easy to break during scenario edits, and disconnected from peer operating multiples.",
    solution:
      "Moved financial math into a unit-tested TypeScript calculation module backed by PostgreSQL assumption snapshots, making bull/base/bear diffs immediate and auditable.",
    image: {
      src: "/projects/dcf-workbench.jpg",
      alt: "Programmable DCF Workbench interface displaying discounted cash flow chart and WACC vs terminal growth sensitivity grid",
    },
    impactMetric: { label: "Calc Runtime", value: "< 18 ms" },
    metrics: [
      { label: "Calc Runtime", value: "< 18 ms" },
      { label: "Simulations", value: "10k paths" },
      { label: "Versioning", value: "Snapshot diffs" },
      { label: "Coverage", value: "DCF + Comps" },
    ],
    stack: ["TypeScript", "Next.js", "Python", "PostgreSQL", "Tailwind CSS"],
    architecture: [
      {
        stage: "01 Normalize",
        component: "GAAP Statement Mapper",
        detail: "Maps raw filings into invested capital, NOPAT, working capital deltas, and free cash flow.",
      },
      {
        stage: "02 Value",
        component: "Typed DCF & Monte Carlo Core",
        detail: "Runs explicit forecast periods and terminal-value grids in a zero-dependency math module.",
      },
      {
        stage: "03 Compare",
        component: "Peer Multiple Matrix",
        detail: "Aligns EV/EBIT, FCF yield, and ROIC spreads across sector competitors.",
      },
      {
        stage: "04 Review",
        component: "Audit Diff View",
        detail: "Compares current thesis assumptions against prior quarterly snapshots.",
      },
    ],
    engineeringDecisions: [
      "Verified every discounted cash flow formula against reference Excel sheets via automated unit tests.",
      "Saved thesis updates as immutable snapshots so assumption drift is clear during post-mortems.",
    ],
    outcomes: [
      "Reduced initial company tear-sheet and sensitivity grid setup from hours to minutes.",
      "Made downside and upside implied IRR assumptions immediately inspectable.",
    ],
    links: {
      repository: "https://github.com/andbandu",
    },
  },
  {
    slug: "kube-gitops-kit",
    code: "PRJ-03",
    title: "Terraform & Kubernetes GitOps Stack",
    subtitle: "Declarative multi-environment infrastructure with metric-gated canary rollouts",
    year: "2025",
    updatedAt: "2026-08-12",
    status: "Production",
    featured: true,
    primaryDiscipline: "devops",
    disciplines: ["devops", "software-engineering"],
    summary:
      "Reusable Terraform modules and Kubernetes delivery pipelines featuring distroless container builds, OpenTelemetry instrumentation, and automated canary rollbacks.",
    problem:
      "Staging and production drifted apart over time, deployments relied on manual checks, and oversized static node groups inflated monthly cloud bills.",
    solution:
      "Codified networking, cluster state, secrets, and observability in versioned Terraform modules paired with GitHub Actions PR plans and SLO-backed traffic shifting.",
    image: {
      src: "/projects/kube-gitops-kit.jpg",
      alt: "Terraform and Kubernetes GitOps control plane showing canary rollout steps, Terraform plan summary, and service latency chart",
    },
    impactMetric: { label: "Cloud Spend", value: "-42%" },
    metrics: [
      { label: "Cloud Spend", value: "-42%" },
      { label: "Rollback Time", value: "< 60 s" },
      { label: "Image Size", value: "-74%" },
      { label: "Uptime Target", value: "99.98%" },
    ],
    stack: ["Terraform", "Kubernetes", "Docker", "GitHub Actions", "AWS", "OpenTelemetry"],
    architecture: [
      {
        stage: "01 Provision",
        component: "Modular Terraform Stacks",
        detail: "Isolated state per environment with automated drift checks on pull requests.",
      },
      {
        stage: "02 Build",
        component: "Distroless CI Pipeline",
        detail: "Multi-stage container builds with SBOM generation and CVE gatekeeping.",
      },
      {
        stage: "03 Rollout",
        component: "Canary Traffic Shifting",
        detail: "Gradual traffic split polling p99 latency and 5xx error budgets before promotion.",
      },
      {
        stage: "04 Observe",
        component: "OTel + Grafana Stack",
        detail: "Unified request traces, structured logs, and saturation alerts.",
      },
    ],
    engineeringDecisions: [
      "Switched to multi-stage distroless images to shrink image size by 74% and cut CVE surface.",
      "Tied canary promotion directly to error-budget burn instead of fixed sleep timers.",
    ],
    outcomes: [
      "Lowered monthly AWS compute expenditure by 42% using autoscaling and spot worker pools.",
      "Removed manual deployment runbooks across staging and production.",
    ],
    links: {
      repository: "https://github.com/andbandu",
    },
  },
  {
    slug: "event-ingest-go",
    code: "PRJ-04",
    title: "Bounded Go Webhook & Event Ingestor",
    subtitle: "High-concurrency ingestion gateway with explicit backpressure and dead-letter replay",
    year: "2025",
    updatedAt: "2026-06-20",
    status: "Open Source",
    featured: true,
    primaryDiscipline: "software-engineering",
    disciplines: ["software-engineering", "data-engineering", "devops"],
    summary:
      "A low-footprint Go service that validates incoming webhook bursts, micro-batches events into Kafka, enforces per-tenant quotas via Redis, and isolates poison payloads.",
    problem:
      "Traffic spikes from client integrations saturated synchronous application workers, exhausting PostgreSQL connections and dropping events.",
    solution:
      "Built a bounded worker-pool gateway in Go with HMAC verification, ring-buffered batching, explicit 429 backpressure, and dead-letter replay queues.",
    image: {
      src: "/projects/event-ingest-go.jpg",
      alt: "Go webhook ingestor monitor showing throughput logs alongside Kafka queue p99 latency histogram",
    },
    impactMetric: { label: "Peak Load", value: "45k req/s" },
    metrics: [
      { label: "Peak Load", value: "45k req/s" },
      { label: "Ingest p99", value: "11 ms" },
      { label: "RSS Memory", value: "< 180 MB" },
      { label: "Dropped Events", value: "0" },
    ],
    stack: ["Go", "Kafka", "Redis", "PostgreSQL", "Docker", "Prometheus", "gRPC"],
    architecture: [
      {
        stage: "01 Edge",
        component: "Go HTTP/gRPC Handler",
        detail: "Verifies signatures, checks token-bucket limits, and returns fast 202 acknowledgments.",
      },
      {
        stage: "02 Buffer",
        component: "Bounded Worker Pool",
        detail: "Batches events by count or flush interval with clean SIGTERM draining.",
      },
      {
        stage: "03 Dispatch",
        component: "Partitioned Kafka Producer",
        detail: "Maintains per-tenant ordering while spreading partition load.",
      },
      {
        stage: "04 Recover",
        component: "Dead-Letter Worker",
        detail: "Records malformed payloads with failure metadata for deterministic replay.",
      },
    ],
    engineeringDecisions: [
      "Selected Go for predictable tail latency and minimal memory overhead during burst traffic.",
      "Used bounded channels with HTTP 429 Retry-After instead of unbounded memory queues that risk OOM crashes.",
    ],
    outcomes: [
      "Handled 45,000 events/sec in load tests under 180 MB RSS memory.",
      "Preserved zero event loss across simulated broker restarts.",
    ],
    links: {
      repository: "https://github.com/andbandu",
    },
  },
  {
    slug: "cohort-metrics-dbt",
    code: "PRJ-05",
    title: "SaaS Retention & Unit Economics Layer",
    subtitle: "Governed semantic metric store reconciling product telemetry with billing ledgers",
    year: "2025",
    updatedAt: "2026-04-03",
    status: "Production",
    featured: false,
    primaryDiscipline: "data-analytics",
    disciplines: ["data-analytics", "data-engineering", "software-engineering"],
    summary:
      "Unifies subscription billing events, usage telemetry, and acquisition spend into a single version-controlled dbt metric layer for net dollar retention and CAC payback analysis.",
    problem:
      "Product, growth, and finance teams pulled conflicting churn and payback numbers from separate ad-hoc SQL queries.",
    solution:
      "Consolidated metric definitions into tested dbt models feeding a clean Next.js cohort dashboard with segment filters and daily ledger reconciliation.",
    image: {
      src: "/projects/cohort-metrics-dbt.jpg",
      alt: "SaaS Retention and Unit Economics dashboard showing monthly retention cohort matrix and LTV/CAC payback curve",
    },
    impactMetric: { label: "Metrics Governed", value: "38 KPIs" },
    metrics: [
      { label: "Governed KPIs", value: "38" },
      { label: "Prep Time", value: "-80%" },
      { label: "Ledger Diff", value: "< 0.01%" },
      { label: "Granularity", value: "Daily" },
    ],
    stack: ["SQL", "dbt", "Python", "Polars", "Next.js", "PostgreSQL", "TypeScript"],
    architecture: [
      {
        stage: "01 Sync",
        component: "Billing & Usage Extractors",
        detail: "Standardizes invoices, seat upgrades, refunds, and channel spend.",
      },
      {
        stage: "02 Define",
        component: "Canonical Metric Layer",
        detail: "Version-controls exact NRR, GRR, gross margin, and CAC payback formulas.",
      },
      {
        stage: "03 Aggregate",
        component: "Polars Cohort Matrices",
        detail: "Computes longitudinal retention curves and expansion cohorts rapidly.",
      },
      {
        stage: "04 Present",
        component: "Internal Metrics Portal",
        detail: "Filterable cohort heatmaps and exportable board summaries.",
      },
    ],
    engineeringDecisions: [
      "Required code review and dbt test coverage before modifying revenue or churn SQL definitions.",
      "Pre-computed nightly cohort tables while retaining drill-down keys for auditability.",
    ],
    outcomes: [
      "Ended weekly cross-team metric discrepancies between engineering and finance.",
      "Highlighted onboarding drop-off cohorts that guided a 9% lift in 90-day retention.",
    ],
    links: {
      repository: "https://github.com/andbandu",
    },
  },
  {
    slug: "accrual-screener",
    code: "PRJ-06",
    title: "Working-Capital & Filing Quality Monitor",
    subtitle: "Containerized forensic accounting screener tracking receivables, accruals, and dilution",
    year: "2024",
    updatedAt: "2026-02-14",
    status: "Active",
    featured: false,
    primaryDiscipline: "equity-research",
    disciplines: ["equity-research", "data-analytics", "devops"],
    summary:
      "Scheduled containerized worker that scores quarterly filings across 24 balance-sheet and cash-conversion ratios to surface early earnings-quality divergence.",
    problem:
      "Reviewing 10-Q footnotes across a broad equity watchlist by hand makes it easy to miss subtle DSO creep or stock-based compensation acceleration.",
    solution:
      "Automated XBRL fact extraction and transparent ratio scoring in Polars inside a Dockerized scheduled job, emitting concise line-item change digests.",
    image: {
      src: "/projects/accrual-screener.jpg",
      alt: "Working-capital and filing quality monitor showing equity research watchlist and cash conversion chart",
    },
    impactMetric: { label: "Watchlist", value: "150+ firms" },
    metrics: [
      { label: "Watchlist", value: "150+ firms" },
      { label: "Signals", value: "24 ratios" },
      { label: "Turnaround", value: "< 5 min" },
      { label: "Runtime", value: "Scheduled job" },
    ],
    stack: ["Python", "Polars", "Docker", "PostgreSQL", "GitHub Actions"],
    architecture: [
      {
        stage: "01 Watch",
        component: "Filing Feed Poller",
        detail: "Detects newly published quarterly reports and pulls structured financial facts.",
      },
      {
        stage: "02 Score",
        component: "Accounting Ratio Engine",
        detail: "Tracks cash conversion, DSO expansion, capex-to-D&A gap, and share dilution.",
      },
      {
        stage: "03 Alert",
        component: "Digest Generator",
        detail: "Outputs ranked watchlist deltas linking directly to source filing lines.",
      },
    ],
    engineeringDecisions: [
      "Used transparent, deterministic accounting ratios rather than opaque ML scores so every flag can be verified against the 10-Q.",
      "Packaged as a reproducible container executed on scheduled workflows.",
    ],
    outcomes: [
      "Reduced manual earnings-season triage time across covered software and industrial names.",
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
