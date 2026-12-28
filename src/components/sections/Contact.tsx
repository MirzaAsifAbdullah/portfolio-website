import { ExternalLink, Mail, Send } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const EMAIL = "s19502003855@nu.ac.bd";
const EMAIL_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
const GITHUB_URL = "https://github.com/MirzaAsifAbdullah";
const LINKEDIN_URL = "https://www.linkedin.com/in/mirza-md-abdullah";

const socialLinks = [
  { label: "GitHub", href: GITHUB_URL, icon: <SiGithub className="size-4" /> },
  {
    label: "LinkedIn",
    href: LINKEDIN_URL,
    icon: <FaLinkedinIn className="size-4" />,
  },
] as const;

export function Contact({ className }: { className?: string }) {
  return (
    <section
      id="contact"
      aria-label="Contact me"
      className={cn(
        "relative isolate overflow-hidden border-b border-zinc-200/70 bg-white py-20 sm:py-24 lg:py-28",
        className
      )}
    >
      {/* Subtle background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-12 size-80 rounded-full bg-emerald-100/45 blur-3xl" />
        <div className="absolute -right-24 bottom-8 size-80 rounded-full bg-sky-100/45 blur-3xl" />
        <div className="absolute right-[12%] top-16 size-40 rounded-full border border-sky-100/80" />
        <div className="absolute bottom-16 left-[10%] size-52 rounded-full border border-emerald-100/70" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="animate-in fade-in fill-mode-both duration-700 slide-in-from-bottom-4 motion-reduce:animate-none">
          <div className="grid overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/90 shadow-[0_24px_60px_-32px_rgba(24,24,27,0.28)] backdrop-blur-sm lg:grid-cols-[1.08fr_0.92fr]">
            {/* Left: project invitation */}
            <div className="p-7 sm:p-9 lg:p-10">
              <p>
                <span className="inline-flex items-center gap-2.5 text-sm font-medium tracking-wide text-zinc-500">
                  <span aria-hidden="true" className="h-px w-7 bg-blue-600" />
                  CONTACT
                </span>
              </p>

              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]">
                Have a Project in Mind?
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[1.0625rem] sm:leading-8">
                Looking for a modern website, personal portfolio, business
                website, or a custom web application? I&apos;d love to hear
                about your ideas and help bring them to life. Let&apos;s
                discuss your project!
              </p>

              <div className="mt-8 border-t border-zinc-200/80 pt-6">
                <h3 className="text-base font-semibold tracking-tight text-zinc-950 sm:text-lg">
                  Let&apos;s Work Together
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                  Connect with me on GitHub or LinkedIn, or reach out directly
                  by email.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} profile`}
                      className="inline-flex h-9 items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:text-sm"
                    >
                      {social.icon}
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: direct email action */}
            <div className="relative isolate flex flex-col justify-between overflow-hidden bg-zinc-950 p-7 text-white sm:p-9 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
              >
                <div className="absolute -right-16 -top-16 size-56 rounded-full bg-sky-500/20 blur-3xl" />
                <div className="absolute -bottom-20 -left-16 size-56 rounded-full bg-emerald-400/15 blur-3xl" />
                <div className="absolute right-8 top-8 size-24 rounded-full border border-white/10" />
              </div>

              <div>
                <span className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-sky-300 backdrop-blur-sm">
                  <Mail aria-hidden="true" className="size-5" />
                </span>

                <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
                  Email Me
                </p>
                <a
                  href={EMAIL_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block break-all text-lg font-medium text-white underline-offset-4 transition-colors duration-200 hover:text-sky-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 sm:text-xl"
                >
                  {EMAIL}
                </a>
              </div>

              <div className="mt-8">
                <Button
                  render={
                    <a
                      href={EMAIL_HREF}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  nativeButton={false}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-zinc-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-50 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto"
                >
                  Hire Me / Get in Touch
                  <Send
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                  />
                </Button>

                <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-400">
                  <ExternalLink aria-hidden="true" className="size-3.5" />
                  Opens Gmail compose in a new tab
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
