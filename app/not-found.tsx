import Link from "next/link";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#050505] text-white">
      <PortfolioHeader />
      <main id="main-content" className="mx-auto flex max-w-3xl flex-1 flex-col justify-center px-6 py-24">
        <p className="font-mono text-xs text-[#F04E4E]">404</p>
        <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-white">
          Page not found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#A3A3A3]">
          This path does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap gap-6 text-sm">
          <Link
            href="/"
            className="font-medium text-[#F04E4E] underline underline-offset-4 hover:text-white"
          >
            Return home
          </Link>
          <Link
            href="/projects"
            className="text-[#A3A3A3] hover:text-white"
          >
            Browse projects
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
