"use client";

import { ArrowRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { DISCIPLINES, SITE_PROFILE, type DisciplineId } from "@/data/profile";

const ENGAGEMENT_SCOPES = [
  "Full Stack Software Engineering Role",
  "Web App / Backend Architecture Build",
  "Data Engineering & Analytics",
  "DevOps / Cloud Reliability",
  "Equity Research Tooling",
] as const;

export function ContactBriefBuilder() {
  const [selectedDisciplines, setSelectedDisciplines] = useState<DisciplineId[]>([
    "software-engineering",
  ]);
  const [scope, setScope] = useState<string>(ENGAGEMENT_SCOPES[0]);
  const [senderName, setSenderName] = useState("");
  const [senderOrg, setSenderOrg] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  function toggleDiscipline(id: DisciplineId) {
    setSelectedDisciplines((prev) => {
      if (prev.includes(id)) {
        return prev.length === 1 ? prev : prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  }

  const disciplineNames = DISCIPLINES.filter((d) =>
    selectedDisciplines.includes(d.id)
  )
    .map((d) => d.name)
    .join(", ");

  const subject = `[andbandu.com] ${scope}`;
  const formattedBody = [
    `Scope: ${scope}`,
    `Areas: ${disciplineNames}`,
    senderName ? `From: ${senderName}${senderOrg ? ` (${senderOrg})` : ""}` : null,
    "",
    message || "Hi Lakshitha, reaching out to discuss working together.",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const mailtoHref = `mailto:${SITE_PROFILE.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(formattedBody)}`;

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(
        `To: ${SITE_PROFILE.email}\nSubject: ${subject}\n\n${formattedBody}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-4 rounded-2xl border border-[#1e1e22] bg-[#0a0a0c] p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-serif text-xl font-bold text-white sm:text-2xl">
          Send a note
        </h2>
        <span className="font-mono text-[11px] text-[#737373]">
          to {SITE_PROFILE.email}
        </span>
      </div>

      <div className="space-y-3.5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
            Focus area
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {DISCIPLINES.map((discipline) => {
              const active = selectedDisciplines.includes(discipline.id);
              return (
                <button
                  key={discipline.id}
                  type="button"
                  onClick={() => toggleDiscipline(discipline.id)}
                  aria-pressed={active}
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-[#F04E4E] bg-[#F04E4E] text-white"
                      : "border-[#26262a] bg-black text-[#A3A3A3] hover:border-[#404048] hover:text-white"
                  }`}
                >
                  {discipline.shortName}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor="engagement-scope"
              className="block font-mono text-[11px] text-[#737373]"
            >
              Topic
            </label>
            <select
              id="engagement-scope"
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#26262a] bg-black px-3 py-2 text-xs text-white focus:border-[#F04E4E] focus:outline-none"
            >
              {ENGAGEMENT_SCOPES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="sender-name"
              className="block font-mono text-[11px] text-[#737373]"
            >
              Name
            </label>
            <input
              id="sender-name"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Your name"
              className="mt-1 w-full rounded-lg border border-[#26262a] bg-black px-3 py-2 text-xs text-white placeholder:text-[#737373] focus:border-[#F04E4E] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="sender-org"
              className="block font-mono text-[11px] text-[#737373]"
            >
              Organization
            </label>
            <input
              id="sender-org"
              type="text"
              value={senderOrg}
              onChange={(e) => setSenderOrg(e.target.value)}
              placeholder="Optional"
              className="mt-1 w-full rounded-lg border border-[#26262a] bg-black px-3 py-2 text-xs text-white placeholder:text-[#737373] focus:border-[#F04E4E] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="brief-message"
            className="block font-mono text-[11px] text-[#737373]"
          >
            Message
          </label>
          <textarea
            id="brief-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share details on the web app, system architecture, or role..."
            className="mt-1 w-full rounded-lg border border-[#26262a] bg-black px-3 py-2 text-xs text-white placeholder:text-[#737373] focus:border-[#F04E4E] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={mailtoHref}
            className="inline-flex items-stretch overflow-hidden rounded-lg bg-[#F04E4E] text-xs font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(240,78,78,0.4)]"
          >
            <span className="flex items-center px-5 py-2.5">
              Open Email Draft
            </span>
            <span className="flex items-center justify-center bg-white/15 px-3">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </a>
          <button
            type="button"
            onClick={copyBrief}
            className="inline-flex items-center gap-2 rounded-lg border border-[#26262a] bg-black px-4 py-2.5 font-mono text-xs text-[#d4d4d4] transition-colors hover:border-[#F04E4E] hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#34D399]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Text</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
