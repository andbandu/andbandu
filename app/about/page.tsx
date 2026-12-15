import type { Metadata } from "next";
import { CertificationsList } from "@/components/CertificationsList";
import { FloatingChatWidget } from "@/components/FloatingChatWidget";
import { JsonLd } from "@/components/JsonLd";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DISCIPLINES, SITE_PROFILE } from "@/data/profile";
import { absoluteUrl, buildBreadcrumbJsonLd, buildPersonJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About",
  description: `Background, experience, certifications, and stack of ${SITE_PROFILE.name} (${SITE_PROFILE.domain}).`,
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
    <div className="flex min-h-screen flex-col bg-[#050505] text-white">
      <JsonLd data={buildPersonJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PortfolioHeader />

      <main id="main-content" className="flex-1">
        <section className="mx-auto max-w-7xl px-6 pt-14 pb-28 sm:px-10 sm:pt-20 lg:px-14">
          <div className="space-y-6 border-b border-[#1e1e22] pb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F04E4E]">
              About · {SITE_PROFILE.location}
            </p>
            <h1 className="max-w-4xl font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {SITE_PROFILE.name}
            </h1>
            <div className="max-w-3xl space-y-4 text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
              {SITE_PROFILE.bioLong.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div id="experience" className="border-b border-[#1e1e22] py-16">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#737373]">
              Experience
            </h2>
            <div className="mt-8 divide-y divide-[#1e1e22]">
              {SITE_PROFILE.experience.map((item) => (
                <div
                  key={item.period}
                  className="grid gap-6 py-8 first:pt-0 last:pb-0 md:grid-cols-12"
                >
                  <div className="font-mono text-xs text-[#737373] md:col-span-3">
                    {item.period}
                  </div>
                  <div className="space-y-3 md:col-span-9">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-white">
                        {item.role}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#F04E4E]">
                        {item.scope}
                      </p>
                    </div>
                    <p className="text-base leading-relaxed text-[#d4d4d4]">
                      {item.summary}
                    </p>
                    <ul className="space-y-2 text-sm text-[#A3A3A3]">
                      {item.highlights.map((h) => (
                        <li key={h}>— {h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="certifications" className="border-b border-[#1e1e22] py-16">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#737373]">
              Certifications
            </h2>
            <div className="mt-8">
              <CertificationsList items={SITE_PROFILE.certifications} />
            </div>
          </div>

          <div className="pt-16">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#737373]">
              Capabilities & Stack
            </h2>
            <div className="mt-8 divide-y divide-[#1e1e22]">
              {DISCIPLINES.map((discipline) => (
                <div
                  key={discipline.id}
                  className="grid gap-6 py-8 first:pt-0 md:grid-cols-12"
                >
                  <div className="md:col-span-4">
                    <p className="font-mono text-xs text-[#F04E4E]">
                      {discipline.index}
                      {discipline.isPrimary ? " · Primary" : ""}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-bold text-white">
                      {discipline.name}
                    </h3>
                  </div>
                  <div className="space-y-3 md:col-span-8">
                    <p className="text-base leading-relaxed text-[#A3A3A3]">
                      {discipline.summary}
                    </p>
                    <p className="font-mono text-xs text-[#22D3EE]">
                      {discipline.stack.join(" · ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingChatWidget />
    </div>
  );
}
