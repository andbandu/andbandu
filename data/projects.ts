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
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((p) => p.featured);
}
