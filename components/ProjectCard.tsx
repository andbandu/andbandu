import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DISCIPLINE_MAP } from "@/data/profile";
import type { Project } from "@/data/projects";

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const primary = DISCIPLINE_MAP[project.primaryDiscipline];

  return (
    <article className="group flex flex-col">
      <Link
        href={`/projects/${project.slug}`}
        className="block overflow-hidden rounded-xl border border-[#1e1e22] bg-[#0b0b0d] transition-colors group-hover:border-[#2e2e35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F04E4E]"
      >
        {project.image ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121216]">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              priority={priority}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#121216] font-mono text-xs text-[#737373]">
            {project.code}
          </div>
        )}
      </Link>

      <div className="mt-5 space-y-2.5">
        <div className="flex items-center justify-between gap-3 font-mono text-xs text-[#737373]">
          <span className="text-[#F04E4E]">{primary.name}</span>
          <span className="tabular-nums">{project.year}</span>
        </div>

        <h3 className="font-serif text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-[#F04E4E]">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="line-clamp-2 text-sm leading-relaxed text-[#A3A3A3]">
          {project.subtitle}
        </p>

        <div className="flex items-center justify-between pt-2 text-xs">
          <span className="font-mono text-[#737373]">
            {project.stack.slice(0, 3).join(" · ")}
          </span>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-medium text-[#22D3EE] transition-transform group-hover:translate-x-0.5"
          >
            <span>Case study</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
