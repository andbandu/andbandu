import Link from "next/link";
import { SITE_PROFILE } from "@/data/profile";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "./SocialIcons";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#1e1e22] bg-[#050505]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-12 sm:flex-row sm:items-center sm:px-10 lg:px-14">
        <div className="space-y-1.5">
          <Link
            href="/"
            className="inline-flex items-end font-serif text-lg font-bold text-white"
          >
            <span>{SITE_PROFILE.shortName}</span>
            <span
              className="mb-1 ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#F04E4E]"
              aria-hidden="true"
            />
          </Link>
          <p className="text-xs text-[#737373]">
            © {SITE_PROFILE.copyrightYear} {SITE_PROFILE.name} ·{" "}
            {SITE_PROFILE.domain} · {SITE_PROFILE.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-[#A3A3A3]">
          <Link href="/projects" className="hover:text-white">
            Projects
          </Link>
          <Link href="/about" className="hover:text-white">
            About & Skills
          </Link>
          <Link href="/about#certifications" className="hover:text-white">
            Certifications
          </Link>
          <Link href="/contact" className="hover:text-white">
            Contact
          </Link>
          <a
            href={SITE_PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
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
        </nav>
      </div>
    </footer>
  );
}
