"use client";

import { ArrowRight, Download, Mail, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import { SITE_PROFILE } from "@/data/profile";
import {
  getNavigationTransitionTypes,
  PAGE_GUTTER_X,
  SITE_SECTIONS,
} from "@/lib/layout";
import {
  BuyMeACoffeeIcon,
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from "./SocialIcons";

export function PortfolioHeader({ fullWidth = true }: { fullWidth?: boolean }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useLayoutEffect(() => {
    return () => setDrawerOpen(false);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setDrawerOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const containerClass = fullWidth
    ? `w-full ${PAGE_GUTTER_X}`
    : "mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-16";

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        className="relative z-30 w-full shrink-0"
      >
        <div
          className={`flex h-16 items-center justify-between sm:h-20 xl:h-24 ${containerClass}`}
        >
          <div className="flex items-center gap-6 sm:gap-12 lg:gap-0">
            <div className="lg:w-44 lg:shrink-0 xl:w-52">
              <Link
                href="/"
                transitionTypes={getNavigationTransitionTypes(pathname, "/")}
                className="group relative inline-flex items-baseline font-serif text-xl font-bold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F04E4E] sm:text-2xl lg:text-[26px] xl:text-3xl"
              >
                <span>{SITE_PROFILE.shortName}</span>
                <span
                  className="ml-0.5 inline-block h-1.5 w-1.5 translate-y-1 rounded-full bg-[#F04E4E] transition-transform group-hover:scale-125 xl:h-2 xl:w-2"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <a
              href={`mailto:${SITE_PROFILE.email}`}
              className="text-[11px] tracking-wide text-[#D4D4D4] transition-colors hover:text-white sm:text-xs xl:text-sm"
            >
              {SITE_PROFILE.email}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="navigation-drawer"
            aria-label="Open navigation menu"
            className="group flex h-11 w-11 flex-col items-end justify-center gap-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F04E4E]"
          >
            <span className="block h-[1.5px] w-7 bg-white transition-all group-hover:bg-[#F04E4E] xl:w-8" />
            <span className="block h-[1.5px] w-5 bg-white transition-all group-hover:w-7 group-hover:bg-[#F04E4E] xl:w-5.5 xl:group-hover:w-8" />
            <span className="block h-[1.5px] w-3 bg-white transition-all group-hover:w-7 group-hover:bg-[#F04E4E] xl:w-3.5 xl:group-hover:w-8" />
          </button>
        </div>
      </header>

      {/* Full-screen Navigation Drawer Overlay */}
      {drawerOpen && (
        <div
          id="navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className={`animate-drawer-in fixed inset-0 z-50 flex flex-col justify-between bg-black/98 pb-6 backdrop-blur-md sm:pb-8 xl:pb-10 ${PAGE_GUTTER_X}`}
        >
          <div className="flex h-16 w-full shrink-0 items-center justify-between sm:h-20 xl:h-24">
            <Link
              href="/"
              transitionTypes={getNavigationTransitionTypes(pathname, "/")}
              onClick={() => setDrawerOpen(false)}
              className="inline-flex items-baseline font-serif text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-[26px] xl:text-3xl"
            >
              <span>{SITE_PROFILE.shortName}</span>
              <span
                className="ml-0.5 inline-block h-1.5 w-1.5 translate-y-1 rounded-full bg-[#F04E4E] xl:h-2 xl:w-2"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#26262a] text-[#A3A3A3] transition-colors hover:border-[#F04E4E] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Drawer navigation" className="w-full py-6">
            <ul className="divide-y divide-[#1e1e22]">
              {SITE_SECTIONS.map((item, idx) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);
                return (
                  <li
                    key={item.href}
                    style={{ animationDelay: `${idx * 45}ms` }}
                    className="animate-panel-in"
                  >
                    <Link
                      href={item.href}
                      transitionTypes={getNavigationTransitionTypes(
                        pathname,
                        item.href
                      )}
                      onClick={() => setDrawerOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-center justify-between py-4 transition-colors sm:py-5"
                    >
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`font-mono text-xs transition-colors ${
                            active
                              ? "text-[#F04E4E]"
                              : "text-[#737373] group-hover:text-[#F04E4E]"
                          }`}
                        >
                          {item.index}
                        </span>
                        <span
                          className={`font-serif text-3xl font-bold tracking-tight transition-colors sm:text-5xl ${
                            active
                              ? "text-[#F04E4E]"
                              : "text-white group-hover:text-[#F04E4E]"
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      <ArrowRight
                        className={`h-5 w-5 transition-transform group-hover:translate-x-1.5 ${
                          active
                            ? "text-[#F04E4E]"
                            : "text-[#737373] group-hover:text-[#F04E4E]"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex w-full flex-col justify-between gap-6 border-t border-[#1e1e22] pt-6 text-sm text-[#A3A3A3] sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={`mailto:${SITE_PROFILE.email}`}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#F04E4E]" />
                <span>{SITE_PROFILE.email}</span>
              </a>
              <a
                href={SITE_PROFILE.cvUrl}
                download="Lakshitha_sahabandu_cv.pdf"
                className="inline-flex items-center gap-2 text-[#F04E4E] hover:underline"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href={SITE_PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
                <span>github.com/andbandu</span>
              </a>
              <a
                href={SITE_PROFILE.socials.buyMeACoffee}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#FBBF24]"
              >
                <BuyMeACoffeeIcon className="h-4 w-4 text-[#FBBF24]" />
                <span>Buy me a coffee</span>
              </a>
              <a
                href={SITE_PROFILE.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="hover:text-[#F04E4E]"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_PROFILE.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="hover:text-white"
              >
                <TwitterIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
