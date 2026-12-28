import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PORTRAIT_SRC = "/images%20and%20cv/potrait.png";
const BANNER_SRC = "/images%20and%20cv/bg.jpeg";

// Replace these placeholders with your actual profile URLs.
const GITHUB_URL = "https://github.com/your-username";
const LINKEDIN_URL = "https://www.linkedin.com/in/your-username";

const socialLinks = [
  {
    label: "GitHub",
    href: GITHUB_URL,
    icon: <GitHubIcon className="size-4" />,
  },
  {
    label: "LinkedIn",
    href: LINKEDIN_URL,
    icon: <LinkedInIcon className="size-4" />,
  },
] as const;

export function Hero({ className }: { className?: string }) {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className={cn(
        "relative isolate flex min-h-[calc(100svh-4rem)] flex-1 items-center overflow-hidden border-b border-zinc-200/70 bg-white md:min-h-[calc(100svh-5rem)]",
        className
      )}
    >
      {/* One continuous banner behind both columns */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src={BANNER_SRC}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Soft pastel wash and left-side readability overlay */}
        <div className="absolute inset-0 bg-white/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/40 to-white/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/55 via-transparent to-white/25" />

        {/* Subtle abstract decorative shapes */}
        <div className="absolute -left-24 top-10 size-72 rounded-full bg-emerald-200/35 blur-3xl" />
        <div className="absolute -right-24 top-1/3 size-[30rem] rounded-full bg-sky-100/50 blur-3xl" />
        <div className="absolute right-[8%] top-[12%] size-64 rounded-full border border-white/70 sm:size-80" />
        <div className="absolute bottom-16 left-[6%] size-40 rounded-full border border-emerald-200/50" />
        <div className="absolute bottom-[18%] left-[38%] size-3 rounded-full bg-white/70" />
        <div className="absolute right-[30%] top-[16%] size-2 rounded-full bg-emerald-300/60" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:py-20 xl:gap-20">
        {/* Left: introduction */}
        <div className="max-w-2xl">
          <p className="animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both motion-reduce:animate-none">
            <span className="inline-flex items-center gap-2.5 text-sm font-medium tracking-wide text-zinc-500">
              <span
                aria-hidden="true"
                className="h-px w-7 bg-blue-600"
              />
              Hello, I&apos;m
            </span>
          </p>

          <h1 className="mt-4 animate-in fade-in slide-in-from-bottom-3 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-zinc-950 duration-700 fill-mode-both animation-delay-75 motion-reduce:animate-none sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            Mirza Md. Abdullah
          </h1>

          <p className="mt-4 animate-in fade-in slide-in-from-bottom-3 text-lg font-medium text-zinc-700 duration-700 fill-mode-both animation-delay-150 motion-reduce:animate-none sm:text-xl">
            Full Stack Web Developer
          </p>

          <p className="mt-5 max-w-xl animate-in fade-in slide-in-from-bottom-3 text-base leading-relaxed text-zinc-600 duration-700 fill-mode-both animation-delay-200 motion-reduce:animate-none sm:text-lg sm:leading-8">
            I&apos;m passionate about building responsive, user-friendly web
            applications that feel effortless to use. From polished interfaces
            to solid back-end logic, I enjoy turning ideas into clean, reliable
            products.
          </p>

          {/* Calls to action */}
          <div className="mt-8 flex animate-in fade-in slide-in-from-bottom-3 flex-col gap-3 duration-700 fill-mode-both animation-delay-300 motion-reduce:animate-none sm:flex-row sm:items-center">
            <Button
              render={<a href="#work" />}
              nativeButton={false}
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow-md focus-visible:ring-2 focus-visible:ring-zinc-900/30 focus-visible:ring-offset-2"
            >
              View My Work
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Button>

            <Button
              render={
                <a
                  href="/images%20and%20cv/MirzaCV.pdf"
                  download="Mirza-Md-Abdullah-CV.pdf"
                />
              }
              nativeButton={false}
              variant="outline"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border-zinc-200 bg-white px-6 text-sm font-medium text-zinc-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 hover:shadow-md focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:ring-offset-2"
            >
              <Download
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
              />
              Download Cv
            </Button>
          </div>

          {/* Social links */}
          <div className="mt-10 flex animate-in fade-in slide-in-from-bottom-3 flex-wrap items-center gap-x-4 gap-y-3 border-t border-zinc-200/80 pt-6 duration-700 fill-mode-both animation-delay-400 motion-reduce:animate-none">
            <span className="text-sm text-zinc-500">Find me on</span>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} profile`}
                  className="group inline-flex h-10 items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:ring-offset-2"
                >
                  {social.icon}
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: portrait integrated into the background */}
        <div className="relative mx-auto flex w-full max-w-[320px] animate-in fade-in slide-in-from-bottom-4 items-end justify-center duration-700 fill-mode-both animation-delay-200 motion-reduce:animate-none sm:max-w-[380px] lg:max-w-[430px] xl:max-w-[450px]">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-8 top-8 -z-10 rounded-full bg-white/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60"
          />
          <Image
            src={PORTRAIT_SRC}
            alt="Portrait of Mirza Md. Abdullah"
            width={1086}
            height={1448}
            priority
            sizes="(min-width: 1024px) 430px, (min-width: 640px) 380px, 90vw"
            className="h-auto w-full object-contain drop-shadow-[0_24px_38px_rgba(24,24,27,0.18)]"
          />
        </div>
      </div>
    </section>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18.92-.26 1.9-.38 2.88-.39.98 0 1.96.13 2.88.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export default Hero;
