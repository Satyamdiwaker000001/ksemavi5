"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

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
          y: 28,
          opacity: 0,
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1.1,
          ease: "power4.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-b border-[#141312] px-6 py-16 md:px-12 md:py-24"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Main Hero */}
        <div className="lg:col-span-8 lg:border-r lg:border-[#D8D3C8] lg:pr-12">
          <p className="hero-mask font-mono mb-6 text-xs tracking-widest text-[#68645D] uppercase">
            Independent software studio · India
          </p>

          <h1 className="hero-mask font-serif text-6xl leading-[0.92] tracking-tight text-[#141312] sm:text-8xl lg:text-[7.5rem]">
            Built to run.
            <span className="block text-[#68645D] italic">Not to demo.</span>
          </h1>

          <p className="hero-mask mt-10 max-w-2xl text-base leading-relaxed text-[#141312]/85 md:text-lg">
            Ksemavi5 is an independent software studio in India, led by Satyam
            Diwaker. We build web applications, backend systems, security
            reviews, and small SaaS tools for teams that need working software.
          </p>

          <div className="hero-mask mt-10">
            <Link
              href="/contact"
              className="inline-block border border-[#141312] bg-[#141312] px-6 py-3 font-mono text-xs font-medium tracking-wider text-[#F7F5F0] uppercase transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00]"
            >
              Start a project ↗
            </Link>
          </div>
        </div>

        {/* Side Notes */}
        <aside className="flex flex-col justify-between border-t border-[#D8D3C8] pt-8 lg:col-span-4 lg:border-t-0 lg:pt-0">
          <dl className="divide-y divide-[#D8D3C8] border-y border-[#D8D3C8]">
            <div className="py-4">
              <dt className="font-mono text-[11px] tracking-widest text-[#68645D] uppercase">
                Founder
              </dt>
              <dd className="mt-1 font-mono text-xs text-[#141312]">
                Satyam Diwaker
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-mono text-[11px] tracking-widest text-[#68645D] uppercase">
                Work
              </dt>
              <dd className="mt-1 font-mono text-xs text-[#141312]">
                Custom builds, Security engineering, SaaS tools
              </dd>
            </div>
            <div className="py-4">
              <dt className="font-mono text-[11px] tracking-widest text-[#68645D] uppercase">
                Status
              </dt>
              <dd className="mt-1 flex items-center gap-2 font-mono text-xs text-[#141312]">
                <span className="inline-block h-1.5 w-1.5 bg-[#FF4D00]" />
                Taking projects for 2026
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
