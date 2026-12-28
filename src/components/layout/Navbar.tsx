"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "What I Do", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
] as const;

const CONTACT_HREF = "#contact";

const navLinkClasses =
  "group relative rounded-md px-3 py-2 text-sm font-medium text-zinc-600 transition-colors duration-200 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:ring-offset-2";

const contactButtonClasses =
  "group inline-flex h-10 items-center gap-1.5 rounded-full bg-zinc-900 px-5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow-md focus-visible:ring-2 focus-visible:ring-zinc-900/30 focus-visible:ring-offset-2";

export function Navbar({ className }: { className?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/90 shadow-[0_1px_2px_rgba(0,0,0,0.03)] backdrop-blur-md supports-[backdrop-filter]:bg-white/80",
        className
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:grid md:h-20 md:grid-cols-[1fr_auto_1fr] md:gap-4 lg:px-8">
        {/* Logo */}
        <a
          href="#home"
          aria-label="Home"
          className="group inline-flex items-center rounded-full md:justify-self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:ring-offset-2"
        >
          <Image
            src="/logo.png"
            alt="Portfolio logo"
            width={48}
            height={48}
            priority
            className="h-10 w-10 object-contain transition-transform duration-300 ease-out group-hover:scale-105 md:h-12 md:w-12"
          />
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex md:justify-self-center lg:gap-2"
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={navLinkClasses}>
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-zinc-900 transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2 md:justify-self-end">
          <Button
            render={<a href={CONTACT_HREF} />}
            nativeButton={false}
            className={cn("hidden md:inline-flex", contactButtonClasses)}
          >
            Contact Me
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="size-10 rounded-full text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 md:hidden"
                />
              }
            >
              <Menu aria-hidden="true" className="size-5" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-72 max-w-[85vw] bg-white p-0 sm:max-w-xs"
            >
              <SheetHeader className="border-b border-zinc-200/80 px-5 py-4">
                <SheetTitle className="flex items-center gap-2 text-base font-semibold text-zinc-950">
                  <Image
                    src="/logo.png"
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                  Navigation
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Navigate through the portfolio sections.
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Mobile"
                className="flex flex-1 flex-col gap-1 px-3 py-4"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="rounded-xl px-3 py-2.5 text-base font-medium text-zinc-700 transition-colors duration-200 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <SheetFooter className="border-t border-zinc-200/80 p-4">
                <Button
                  render={
                    <a
                      href={CONTACT_HREF}
                      onClick={closeMobileMenu}
                    />
                  }
                  nativeButton={false}
                  className={cn("w-full justify-center", contactButtonClasses)}
                >
                  Contact Me
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
