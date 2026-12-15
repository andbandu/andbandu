"use client";

import { MessageSquare, Send, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useState } from "react";
import { SITE_PROFILE } from "@/data/profile";
import { getNavigationTransitionTypes } from "@/lib/layout";

export function FloatingChatWidget({
  inline = false,
}: {
  inline?: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");

  useLayoutEffect(() => {
    return () => setOpen(false);
  }, []);

  const mailtoHref = `mailto:${SITE_PROFILE.email}?subject=${encodeURIComponent(
    "Quick message via andbandu.com"
  )}&body=${encodeURIComponent(
    note.trim() || "Hi Lakshitha, I'd like to connect regarding a project or role."
  )}`;

  return (
    <div
      style={{ viewTransitionName: inline ? "site-chat" : undefined }}
      className={
        inline
          ? "relative inline-flex flex-col items-end"
          : "fixed right-6 bottom-6 z-40 sm:right-10 sm:bottom-8"
      }
    >
      {open && (
        <div
          role="dialog"
          aria-label="Quick message"
          className="animate-panel-in absolute right-0 bottom-10 z-50 w-80 rounded-2xl border border-[#26262a] bg-[#0b0b0d] p-5 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-[#1e1e22] pb-3">
            <div className="flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#34D399]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-white">
                  {SITE_PROFILE.name}
                </p>
                <p className="text-[11px] text-[#A3A3A3]">
                  Based in {SITE_PROFILE.location} · Online
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat panel"
              className="rounded-md p-1 text-[#A3A3A3] transition-colors hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 space-y-3">
            <label htmlFor="quick-chat-note" className="sr-only">
              Write a message to Lakshitha
            </label>
            <textarea
              id="quick-chat-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Write a quick note about your web app, data platform, or role..."
              className="w-full rounded-xl border border-[#26262a] bg-[#050505] p-3 text-xs text-white placeholder:text-[#737373] focus:border-[#F04E4E] focus:outline-none"
            />
            <div className="flex items-center justify-between gap-2">
              <Link
                href="/contact"
                transitionTypes={getNavigationTransitionTypes(
                  pathname,
                  "/contact"
                )}
                onClick={() => setOpen(false)}
                className="text-xs text-[#A3A3A3] hover:text-white"
              >
                Full contact →
              </Link>
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#F04E4E] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#e03c3c]"
              >
                <span>Send Email</span>
                <Send className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="group inline-flex items-center gap-3 text-xs font-medium text-[#D4D4D4] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F04E4E] sm:text-sm xl:text-[15px]"
      >
        <span>Let&apos;s Chat</span>
        <span className="relative inline-flex items-center justify-center text-white">
          <MessageSquare className="h-5 w-5 fill-white text-white xl:h-6 xl:w-6" />
          <span
            className="animate-ping absolute -top-0.5 right-0 h-2.5 w-2.5 rounded-full bg-[#34D399]/70"
            aria-hidden="true"
          />
          <span
            className="absolute -top-0.5 right-0 h-2.5 w-2.5 rounded-full bg-[#34D399] ring-2 ring-black"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute top-[6px] flex gap-[2px] xl:top-[8px] xl:gap-[2.5px]"
            aria-hidden="true"
          >
            <span className="h-[2px] w-[2px] rounded-full bg-black xl:h-[2.5px] xl:w-[2.5px]" />
            <span className="h-[2px] w-[2px] rounded-full bg-black xl:h-[2.5px] xl:w-[2.5px]" />
            <span className="h-[2px] w-[2px] rounded-full bg-black xl:h-[2.5px] xl:w-[2.5px]" />
          </span>
        </span>
      </button>
    </div>
  );
}
