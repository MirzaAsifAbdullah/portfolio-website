"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  SiBetterauth,
  SiExpress,
  SiGithub,
  SiGit,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiShadcnui,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaCss3Alt, FaHtml5 } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";

import { cn } from "@/lib/utils";

type Skill = {
  name: string;
  note?: string;
  color: string;
  icon: ReactNode;
};

const frontendSkills: Skill[] = [
  { name: "HTML5", color: "#E34F26", icon: <FaHtml5 className="size-7" /> },
  { name: "CSS3", color: "#1572B6", icon: <FaCss3Alt className="size-7" /> },
  {
    name: "JavaScript (ES6+)",
    color: "#A16207",
    icon: <SiJavascript className="size-7" />,
  },
  {
    name: "TypeScript",
    color: "#3178C6",
    icon: <SiTypescript className="size-7" />,
  },
  { name: "React.js", color: "#149ECA", icon: <SiReact className="size-7" /> },
  {
    name: "Next.js",
    color: "#18181B",
    icon: <SiNextdotjs className="size-7" />,
  },
  {
    name: "Tailwind CSS",
    color: "#06B6D4",
    icon: <SiTailwindcss className="size-7" />,
  },
];

const backendSkills: Skill[] = [
  {
    name: "Node.js",
    color: "#339933",
    icon: <SiNodedotjs className="size-7" />,
  },
  {
    name: "Express.js",
    color: "#18181B",
    icon: <SiExpress className="size-7" />,
  },
  {
    name: "MongoDB",
    color: "#47A248",
    icon: <SiMongodb className="size-7" />,
  },
];

const toolSkills: Skill[] = [
  {
    name: "Git & GitHub",
    color: "#18181B",
    icon: (
      <span className="flex items-center gap-0.5">
        <SiGit className="size-5 text-[#F05032]" />
        <SiGithub className="size-5 text-[#181717]" />
      </span>
    ),
  },
  {
    name: "VS Code",
    color: "#007ACC",
    icon: <VscVscode className="size-7" />,
  },
];

const additionalSkills: Skill[] = [
  {
    name: "Better Auth",
    color: "#0F172A",
    icon: <SiBetterauth className="size-7" />,
  },
  {
    name: "JWT Authentication",
    color: "#9333EA",
    icon: <SiJsonwebtokens className="size-7" />,
  },
  {
    name: "Stripe",
    note: "Payments",
    color: "#635BFF",
    icon: <SiStripe className="size-7" />,
  },
  {
    name: "SSLCommerz",
    note: "Payments",
    color: "#0B6E4F",
    icon: (
      <span className="text-[0.68rem] font-bold leading-none tracking-tight">
        SSL
      </span>
    ),
  },
  {
    name: "shadcn/ui",
    color: "#18181B",
    icon: <SiShadcnui className="size-7" />,
  },
];

const cardGridClasses =
  "grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] sm:gap-4";

export function Skills({ className }: { className?: string }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-label="My skills"
      className={cn(
        "relative isolate overflow-hidden border-b border-zinc-200/70 bg-white py-20 sm:py-24 lg:py-28",
        className
      )}
    >
      {/* Subtle background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 top-12 size-80 rounded-full bg-sky-100/45 blur-3xl" />
        <div className="absolute -left-24 bottom-10 size-80 rounded-full bg-emerald-100/45 blur-3xl" />
        <div className="absolute left-[10%] top-20 size-40 rounded-full border border-sky-100/80" />
        <div className="absolute right-[8%] bottom-24 size-52 rounded-full border border-emerald-100/70" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div
          className={cn(
            "mx-auto max-w-2xl text-center transition-all duration-700 ease-out motion-reduce:transition-none",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0"
          )}
        >
          <p>
            <span className="inline-flex items-center gap-2.5 text-sm font-medium tracking-wide text-zinc-500">
              <span aria-hidden="true" className="h-px w-7 bg-blue-600" />
              MY SKILLS
            </span>
          </p>

          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            Technologies I Work With
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-[1.0625rem] sm:leading-8">
            I enjoy working with modern technologies to build responsive,
            scalable, and user-friendly web applications. Here are the
            technologies and tools I use in my development journey.
          </p>
        </div>

        {/* Categories */}
        <div
          className={cn(
            "mt-14 space-y-12 transition-all delay-150 duration-700 ease-out motion-reduce:transition-none sm:mt-16 sm:space-y-14",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0"
          )}
        >
          <SkillCategory title="Frontend Development" skills={frontendSkills} />

          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-8 xl:gap-10">
            <SkillCategory
              title="Backend Development"
              skills={backendSkills}
            />
            <SkillCategory title="Tools & Platforms" skills={toolSkills} />
          </div>

          <SkillCategory
            title="Additional Technologies"
            skills={additionalSkills}
          />
        </div>
      </div>
    </section>
  );
}

function SkillCategory({
  title,
  skills,
}: {
  title: string;
  skills: Skill[];
}) {
  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <h3 className="text-lg font-semibold tracking-tight text-zinc-900 sm:text-xl">
          {title}
        </h3>
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-gradient-to-r from-zinc-200 to-transparent"
        />
      </div>

      <ul className={cardGridClasses}>
        {skills.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </ul>
    </div>
  );
}

function SkillCard({ skill }: { skill: Skill }) {
  return (
    <li className="group flex min-h-[7.5rem] flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-center shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-[0_18px_36px_-18px_rgba(24,24,27,0.25)]">
      <span
        aria-hidden="true"
        style={{ color: skill.color }}
        className="flex size-12 items-center justify-center rounded-2xl border border-zinc-200/70 bg-zinc-50 transition-transform duration-300 group-hover:scale-105"
      >
        {skill.icon}
      </span>

      <div>
        <p className="text-sm font-medium leading-snug text-zinc-800">
          {skill.name}
        </p>
        {skill.note ? (
          <p className="mt-0.5 text-xs font-normal text-zinc-400">
            {skill.note}
          </p>
        ) : null}
      </div>
    </li>
  );
}

export default Skills;
