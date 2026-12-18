import { DISCIPLINE_MAP, SITE_PROFILE } from "@/data/profile";
import type { Project } from "@/data/projects";

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, SITE_PROFILE.url).toString();
}

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_PROFILE.name,
    alternateName: SITE_PROFILE.brand,
    url: SITE_PROFILE.url,
    image: absoluteUrl(SITE_PROFILE.portrait),
    email: `mailto:${SITE_PROFILE.email}`,
    jobTitle: SITE_PROFILE.roleTagline,
    homeLocation: {
      "@type": "Country",
      name: SITE_PROFILE.location,
    },
    description: SITE_PROFILE.bioShort,
    hasCredential: SITE_PROFILE.certifications.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.title,
      credentialCategory: DISCIPLINE_MAP[cert.discipline].name,
      recognizedBy: {
        "@type": "Organization",
        name: cert.issuer,
      },
    })),
    knowsAbout: [
      "Full Stack Software Engineering",
      "TypeScript",
      "Next.js",
      "Python",
      "Go",
      "Data Engineering",
      "Data Analytics",
      "DevOps",
      "Kubernetes",
      "Terraform",
      "Equity Research",
      "Financial Modeling",
    ],
    sameAs: [
      SITE_PROFILE.socials.github,
      SITE_PROFILE.socials.linkedin,
      SITE_PROFILE.socials.twitter,
      SITE_PROFILE.socials.youtube,
      SITE_PROFILE.socials.buyMeACoffee,
    ],
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${SITE_PROFILE.name} — ${SITE_PROFILE.domain}`,
    alternateName: SITE_PROFILE.domain,
    url: SITE_PROFILE.url,
    description: SITE_PROFILE.bioShort,
    author: {
      "@type": "Person",
      name: SITE_PROFILE.name,
      url: SITE_PROFILE.url,
    },
  };
}

export function buildProjectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.subtitle,
    description: project.summary,
    url: absoluteUrl(`/projects/${project.slug}`),
    image: project.image ? absoluteUrl(project.image.src) : undefined,
    datePublished: `${project.year}-01-01`,
    dateModified: project.updatedAt,
    keywords: [...project.stack, ...project.disciplines].join(", "),
    author: {
      "@type": "Person",
      name: SITE_PROFILE.name,
      url: SITE_PROFILE.url,
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
