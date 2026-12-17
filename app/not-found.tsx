import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BottomBar } from "@/components/BottomBar";
import { GeometricAccents } from "@/components/GeometricAccents";
import { PageTransitionShell } from "@/components/PageTransitionShell";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { PAGE_GUTTER_X } from "@/lib/layout";

export default function NotFound() {
  return (
    <div className="relative z-10 flex min-h-dvh w-full flex-col justify-between overflow-x-hidden bg-transparent text-white lg:h-dvh lg:overflow-hidden">
      <PortfolioHeader />

      <main
        id="main-content"
        className={`relative z-10 flex w-full flex-1 flex-col justify-between pt-2 pb-6 lg:pt-0 lg:pb-8 ${PAGE_GUTTER_X}`}
      >
        <PageTransitionShell className="relative flex flex-1 flex-col justify-between">
          <GeometricAccents compact />

          <div className="flex flex-1 flex-col justify-center space-y-5">
            <p className="font-mono text-xs text-[#F04E4E]">404</p>
            <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Page not <span className="text-[#F04E4E]">found</span>
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              This path does not exist or may have moved.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link
                href="/"
                transitionTypes={["scroll-up"]}
                className="inline-flex items-stretch overflow-hidden rounded-lg bg-[#F04E4E] text-xs font-medium text-white transition-all hover:scale-[1.03]"
              >
                <span className="flex items-center px-5 py-2.5">Return Home</span>
                <span className="flex items-center justify-center bg-white/15 px-3">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
              <Link
                href="/projects"
                transitionTypes={["scroll-down"]}
                className="border-b border-[#F04E4E] pb-0.5 text-xs font-medium text-[#F04E4E] hover:border-white hover:text-white"
              >
                Browse Projects
              </Link>
            </div>
          </div>
        </PageTransitionShell>

        <BottomBar />
      </main>
    </div>
  );
}
