"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ExternalLink,
  Image as ImageIcon,
} from "lucide-react";
import { SiGithub } from "react-icons/si";

import { Button } from "@/components/ui/button";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const actionButtonClasses =
  "inline-flex h-8 items-center gap-1 rounded-full px-3 text-[11px] font-medium sm:text-xs";

export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-[0_18px_38px_-22px_rgba(24,24,27,0.25)] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className
      )}
    >
      {/* Screenshot */}
      <div className="relative aspect-[16/9] overflow-hidden bg-zinc-100">
        {imageFailed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-zinc-100 text-zinc-400">
            <ImageIcon aria-hidden="true" className="size-8" />
            <span className="text-[11px] font-medium uppercase tracking-widest">
              {project.name}
            </span>
          </div>
        ) : (
          <Image
            src={project.image}
            alt={`${project.name} project screenshot`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center gap-2.5">
          <span className="text-[11px] font-semibold tracking-[0.16em] text-blue-600">
            {project.number}
          </span>
          <span aria-hidden="true" className="h-px w-6 bg-zinc-200" />
        </div>

        <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-950">
          {project.name}
        </h3>

        <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-600">
          {project.description}
        </p>

        {project.technologies.length > 0 ? (
          <ul
            aria-label={`${project.name} technologies`}
            className="mt-3 flex flex-wrap gap-1.5"
          >
            {project.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium leading-4 text-zinc-600"
              >
                {technology}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
          {project.githubUrl ? (
            <Button
              render={
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} GitHub repository`}
                />
              }
              nativeButton={false}
              variant="outline"
              className={cn(
                actionButtonClasses,
                "border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50"
              )}
            >
              <SiGithub aria-hidden="true" className="size-3.5" />
              GitHub
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              disabled
              title="GitHub link coming soon"
              className={cn(
                actionButtonClasses,
                "border-zinc-200 bg-white text-zinc-800"
              )}
            >
              <SiGithub aria-hidden="true" className="size-3.5" />
              GitHub
            </Button>
          )}

          {project.liveUrl ? (
            <Button
              render={
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} live demo`}
                />
              }
              nativeButton={false}
              className={cn(
                actionButtonClasses,
                "bg-zinc-900 text-white hover:bg-zinc-800"
              )}
            >
              <ExternalLink aria-hidden="true" className="size-3.5" />
              Live Demo
            </Button>
          ) : (
            <Button
              type="button"
              disabled
              title="Live demo link coming soon"
              className={cn(
                actionButtonClasses,
                "bg-zinc-900 text-white"
              )}
            >
              <ExternalLink aria-hidden="true" className="size-3.5" />
              Live Demo
            </Button>
          )}

          {project.detailsUrl ? (
            <a
              href={project.detailsUrl}
              className="inline-flex items-center gap-0.5 px-1 text-[11px] font-medium text-zinc-500 transition-colors hover:text-zinc-900 sm:text-xs"
            >
              View Details
              <ArrowUpRight aria-hidden="true" className="size-3" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
