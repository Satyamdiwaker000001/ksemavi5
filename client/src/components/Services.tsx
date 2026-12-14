"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    index: "01",
    title: "Custom Builds",
    description: "Web apps, backends, internal tools, automation.",
  },
  {
    index: "02",
    title: "Security Engineering",
    description: "Threat modeling, dependency review, pre-launch hardening.",
  },
  {
    index: "03",
    title: "SaaS Tools",
    description: "Tools built and maintained in-house for daily workflows.",
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".toc-rule",
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".toc-row",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="border-b border-[#141312] px-6 py-20 md:px-12"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="toc-rule mb-10 flex items-baseline justify-between border-b border-[#D8D3C8] pb-4">
          <h2 className="font-mono text-xs font-bold tracking-widest text-[#141312] uppercase">
            Services
          </h2>
          <Link
            href="/services"
            className="font-mono text-xs text-[#68645D] uppercase transition-colors hover:text-[#FF4D00]"
          >
            All services ↗
          </Link>
        </div>

        <div className="divide-y divide-[#D8D3C8] border-b border-[#D8D3C8]">
          {SERVICES.map((service) => (
            <Link
              key={service.index}
              href="/services"
              className="toc-row group flex flex-col justify-between gap-3 px-2 py-7 transition-all duration-200 hover:bg-[#EFECE5] hover:pl-4 md:flex-row md:items-baseline md:gap-0"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono text-xs text-[#68645D] transition-colors group-hover:text-[#FF4D00]">
                  {service.index}
                </span>
                <h3 className="font-serif text-3xl text-[#141312] md:text-4xl">
                  {service.title}
                </h3>
              </div>

              <div
                aria-hidden="true"
                className="mx-6 mb-2 hidden flex-1 border-b border-dotted border-[#141312]/40 md:block"
              />

              <div className="flex items-baseline justify-between gap-4 md:justify-end">
                <p className="font-mono text-xs text-[#68645D] md:text-right">
                  {service.description}
                </p>
                <span className="font-mono text-xs text-[#FF4D00] opacity-0 transition-opacity group-hover:opacity-100">
                  ↗
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
