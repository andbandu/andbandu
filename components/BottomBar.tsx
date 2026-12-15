import { SITE_PROFILE } from "@/data/profile";
import { FloatingChatWidget } from "./FloatingChatWidget";
import { SectionScrollIndicator } from "./SectionScrollIndicator";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "./SocialIcons";

export function BottomBar({
  verticalSocials = false,
}: {
  verticalSocials?: boolean;
}) {
  return (
    <div className="relative z-10 flex flex-wrap items-end justify-between gap-6 pt-5 lg:pt-2">
      <div
        style={{ viewTransitionName: "site-socials" }}
        className="flex flex-wrap items-end gap-6 sm:gap-12 lg:gap-0"
      >
        <div
          aria-label="Social links"
          className={
            verticalSocials
              ? "flex flex-row gap-4 text-[#A3A3A3] lg:w-44 lg:shrink-0 lg:flex-col lg:gap-3.5 xl:w-52 xl:gap-4"
              : "flex items-center gap-4 text-[#A3A3A3] lg:w-44 lg:shrink-0 xl:w-52"
          }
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

      <div className="flex items-center gap-5 xl:gap-7">
        <SectionScrollIndicator />
        <FloatingChatWidget inline />
      </div>
    </div>
  );
}
