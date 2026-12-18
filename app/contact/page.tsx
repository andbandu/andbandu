import { Download, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { BottomBar } from "@/components/BottomBar";
import { ContactBriefBuilder } from "@/components/ContactBriefBuilder";
import { GeometricAccents } from "@/components/GeometricAccents";
import { JsonLd } from "@/components/JsonLd";
import { PageTransitionShell } from "@/components/PageTransitionShell";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { BuyMeACoffeeIcon, YoutubeIcon } from "@/components/SocialIcons";
import { SITE_PROFILE } from "@/data/profile";
import { PAGE_GUTTER_X } from "@/lib/layout";
import { absoluteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact",
  description: `Connect with ${SITE_PROFILE.name} (${SITE_PROFILE.domain}) for full stack software engineering, data systems, DevOps, or equity tooling.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact — ${SITE_PROFILE.name}`,
    description: SITE_PROFILE.availability,
    url: absoluteUrl("/contact"),
  },
};

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact — ${SITE_PROFILE.name}`,
    url: absoluteUrl("/contact"),
    mainEntity: {
      "@type": "Person",
      name: SITE_PROFILE.name,
      email: `mailto:${SITE_PROFILE.email}`,
      url: SITE_PROFILE.url,
    },
  };

  return (
    <div className="relative z-10 flex min-h-dvh w-full flex-col justify-between overflow-x-hidden bg-transparent text-white lg:h-dvh lg:overflow-hidden">
      <JsonLd data={contactJsonLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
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
          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#F04E4E]">
              Contact · {SITE_PROFILE.domain}
            </p>
            <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Let&apos;s <span className="text-[#F04E4E]">Connect</span>
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              {SITE_PROFILE.availability}.
            </p>

            <dl className="space-y-4 pt-2 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-[#F04E4E]" />
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                    Email
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${SITE_PROFILE.email}`}
                      className="font-medium text-white hover:text-[#F04E4E]"
                    >
                      {SITE_PROFILE.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#22D3EE]" />
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                    Location
                  </dt>
                  <dd className="mt-0.5 text-[#d4d4d4]">
                    {SITE_PROFILE.location}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href={SITE_PROFILE.cvUrl}
                download="Lakshitha_sahabandu_cv.pdf"
                className="inline-flex items-center gap-2 border-b border-[#F04E4E] pb-1 text-xs font-medium text-[#F04E4E] transition-colors hover:border-white hover:text-white"
              >
                <span>Download CV</span>
                <Download className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_PROFILE.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-[#26262a] pb-1 text-xs font-medium text-[#D4D4D4] transition-colors hover:border-[#F04E4E] hover:text-white"
              >
                <YoutubeIcon className="h-3.5 w-3.5 text-[#F04E4E]" />
                <span>YouTube (@andbandu)</span>
              </a>
              <a
                href={SITE_PROFILE.socials.buyMeACoffee}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-[#26262a] pb-1 text-xs font-medium text-[#D4D4D4] transition-colors hover:border-[#FBBF24] hover:text-[#FBBF24]"
              >
                <BuyMeACoffeeIcon className="h-3.5 w-3.5 text-[#FBBF24]" />
                <span>Buy me a coffee</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactBriefBuilder />
          </div>
          </div>
        </PageTransitionShell>

        <BottomBar />
      </main>
    </div>
  );
}
