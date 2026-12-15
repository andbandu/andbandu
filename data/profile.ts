export type DisciplineId =
  | "software-engineering"
  | "data-engineering"
  | "data-analytics"
  | "devops"
  | "equity-research";

export interface DisciplineProfile {
  id: DisciplineId;
  index: string;
  name: string;
  shortName: string;
  isPrimary: boolean;
  summary: string;
  focusAreas: string[];
  stack: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  scope: string;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  discipline: DisciplineId;
  credentialId?: string;
  verifyUrl?: string;
}

export const SITE_PROFILE = {
  brand: "andbandu",
  shortName: "Lakshitha",
  name: "Lakshitha Sahabandu",
  domain: "andbandu.com",
  url: "https://andbandu.com",
  fullTitle: "Full Stack Software Engineer — Data, DevOps & Equity Research",
  roleTagline: "Full Stack Software Engineer",
  location: "Kiribathgoda, SL",
  availability: "Available for full-stack roles and scalable product builds",
  email: "hi@andbandu.com",
  portrait: "/images/lakshitha-hero.jpg",
  cvUrl: "/Lakshitha_sahabandu_cv.pdf",
  copyrightYear: "2026",
  bioShort:
    "Full Stack Software Engineer based in Sri Lanka specializing in scalable web applications, data engineering, analytics, DevOps, and equity research.",
  heroBio:
    "Looking for an engineer to build scalable web apps and grow your business? Let's shake hands with me.",
  bioLong: [
    "I'm Lakshitha Sahabandu, a Full Stack Software Engineer based in Sri Lanka focused on designing scalable web applications, resilient APIs, and production backend systems.",
    "Alongside software engineering, I work across data engineering, data analytics, DevOps automation, and fundamental equity research—connecting clean code with reliable infrastructure and measurable business performance.",
  ],
  socials: {
    github: "https://github.com/andbandu",
    linkedin: "https://linkedin.com/in/lakshitha-sahabandu",
    twitter: "https://x.com/andbandu",
    instagram: "https://instagram.com/andbandu",
    facebook: "https://facebook.com/andbandu",
  },
  experience: [
    {
      period: "2023 — Present",
      role: "Senior Full Stack Software Engineer",
      scope: "Web Architecture · Data Platforms · Cloud Automation",
      summary:
        "Engineering end-to-end TypeScript, Next.js, and Go/Python applications backed by ClickHouse data pipelines, Kubernetes delivery, and quantitative equity tooling.",
      highlights: [
        "Built event-driven data ingestion and dbt/ClickHouse models serving sub-50ms analytical APIs.",
        "Standardized Terraform modules and Kubernetes canary rollouts with OpenTelemetry tracing.",
        "Developed programmable DCF and SEC XBRL screening systems for equity valuation.",
      ],
    },
    {
      period: "2020 — 2023",
      role: "Software & Data Engineer",
      scope: "Full Stack Development · Analytics · DevOps",
      summary:
        "Delivered customer-facing web platforms, governed SQL metric layers, and automated CI/CD cloud deployments.",
      highlights: [
        "Replaced brittle ad-hoc batch scripts with idempotent DAG pipelines and automated schema checks.",
        "Implemented service-level telemetry, alerting, and zero-downtime release pipelines.",
        "Built unit-economics and cohort retention analytics bridging product telemetry with finance.",
      ],
    },
  ] satisfies ExperienceItem[],
  certifications: [
    {
      title: "AWS Certified Solutions Architect — Associate",
      issuer: "Amazon Web Services",
      year: "2025",
      discipline: "devops",
      credentialId: "AWS-SAA-C03-84920",
      verifyUrl: "https://www.credly.com/badges/demo-aws-saa-andbandu",
    },
    {
      title: "Certified Kubernetes Administrator (CKA)",
      issuer: "Cloud Native Computing Foundation",
      year: "2025",
      discipline: "devops",
      credentialId: "LF-CKA-2509-4418",
      verifyUrl: "https://www.credly.com/badges/demo-cka-andbandu",
    },
    {
      title: "dbt Analytics Engineering Certification",
      issuer: "dbt Labs",
      year: "2024",
      discipline: "data-engineering",
      credentialId: "DBT-AE-2024-7103",
      verifyUrl: "https://credentials.getdbt.com/demo-dbt-andbandu",
    },
    {
      title: "Financial Modeling & Valuation Analyst (FMVA)",
      issuer: "Corporate Finance Institute",
      year: "2024",
      discipline: "equity-research",
      credentialId: "CFI-FMVA-93812",
      verifyUrl: "https://credentials.corporatefinanceinstitute.com/demo-fmva-andbandu",
    },
    {
      title: "Google Data Analytics Professional Certificate",
      issuer: "Google",
      year: "2023",
      discipline: "data-analytics",
      credentialId: "GDA-PRO-58321",
      verifyUrl: "https://coursera.org/verify/demo-google-da-andbandu",
    },
  ] satisfies CertificationItem[],
} as const;

