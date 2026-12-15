import { Award, ExternalLink } from "lucide-react";
import Link from "next/link";
import { DISCIPLINE_MAP, type CertificationItem } from "@/data/profile";

export function CertificationsList({
  items,
}: {
  items: readonly CertificationItem[];
}) {
  return (
    <ul className="divide-y divide-[#1e1e22] border-y border-[#1e1e22]">
      {items.map((cert) => {
        const discipline = DISCIPLINE_MAP[cert.discipline];
        return (
          <li
            key={`${cert.issuer}-${cert.title}`}
            className="grid items-baseline gap-2 py-6 md:grid-cols-12 md:gap-6"
          >
            <span className="font-mono text-xs tabular-nums text-[#737373] md:col-span-2">
              {cert.year}
            </span>

            <div className="flex items-start gap-3 md:col-span-6">
              <Award className="mt-1 h-4 w-4 shrink-0 text-[#F04E4E]" />
              <div>
                <h3 className="text-base font-medium tracking-tight text-white sm:text-lg">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-[#A3A3A3]">
                  {cert.issuer}
                  {cert.credentialId ? (
                    <span className="ml-2 font-mono text-xs text-[#737373]">
                      · ID {cert.credentialId}
                    </span>
                  ) : null}
                </p>
              </div>
            </div>

            <div className="md:col-span-3">
              <Link
                href={`/projects?discipline=${cert.discipline}`}
                className="font-mono text-xs text-[#22D3EE] transition-colors hover:underline"
              >
                {discipline.name}
              </Link>
            </div>

            <div className="md:col-span-1 md:text-right">
              {cert.verifyUrl ? (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#A3A3A3] transition-colors hover:text-white"
                >
                  <span>Verify</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <span className="font-mono text-xs text-[#737373]">
                  Verified
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
