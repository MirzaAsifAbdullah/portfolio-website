import { Mail, Send } from "lucide-react";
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

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl animate-in fade-in text-center fill-mode-both duration-700 slide-in-from-bottom-3 motion-reduce:animate-none">
          <p>
            <span className="inline-flex items-center gap-2.5 text-sm font-medium tracking-wide text-zinc-500">
              <span aria-hidden="true" className="h-px w-7 bg-blue-600" />
              CONTACT
            </span>
          </p>

          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            Let&apos;s Work Together
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[1.0625rem] sm:leading-8">
            Have a project in mind, a role to fill, or just want to connect?
            I&apos;d love to hear from you — send me an email and let&apos;s
            start a conversation.
          </p>
        </div>

        {/* Contact card */}
        <div className="mx-auto mt-12 max-w-2xl animate-in fade-in fill-mode-both duration-700 animation-delay-150 slide-in-from-bottom-3 motion-reduce:animate-none sm:mt-14">
          <div className="rounded-3xl border border-zinc-200/80 bg-white/90 p-6 text-center shadow-sm backdrop-blur-sm sm:p-8">
            <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600">
              <Mail aria-hidden="true" className="size-5" />
            </div>

            <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
              Email
            </p>
            <a
              href={EMAIL_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block break-all text-base font-medium text-zinc-900 underline-offset-4 transition-colors duration-200 hover:text-blue-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:ring-offset-4 sm:text-lg"
            >
              {EMAIL}
            </a>

            <div className="mt-6">
              <Button
                render={
                  <a
                    href={EMAIL_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                nativeButton={false}
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow-md focus-visible:ring-2 focus-visible:ring-zinc-900/30 focus-visible:ring-offset-2"
              >
                Send Me an Email
                <Send
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 border-t border-zinc-200/80 pt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} profile`}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:ring-offset-2 sm:text-sm"
                >
                  {social.icon}
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
