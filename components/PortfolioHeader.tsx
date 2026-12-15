"use client";

import { ArrowRight, Download, Mail, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useLayoutEffect, useState } from "react";
import { SITE_PROFILE } from "@/data/profile";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "./SocialIcons";

const DRAWER_LINKS = [
  { href: "/", label: "Home", index: "01" },
  { href: "/projects", label: "Projects", index: "02" },
  { href: "/about", label: "About & Skills", index: "03" },
  { href: "/about#certifications", label: "Certifications", index: "04" },
  { href: "/contact", label: "Contact", index: "05" },
] as const;

export function PortfolioHeader({ fullWidth = false }: { fullWidth?: boolean }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const containerClass = fullWidth
    ? "w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24"
    : "mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-16";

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

  return (
    <>
      <header className="relative z-30 w-full shrink-0">
        <div
          className={`flex items-center justify-between ${
            fullWidth ? "h-16 sm:h-20 xl:h-24" : "h-16 sm:h-20"
          } ${containerClass}`}
        >
          <div className="flex items-center gap-6 sm:gap-12 lg:gap-16">
            <Link
              href="/"
              className={`group relative inline-flex items-baseline font-serif font-bold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F04E4E] ${
                fullWidth
                  ? "text-xl sm:text-2xl lg:text-[26px] xl:text-3xl"
                  : "text-xl sm:text-2xl"
              }`}
            >
              <span>{SITE_PROFILE.shortName}</span>
              <span
                className={`ml-0.5 inline-block translate-y-1 rounded-full bg-[#F04E4E] transition-transform group-hover:scale-125 ${
                  fullWidth ? "h-1.5 w-1.5 xl:h-2 xl:w-2" : "h-1.5 w-1.5"
                }`}
                aria-hidden="true"
              />
            </Link>

            <a
              href={`mailto:${SITE_PROFILE.email}`}
              className={`tracking-wide text-[#D4D4D4] transition-colors hover:text-white ${
                fullWidth ? "text-[11px] sm:text-xs xl:text-sm" : "text-[11px] sm:text-xs"
              }`}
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
            <span
              className={`block h-[1.5px] bg-white transition-all group-hover:bg-[#F04E4E] ${
                fullWidth ? "w-7 xl:w-8" : "w-7"
              }`}
            />
            <span
              className={`block h-[1.5px] bg-white transition-all group-hover:bg-[#F04E4E] ${
                fullWidth
                  ? "w-5 group-hover:w-7 xl:w-5.5 xl:group-hover:w-8"
                  : "w-5 group-hover:w-7"
              }`}
            />
            <span
              className={`block h-[1.5px] bg-white transition-all group-hover:bg-[#F04E4E] ${
                fullWidth
                  ? "w-3 group-hover:w-7 xl:w-3.5 xl:group-hover:w-8"
                  : "w-3 group-hover:w-7"
              }`}
            />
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
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/98 px-6 py-6 backdrop-blur-md sm:px-10 lg:px-16"
        >
          <div className={`flex w-full items-center justify-between ${fullWidth ? "" : "mx-auto max-w-[1360px]"}`}>
            <Link
              href="/"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex items-baseline font-serif text-xl font-bold tracking-tight text-white sm:text-2xl"
            >
              <span>{SITE_PROFILE.shortName}</span>
              <span
                className="ml-0.5 inline-block h-1.5 w-1.5 translate-y-1 rounded-full bg-[#F04E4E]"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#26262a] text-[#A3A3A3] transition-colors hover:border-[#F04E4E] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav
            aria-label="Drawer navigation"
            className="mx-auto w-full max-w-4xl py-8"
          >
            <ul className="divide-y divide-[#1e1e22]">
              {DRAWER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="group flex items-center justify-between py-5 transition-colors sm:py-6"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-xs text-[#737373] transition-colors group-hover:text-[#F04E4E]">
                        {item.index}
                      </span>
                      <span className="font-serif text-3xl font-bold tracking-tight text-white transition-colors group-hover:text-[#F04E4E] sm:text-5xl">
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight className="h-5 w-5 text-[#737373] transition-transform group-hover:translate-x-1.5 group-hover:text-[#F04E4E]" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={`flex w-full flex-col justify-between gap-6 border-t border-[#1e1e22] pt-6 text-sm text-[#A3A3A3] sm:flex-row sm:items-center ${fullWidth ? "" : "mx-auto max-w-[1360px]"}`}>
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

            <div className="flex items-center gap-5">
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