export const DISCIPLINES: DisciplineProfile[] = [
  {
    id: "software-engineering",
    index: "01",
    name: "Software Engineering",
    shortName: "Software Eng",
    isPrimary: true,
    summary:
      "Primary specialty. Building full-stack TypeScript and Next.js applications, Go/Python backend services, and clean PostgreSQL schemas.",
    focusAreas: [
      "Full-stack Next.js & TypeScript applications",
      "High-throughput Python & Go REST / gRPC APIs",
      "PostgreSQL & Redis performance architecture",
      "Authentication, caching & API security",
    ],
    stack: ["TypeScript", "Next.js", "React", "Python", "Go", "PostgreSQL", "Redis"],
  },
  {
    id: "data-engineering",
    index: "02",
    name: "Data Engineering",
    shortName: "Data Eng",
    isPrimary: false,
    summary:
      "Idempotent ingestion pipelines, partitioned Parquet lakehouses, and tested dbt warehouse models.",
    focusAreas: [
      "Streaming & batch ETL orchestration",
      "ClickHouse & DuckDB analytical stores",
      "Schema contracts & deterministic replays",
    ],
    stack: ["Kafka", "dbt", "ClickHouse", "DuckDB", "Parquet", "SQL"],
  },
  {
    id: "data-analytics",
    index: "03",
    name: "Data Analytics",
    shortName: "Analytics",
    isPrimary: false,
    summary:
      "Turning raw telemetry into canonical KPIs—cohort retention, LTV/CAC payback, and anomaly tracking.",
    focusAreas: [
      "Governed KPI & semantic metric layers",
      "Cohort retention & unit economics",
      "Time-series & variance analysis",
    ],
    stack: ["SQL", "Polars", "Pandas", "NumPy", "Python"],
  },
  {
    id: "devops",
    index: "04",
    name: "DevOps & Cloud",
    shortName: "DevOps",
    isPrimary: false,
    summary:
      "Reproducible Terraform infrastructure, Kubernetes GitOps rollouts, hardened containers, and OpenTelemetry.",
    focusAreas: [
      "Terraform IaC & multi-env parity",
      "Kubernetes canary deployments",
      "OpenTelemetry, Prometheus & CI/CD",
    ],
    stack: ["Terraform", "Kubernetes", "Docker", "GitHub Actions", "AWS", "OTel"],
  },
  {
    id: "equity-research",
    index: "05",
    name: "Equity Research",
    shortName: "Equity Research",
    isPrimary: false,
    summary:
      "Applying engineering rigor to public-market analysis—SEC XBRL parsing, 3-statement models, ROIC, and DCF valuation.",
    focusAreas: [
      "DCF & sensitivity scenario modeling",
      "ROIC, cash conversion & balance-sheet checks",
      "Automated SEC EDGAR screening",
    ],
    stack: ["DCF Modeling", "SEC EDGAR", "ROIC / FCF", "Factor Screens", "Python"],
  },
];

export const DISCIPLINE_MAP: Record<DisciplineId, DisciplineProfile> = Object.fromEntries(
  DISCIPLINES.map((d) => [d.id, d])
) as Record<DisciplineId, DisciplineProfile>;
