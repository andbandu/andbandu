import { ArrowRight, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AboutTabsClient } from "@/components/AboutTabsClient";
import { BottomBar } from "@/components/BottomBar";
import { GeometricAccents } from "@/components/GeometricAccents";
import { JsonLd } from "@/components/JsonLd";
import { PageTransitionShell } from "@/components/PageTransitionShell";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { SITE_PROFILE } from "@/data/profile";
import { PAGE_GUTTER_X } from "@/lib/layout";
import { absoluteUrl, buildBreadcrumbJsonLd, buildPersonJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About",
  description: `Background, multi-disciplinary engineering stack, and experience of ${SITE_PROFILE.name} (${SITE_PROFILE.domain}).`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About — ${SITE_PROFILE.name}`,
    description: SITE_PROFILE.bioShort,
    url: absoluteUrl("/about"),
  },
};

export default function AboutPage() {
  return (
    <div className="relative z-10 flex min-h-dvh w-full flex-col justify-between overflow-x-hidden bg-transparent text-white lg:h-dvh lg:overflow-hidden">
      <JsonLd data={buildPersonJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PortfolioHeader />

      <main
        id="main-content"
        className={`relative z-10 flex w-full flex-1 flex-col justify-between pt-2 pb-6 lg:min-h-0 lg:pt-0 lg:pb-8 ${PAGE_GUTTER_X}`}
      >
        <PageTransitionShell>
          <GeometricAccents compact />

          <div className="grid flex-1 grid-cols-1 items-center gap-10 py-4 lg:min-h-0 lg:grid-cols-12 lg:gap-12 lg:py-0">
            {/* Left Bio Summary */}
            <div className="space-y-5 lg:col-span-5">
              <p className="text-xs font-medium tracking-wide text-[#F04E4E]">
                About · {SITE_PROFILE.location}
              </p>

              <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
                About{" "}
                <span className="text-[#F04E4E]">{SITE_PROFILE.shortName}</span>
              </h1>

              <div className="space-y-3 text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
                {SITE_PROFILE.bioLong.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href={SITE_PROFILE.cvUrl}
                  download="Lakshitha_sahabandu_cv.pdf"
                  className="inline-flex items-stretch overflow-hidden rounded-lg bg-[#F04E4E] text-xs font-medium text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(240,78,78,0.45)]"
                >
                  <span className="flex items-center px-5 py-2.5">
                    Download CV
                  </span>
                  <span className="flex items-center justify-center bg-white/15 px-3">
                    <Download className="h-3.5 w-3.5" />
                  </span>
                </a>

                <Link
                  href="/certificates"
                  transitionTypes={["scroll-up"]}
                  className="inline-flex items-center gap-1.5 border-b border-[#F04E4E] pb-0.5 text-xs font-medium text-[#F04E4E] transition-colors hover:border-white hover:text-white"
                >
                  <span>Certificates</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Interactive Skills & Experience Panel */}
            <div className="lg:col-span-7">
              <AboutTabsClient />
            </div>
          </div>
        </PageTransitionShell>

        <BottomBar />
      </main>
    </div>
  );
}
