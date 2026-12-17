import type { Metadata } from "next";
import { BottomBar } from "@/components/BottomBar";
import { CertificatesClient } from "@/components/CertificatesClient";
import { GeometricAccents } from "@/components/GeometricAccents";
import { JsonLd } from "@/components/JsonLd";
import { PageTransitionShell } from "@/components/PageTransitionShell";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { DISCIPLINE_MAP, SITE_PROFILE } from "@/data/profile";
import { PAGE_GUTTER_X } from "@/lib/layout";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Certificates",
  description: `Verified technical and financial credentials held by ${SITE_PROFILE.name} across AWS, Kubernetes, dbt, Data Analytics, and Equity Valuation.`,
  alternates: {
    canonical: "/certificates",
  },
  openGraph: {
    title: `Certificates — ${SITE_PROFILE.name}`,
    description:
      "Verified certifications across DevOps, Data Engineering, Data Analytics, and Equity Research.",
    url: absoluteUrl("/certificates"),
  },
};

export default function CertificatesPage() {
  const credentialsJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Certificates — ${SITE_PROFILE.name}`,
    url: absoluteUrl("/certificates"),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: SITE_PROFILE.certifications.map((cert, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "EducationalOccupationalCredential",
          name: cert.title,
          credentialCategory: DISCIPLINE_MAP[cert.discipline].name,
          ...(cert.verifyUrl ? { url: cert.verifyUrl } : {}),
          recognizedBy: {
            "@type": "Organization",
            name: cert.issuer,
          },
        },
      })),
    },
  };

  return (
    <div className="relative z-10 flex min-h-dvh w-full flex-col justify-between overflow-x-hidden bg-transparent text-white lg:h-dvh lg:overflow-hidden">
      <JsonLd data={credentialsJsonLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Certificates", path: "/certificates" },
        ])}
      />

      <PortfolioHeader />

      <main
        id="main-content"
        className={`relative z-10 flex w-full flex-1 flex-col justify-between pt-2 pb-6 lg:min-h-0 lg:pt-0 lg:pb-8 ${PAGE_GUTTER_X}`}
      >
        <PageTransitionShell>
          <GeometricAccents
            compact
            className="right-0 lg:top-[4.25rem] xl:top-[4.75rem]"
          />
          <CertificatesClient items={SITE_PROFILE.certifications} />
        </PageTransitionShell>
        <BottomBar />
      </main>
    </div>
  );
}
