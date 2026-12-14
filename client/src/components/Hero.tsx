"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import horizonStudy from "@/assets/Autumn Cliffside Sketchbook Scene.png";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-mask",
        {
          clipPath: "inset(100% 0% 0% 0%)",
          y: 24,
          opacity: 0,
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 1.0,
          ease: "power4.out",
        }
      );

      gsap.fromTo(
        ".hero-plate",
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, delay: 0.2, ease: "power3.out" }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="grid grid-cols-1 gap-0 border-b border-[#141312] md:grid-cols-12"
    >
      {/* Left column */}
      <div className="flex flex-col justify-center p-8 md:col-span-7 md:p-14">
        <p className="hero-mask font-mono mb-6 text-xs tracking-widest text-[#68645D] uppercase">
          INDEPENDENT SOFTWARE STUDIO · INDIA
        </p>

        <h1 className="hero-mask font-serif text-6xl leading-[0.92] tracking-tight text-[#141312] sm:text-7xl lg:text-[6.5rem]">
          Built to run.
          <span className="block text-[#68645D] italic">Not to demo.</span>
        </h1>

        <p className="hero-mask mt-8 max-w-xl text-base leading-relaxed text-[#141312]/85">
          Ksemavi5 is an independent software studio in India, led by Satyam
          Diwaker. We build web applications, backend systems, security reviews,
          and small SaaS tools for teams that need working software.
        </p>

        <div className="hero-mask mt-8">
          <Link
            href="/contact"
            className="inline-block border border-[#141312] bg-[#141312] px-6 py-3 font-mono text-xs font-medium tracking-wider text-[#F7F5F0] uppercase transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00]"
          >
            START A PROJECT ↗
          </Link>
        </div>
      </div>

      {/* Right column: flush editorial plate cell */}
      <div className="hero-plate isolate relative aspect-[4/3] overflow-hidden bg-[#F7F5F0] md:col-span-5 md:aspect-auto">
        <Image
          src={horizonStudy}
          alt="Illustration of a figure seated on a cliff beside open technical sketchbooks, looking toward distant mountains and a rising sun."
          priority
          className="h-full w-full object-contain mix-blend-multiply contrast-[1.06] brightness-[0.97] sepia-[0.06]"
        />
      </div>

      {/* Shared bottom baseline row */}
      <div className="grid grid-cols-1 items-baseline gap-4 border-t border-[#141312]/20 px-8 py-4 font-mono text-[11px] md:col-span-12 md:grid-cols-12 md:px-14">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:col-span-7">
          <div>
            <dt className="text-[#68645D] uppercase">FOUNDER</dt>
            <dd className="mt-0.5 text-[#141312]">Satyam Diwaker</dd>
          </div>
          <div>
            <dt className="text-[#68645D] uppercase">WORK</dt>
            <dd className="mt-0.5 text-[#141312]">
              Custom builds, Security, SaaS
            </dd>
          </div>
          <div>
            <dt className="text-[#68645D] uppercase">STATUS</dt>
            <dd className="mt-0.5 flex items-center gap-1.5 text-[#141312]">
              <span className="inline-block h-1.5 w-1.5 bg-[#FF4D00]" />
              Taking projects for 2026
            </dd>
          </div>
        </dl>

        <div className="text-left text-[10px] tracking-wider text-[#68645D] uppercase md:col-span-5 md:text-right">
          FIG. 01 — HORIZON STUDY / INK &amp; PAPER
        </div>
      </div>
    </section>
  );
}
