import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";

import { cn } from "@/lib/utils";

const EMAIL = "s19502003855@nu.ac.bd";
const EMAIL_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
const GITHUB_URL = "https://github.com/MirzaAsifAbdullah";
const LINKEDIN_URL = "https://www.linkedin.com/in/mirza-md-abdullah";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "What I Do", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

const socialLinks = [
  {
    label: "GitHub profile",
    href: GITHUB_URL,
    icon: <SiGithub aria-hidden="true" className="size-[18px]" />,
  },
  {
    label: "LinkedIn profile",
    href: LINKEDIN_URL,
    icon: <FaLinkedinIn aria-hidden="true" className="size-[18px]" />,
  },
  {
    label: "Send an email via Gmail",
    href: EMAIL_HREF,
    icon: <Mail aria-hidden="true" className="size-[18px]" />,
  },
] as const;

const navLinkClasses =
  "relative inline-flex rounded-md px-1 py-0.5 text-sm font-medium text-zinc-600 transition-colors duration-200 after:absolute after:-bottom-0.5 after:left-1 after:right-1 after:h-px after:origin-left after:scale-x-0 after:bg-zinc-900 after:transition-transform after:duration-300 hover:text-zinc-950 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:after:transition-none";

const iconLinkClasses =
  "inline-flex size-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export function Footer({ className }: { className?: string }) {
  return (
    <footer
      className={cn(
        "mt-auto border-t border-zinc-200/70 bg-white",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top row: logo, navigation, social links */}
        <div className="flex flex-col items-center gap-5 py-8 text-center md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6 md:py-9 md:text-left">
          <Link
            href="/"
            aria-label="Mirza Md. Abdullah — Home"
            className="inline-flex items-center rounded-full transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:scale-100 md:justify-self-start"
          >
            <Image
              src="/logo.png"
              alt="MiR logo"
              width={48}
              height={48}
              className="h-10 w-10 object-contain"
            />
          </Link>

          <nav aria-label="Footer navigation" className="md:justify-self-center">
            <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-5 lg:gap-x-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={navLinkClasses}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-center gap-2 md:justify-self-end">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className={iconLinkClasses}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom row: copyright and credit */}
        <div className="flex flex-col items-center gap-2 border-t border-zinc-200/70 py-5 text-center text-xs leading-relaxed text-zinc-500 sm:flex-row sm:justify-between sm:text-left">
          <p>© 2026 Mirza Md. Abdullah. All rights reserved.</p>
          <p><Link href="#home">Designed & built by Mirza Md. Abdullah.</Link></p>
         
        </div>
      </div>
    </footer>
  );
}

export default Footer;
