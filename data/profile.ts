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
  portrait: "/images/lakshitha-hero.webp",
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
    linkedin: "https://linkedin.com/in/andbandu",
    twitter: "https://x.com/andbandu",
    youtube: "https://www.youtube.com/@andbandu",
    instagram: "https://instagram.com/andbandu",
    facebook: "https://facebook.com/andbandu",
    buyMeACoffee: "https://buymeacoffee.com/andbandu",
  },
  experience: [
    {
      period: "2023 Dec — Present",
      role: "Associate Software Engineer",
      scope: "Codeaffinity Technologies · Sri Lanka",
      summary:
        "Architecting and maintaining full-stack applications, RESTful APIs, 30+ custom Ghost CMS websites, secure software controls, and AWS Docker CI/CD pipelines.",
      highlights: [
        "Architected full-stack web apps and RESTful APIs using Python (Django, FastAPI), TypeScript/JavaScript (React, Next.js, Node.js, Express.js), PostgreSQL, and MySQL.",
        "Designed, developed, and deployed 30+ end-to-end Ghost CMS websites and custom responsive themes with performance optimization and custom integrations.",
        "Implemented input validation, auth controls, parameterized queries, structured logging, and automated Docker CI/CD workflows on AWS.",
      ],
    },
    {
      period: "2022 Dec — 2023 Dec",
      role: "Intern Software Engineer",
      scope: "Codeaffinity Technologies · Sri Lanka",
      summary:
        "Built internal reporting tools, API endpoints, and UI components across relational database schemas and client project workflows.",
      highlights: [
        "Built internal reporting tools, API endpoints, and UI components integrated with relational database schemas.",
        "Wrote automated tests, tracked defects, and assisted in debugging application issues to support reliable releases.",
      ],
    },
    {
      period: "2021",
      role: "Freelance Cryptocurrency Token Developer",
      scope: "Independent / Freelance · Remote",
      summary:
        "Developed, tested, and deployed 100+ custom cryptocurrency token smart contracts and configuration scripts for remote clients.",
      highlights: [
        "Developed, tested, and deployed 100+ custom cryptocurrency token smart contracts aligned with client specifications and network standards.",
        "Managed end-to-end requirement scoping, milestone tracking, verification steps prior to launch, and on-time delivery.",
      ],
    },
  ] satisfies ExperienceItem[],
  certifications: [
    {
      title: "Python for Everybody",
      issuer: "University of Michigan",
      year: "2026",
      discipline: "software-engineering",
      credentialId: "COURSERA-PY4E-2026",
      verifyUrl: "https://coursera.org/verify/demo-python-everybody-andbandu",
    },
    {
      title: "SQL for Data Science",
      issuer: "University of California, Davis",
      year: "2026",
      discipline: "data-analytics",
      credentialId: "UCD-SQLDS-2026",
      verifyUrl: "https://coursera.org/verify/demo-sql-data-science-andbandu",
    },
    {
      title: "Extract, Transform and Load Data in Power BI",
      issuer: "Microsoft",
      year: "2026",
      discipline: "data-analytics",
      credentialId: "MSFT-PBI-ETL-2026",
      verifyUrl: "https://coursera.org/verify/demo-powerbi-etl-andbandu",
    },
    {
      title: "React Foundations for Next.js",
      issuer: "Vercel",
      year: "2025",
      discipline: "software-engineering",
      credentialId: "VERCEL-RF-NEXT-2025",
      verifyUrl: "https://nextjs.org/learn/certificate/demo-react-foundations",
    },
    {
      title: "Data Ecosystem (Data Architecture & Governance)",
      issuer: "Coursera",
      year: "2023",
      discipline: "data-engineering",
      credentialId: "COURSERA-DECO-2023",
      verifyUrl: "https://coursera.org/verify/demo-data-ecosystem-andbandu",
    },
  ] as CertificationItem[],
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
