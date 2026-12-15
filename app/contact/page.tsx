import type { Metadata } from "next";
import { ContactBriefBuilder } from "@/components/ContactBriefBuilder";
import { FloatingChatWidget } from "@/components/FloatingChatWidget";
import { JsonLd } from "@/components/JsonLd";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_PROFILE } from "@/data/profile";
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
    <div className="flex min-h-screen flex-col bg-[#050505] text-white">
      <JsonLd data={contactJsonLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <PortfolioHeader />

      <main id="main-content" className="flex-1">
        <section className="mx-auto max-w-7xl px-6 pt-14 pb-28 sm:px-10 sm:pt-20 lg:px-14">
          <div className="border-b border-[#1e1e22] pb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F04E4E]">
              Contact · {SITE_PROFILE.domain}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Get in touch
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
              {SITE_PROFILE.availability}.
            </p>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <dl className="space-y-6 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                    Email
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={`mailto:${SITE_PROFILE.email}`}
                      className="font-medium text-[#F04E4E] hover:underline"
                    >
                      {SITE_PROFILE.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                    Location
                  </dt>
                  <dd className="mt-1.5 text-[#d4d4d4]">
                    {SITE_PROFILE.location}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                    GitHub
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={SITE_PROFILE.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A3A3A3] hover:text-white"
                    >
                      github.com/andbandu ↗
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                    LinkedIn
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={SITE_PROFILE.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#A3A3A3] hover:text-white"
                    >
                      linkedin.com/in/lakshitha-sahabandu ↗
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <ContactBriefBuilder />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingChatWidget />
    </div>
  );
}
