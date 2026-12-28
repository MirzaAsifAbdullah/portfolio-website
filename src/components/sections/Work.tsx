import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

export function Work({ className }: { className?: string }) {
  return (
    <section
      id="work"
      aria-label="Projects"
      className={cn(
        "relative isolate overflow-hidden border-b border-zinc-200/70 bg-white py-20 sm:py-24 lg:py-28",
        className
      )}
    >
      {/* Subtle background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-16 size-80 rounded-full bg-emerald-100/45 blur-3xl" />
        <div className="absolute -right-24 bottom-16 size-80 rounded-full bg-sky-100/45 blur-3xl" />
        <div className="absolute right-[10%] top-20 size-40 rounded-full border border-sky-100/80" />
        <div className="absolute left-[8%] bottom-24 size-52 rounded-full border border-emerald-100/70" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl animate-in fade-in text-center fill-mode-both duration-700 slide-in-from-bottom-3 motion-reduce:animate-none">
          <p>
            <span className="inline-flex items-center gap-2.5 text-sm font-medium tracking-wide text-zinc-500">
              <span aria-hidden="true" className="h-px w-7 bg-blue-600" />
              MY WORK
            </span>
          </p>

          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            Projects I&apos;ve Built
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-[1.0625rem] sm:leading-8">
            Here are some of the projects I&apos;ve worked on, showcasing my
            experience in building modern web applications and solving
            real-world problems using different technologies.
          </p>
        </div>

        {/* Projects grid */}
        <div className="mt-12 grid animate-in gap-5 fill-mode-both duration-700 animation-delay-150 slide-in-from-bottom-3 motion-reduce:animate-none sm:mt-14 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Work;
