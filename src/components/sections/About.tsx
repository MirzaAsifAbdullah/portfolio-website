import Image from "next/image";
import { GraduationCap } from "lucide-react";

import { cn } from "@/lib/utils";

const ABOUT_IMAGE_SRC = "/images%20and%20cv/aboutme.png";

const paragraphs = [
  "I'm a passionate Computer Science and Engineering graduate with a strong interest in Full Stack Web Development. I enjoy designing and developing modern, responsive, and user-friendly web applications that combine clean code, intuitive interfaces, and efficient functionality.",
  "I'm driven by curiosity and a passion for problem-solving, always eager to explore emerging technologies, strengthen my technical skills, and turn ideas into practical digital solutions. I believe in continuous learning, writing maintainable code, and creating meaningful experiences through technology.",
  "My goal is to grow as a developer, embrace new challenges, and contribute to building innovative web solutions that make a difference.",
];

const personalInfo = [
  {
    label: "Location",
    value: "Dhaka, Bangladesh",
    icon: <span aria-hidden="true">📍</span>,
  },
  {
    label: "Education",
    value: "BSc. in CSE",
    icon: (
      <GraduationCap
        aria-hidden="true"
        className="size-5 text-blue-600"
      />
    ),
  },
] as const;

export function About({ className }: { className?: string }) {
  return (
    <section
      id="about"
      aria-label="About me"
      className={cn(
        "relative isolate overflow-hidden border-b border-zinc-200/70 bg-white py-20 sm:py-24 lg:py-28",
        className
      )}
    >
      {/* Subtle background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-16 size-72 rounded-full bg-emerald-100/50 blur-3xl" />
        <div className="absolute -right-24 bottom-0 size-80 rounded-full bg-sky-100/45 blur-3xl" />
        <div className="absolute right-[10%] top-14 size-48 rounded-full border border-emerald-100/80" />
        <div className="absolute left-[6%] bottom-20 size-28 rounded-full border border-zinc-200/70" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:gap-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 xl:gap-20">
        {/* Left: image */}
        <div className="relative mx-auto w-full max-w-[320px] animate-in fade-in slide-in-from-left-4 duration-700 fill-mode-both motion-reduce:animate-none sm:max-w-[400px] lg:max-w-[460px]">
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-emerald-100/60 via-white/50 to-sky-100/50 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="absolute -inset-3 -z-10 rounded-[2.25rem] border border-white/80 bg-white/30 sm:-inset-4"
          />
          <div className="overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-[0_30px_60px_-28px_rgba(24,24,27,0.3)]">
            <Image
              src={ABOUT_IMAGE_SRC}
              alt="Portrait of Mirza Md. Abdullah"
              width={1222}
              height={1287}
              sizes="(min-width: 1024px) 460px, (min-width: 640px) 400px, 90vw"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>

        {/* Right: about text */}
        <div className="animate-in fade-in slide-in-from-right-4 duration-700 fill-mode-both animation-delay-150 motion-reduce:animate-none">
          <p>
            <span className="inline-flex items-center gap-2.5 text-sm font-medium tracking-wide text-zinc-500">
              <span aria-hidden="true" className="h-px w-7 bg-blue-600" />
              ABOUT ME
            </span>
          </p>

          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            Get to Know Me
          </h2>

          <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-zinc-600 sm:text-[1.0625rem] sm:leading-8">
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid max-w-xl gap-4 border-t border-zinc-200/80 pt-6 sm:grid-cols-2">
            {personalInfo.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/80 p-4 shadow-sm backdrop-blur-sm transition-colors duration-200 hover:border-zinc-300"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/70 bg-zinc-50 text-base">
                  {item.icon}
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-zinc-800">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
