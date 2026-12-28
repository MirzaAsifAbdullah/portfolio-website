"use client";

import { useEffect, useRef, useState } from "react";
import {
  CodeXml,
  CreditCard,
  Server,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  accentClasses: string;
};

const services: Service[] = [
  {
    title: "Frontend Development",
    description:
      "Building responsive, modern, and user-friendly interfaces using React and Next.js.",
    icon: CodeXml,
    accentClasses: "border-sky-100 bg-sky-50 text-sky-600",
  },
  {
    title: "Backend Development",
    description:
      "Developing REST APIs, server-side logic, and database integrations.",
    icon: Server,
    accentClasses: "border-emerald-100 bg-emerald-50 text-emerald-600",
  },
  {
    title: "Authentication & Security",
    description:
      "Implementing secure authentication, JWT, and role-based access control.",
    icon: ShieldCheck,
    accentClasses: "border-blue-100 bg-blue-50 text-blue-600",
  },
  {
    title: "Payment Integration",
    description:
      "Integrating online payment systems such as Stripe and SSLCommerz.",
    icon: CreditCard,
    accentClasses: "border-indigo-100 bg-indigo-50 text-indigo-600",
  },
];

export function WhatIDo({ className }: { className?: string }) {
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
      aria-label="What I do"
      className={cn(
        "relative isolate overflow-hidden border-b border-zinc-200/70 bg-white py-20 sm:py-24 lg:py-28",
        className
      )}
    >
      {/* Subtle background decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-12 size-80 rounded-full bg-sky-100/45 blur-3xl" />
        <div className="absolute -right-24 bottom-10 size-80 rounded-full bg-emerald-100/45 blur-3xl" />
        <div className="absolute right-[10%] top-20 size-40 rounded-full border border-sky-100/80" />
        <div className="absolute bottom-24 left-[8%] size-52 rounded-full border border-emerald-100/70" />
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
              WHAT I DO
            </span>
          </p>

          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            How I Can Help You
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-[1.0625rem] sm:leading-8">
            I build modern, functional, and user-friendly web applications —
            combining clean interfaces, reliable backend systems, and secure
            integrations to solve real-world problems.
          </p>
        </div>

        {/* Services grid */}
        <ul
          className={cn(
            "mt-12 grid gap-4 transition-all delay-150 duration-700 ease-out motion-reduce:transition-none sm:mt-14 sm:gap-5 md:grid-cols-2",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0"
          )}
        >
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <li className="group flex h-full items-start gap-4 rounded-2xl border border-zinc-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-[0_18px_36px_-20px_rgba(24,24,27,0.25)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6">
      <span
        aria-hidden="true"
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100",
          service.accentClasses
        )}
      >
        <Icon className="size-5" />
      </span>

      <div>
        <h3 className="text-base font-semibold tracking-tight text-zinc-950 sm:text-[1.0625rem]">
          {service.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
          {service.description}
        </p>
      </div>
    </li>
  );
}

export default WhatIDo;
