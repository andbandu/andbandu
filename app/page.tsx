import { ArrowRight, Download } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FloatingChatWidget } from "@/components/FloatingChatWidget";
import { JsonLd } from "@/components/JsonLd";
import { PortfolioHeader } from "@/components/PortfolioHeader";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/SocialIcons";
import { SITE_PROFILE } from "@/data/profile";
import { buildPersonJsonLd, buildWebsiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `${SITE_PROFILE.name} — ${SITE_PROFILE.roleTagline}`,
  description: SITE_PROFILE.bioShort,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col justify-between overflow-x-hidden bg-black text-white lg:h-dvh lg:overflow-hidden">
      <JsonLd data={buildPersonJsonLd()} />
      <JsonLd data={buildWebsiteJsonLd()} />

      <PortfolioHeader fullWidth />

      <main
        id="main-content"
        className="relative z-10 flex w-full flex-1 flex-col justify-between px-5 pt-2 pb-6 sm:px-8 md:px-12 lg:px-16 lg:pt-0 lg:pb-10 xl:px-20 2xl:px-24"
      >
        {/* Upper-Right Abstract Geometric Decorations */}
        <div
          className="pointer-events-none absolute top-4 right-12 z-20 hidden lg:top-6 lg:right-16 lg:block xl:top-8 xl:right-24 2xl:right-32"
          aria-hidden="true"
        >
          <div className="relative h-14 w-14 rounded-full border-2 border-[#22D3EE] xl:h-16 xl:w-16 2xl:h-[72px] 2xl:w-[72px]">
            <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full border-2 border-[#F04E4E] xl:h-6 xl:w-6" />
          </div>
          <span className="mt-8 ml-20 block h-6 w-6 rounded-full bg-[#22D3EE] xl:mt-9 xl:ml-24 xl:h-7 xl:w-7" />
        </div>

        {/* Center Chiaroscuro Portrait — Large Full-Screen Responsive Integration */}
        <div className="pointer-events-none relative mx-auto -mt-8 flex w-full max-w-[460px] justify-center sm:-mt-10 sm:max-w-[560px] md:max-w-[620px] lg:absolute lg:inset-x-0 lg:top-0 lg:bottom-0 lg:z-0 lg:mt-0 lg:max-w-none lg:items-end">
          <div
            className="relative aspect-[5/4] w-full sm:aspect-[4/3] lg:h-[114dvh] lg:w-[min(152dvh,96vw)] lg:max-w-[1680px] lg:-translate-x-4 xl:-translate-x-6 2xl:max-w-[1900px]"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 74% 90% at 48% 62%, black 58%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 74% 90% at 48% 62%, black 58%, transparent 100%)",
            }}
          >
            <Image
              src={SITE_PROFILE.portrait}
              alt={`${SITE_PROFILE.name} — ${SITE_PROFILE.roleTagline}`}
              fill
              preload
              fetchPriority="high"
              quality={100}
              sizes="(max-width: 640px) 460px, (max-width: 1024px) 620px, 1900px"
              className="scale-[1.18] object-cover object-[50%_22%] lg:scale-100 lg:object-contain lg:object-bottom"
            />
            {/* Seamless #000000 edge feathering on all sides */}
            <div
              className="absolute inset-0 shadow-[inset_0_0_40px_12px_#000000]"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black via-black/50 to-transparent lg:h-16"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-black to-transparent lg:h-16"
              aria-hidden="true"
            />
            <div
              className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-black to-transparent lg:w-20"
              aria-hidden="true"
            />
            <div
              className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent lg:w-24"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Full-Width 3-Column Responsive Content Grid */}
        <div className="relative z-10 grid flex-1 grid-cols-1 items-center gap-8 py-4 sm:py-6 md:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-6 lg:py-0">
          {/* Left Column */}
          <div className="space-y-4 sm:space-y-5 lg:col-span-5 xl:col-span-4">
            <div className="font-serif text-[2.45rem] font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[2.95rem] xl:text-[3.65rem] 2xl:text-[4.25rem]">
              <p>Hi,</p>
              <h1>
                <span className="whitespace-nowrap">
                  I&apos;m <span className="text-[#F04E4E]">Lakshitha</span>
                </span>
                <br />
                <span className="text-[#F04E4E]">Sahabandu</span>
              </h1>
            </div>

            <p className="text-base font-normal tracking-wide text-white sm:text-lg lg:text-xl xl:text-[22px] 2xl:text-2xl">
              {SITE_PROFILE.roleTagline}
            </p>

            <div className="pt-3 sm:pt-4">
              <Link
                href="/contact"
                className="inline-flex items-stretch overflow-hidden rounded-lg bg-[#F04E4E] text-xs font-medium text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_28px_rgba(240,78,78,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F04E4E] sm:text-sm xl:text-[15px]"
              >
                <span className="flex items-center px-6 py-3 sm:px-7 sm:py-3.5 xl:px-8 xl:py-4">
                  Hire Me
                </span>
                <span className="flex items-center justify-center bg-white/15 px-4 xl:px-4.5">
                  <ArrowRight className="h-4 w-4 xl:h-[18px] xl:w-[18px]" />
                </span>
              </Link>
            </div>
          </div>

          {/* Center Spacer Column Over Portrait on Desktop */}
          <div className="hidden lg:col-span-3 lg:block xl:col-span-4" />

          {/* Right Column */}
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <div className="space-y-3.5 sm:space-y-4 lg:max-w-[330px] xl:max-w-[370px] 2xl:max-w-[420px]">
              <p className="text-xs font-medium tracking-wide text-[#F04E4E] sm:text-sm xl:text-[15px]">
                Expert on
              </p>

              <h2 className="text-xl font-semibold leading-[1.3] text-white sm:text-2xl lg:text-[23px] xl:text-[27px] 2xl:text-[31px]">
                Based in {SITE_PROFILE.location}
                <br />
                I&apos;m a Full Stack
                <br />
                Software Engineer.
              </h2>

              <p className="max-w-[320px] text-sm leading-relaxed text-[#A3A3A3] xl:max-w-[360px] xl:text-[15px] 2xl:max-w-[400px] 2xl:text-base">
                {SITE_PROFILE.heroBio}
              </p>

              <div className="pt-2">
                <a
                  href={SITE_PROFILE.cvUrl}
                  download="Lakshitha_sahabandu_cv.pdf"
                  className="inline-flex items-center gap-2 border-b border-[#F04E4E] pb-1.5 text-xs font-medium text-[#F04E4E] transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F04E4E] sm:text-sm xl:text-[15px]"
                >
                  <span>Download CV</span>
                  <Download className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Left Socials + GitHub, Right Let's Chat */}
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-6 pt-6 lg:pt-0">
          <div className="flex flex-wrap items-end gap-6 sm:gap-12 lg:gap-20 xl:gap-28">
            <div
              aria-label="Social links"
              className="flex flex-row gap-4 text-[#A3A3A3] lg:flex-col lg:gap-3.5 xl:gap-4"
            >
              <a
                href={SITE_PROFILE.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition-colors hover:text-white"
              >
                <FacebookIcon className="h-[18px] w-[18px] xl:h-5 xl:w-5" />
              </a>
              <a
                href={SITE_PROFILE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-white"
              >
                <InstagramIcon className="h-[18px] w-[18px] xl:h-5 xl:w-5" />
              </a>
              <a
                href={SITE_PROFILE.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="transition-colors hover:text-white"
              >
                <TwitterIcon className="h-[18px] w-[18px] xl:h-5 xl:w-5" />
              </a>
              <a
                href={SITE_PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition-colors hover:text-white"
              >
                <LinkedinIcon className="h-[18px] w-[18px] xl:h-5 xl:w-5" />
              </a>
            </div>

            <a
              href={SITE_PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-xs text-[#D4D4D4] transition-colors hover:text-white sm:text-sm xl:text-[15px]"
            >
              <GithubIcon className="h-5 w-5 text-white xl:h-6 xl:w-6" />
              <span>github.com/andbandu</span>
            </a>
          </div>

          <FloatingChatWidget inline />
        </div>
      </main>
    </div>
  );
}
