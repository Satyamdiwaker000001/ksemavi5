"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import horizonStudy from "@/assets/Autumn Cliffside Sketchbook Scene.png";

gsap.registerPlugin(ScrollTrigger);

export function EditorialPlate() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      tl.fromTo(
        ".plate-image",
        { clipPath: "inset(100% 0% 0% 0%)", opacity: 0 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
        }
      ).fromTo(
        ".plate-caption",
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-b border-[#141312] px-6 py-12 md:px-12 md:py-16"
    >
      <div className="relative mx-auto max-w-[1400px] border border-[#D8D3C8] bg-[#F7F5F0] p-4">
        {/* Corner registration marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 left-1.5 font-mono text-[10px] text-[#68645D]"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 right-1.5 font-mono text-[10px] text-[#68645D]"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 left-1.5 font-mono text-[10px] text-[#68645D]"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 bottom-1 font-mono text-[10px] text-[#68645D]"
        >
          +
        </span>

        <div className="plate-image relative aspect-[4/3] w-full overflow-hidden md:aspect-[16/8]">
          <Image
            src={horizonStudy}
            alt="Illustration of a figure seated on a cliff beside open technical sketchbooks, looking toward distant mountains and a rising sun."
            fill
            priority
            className="object-cover object-[30%_45%] mix-blend-multiply contrast-[1.04] brightness-[0.99] sepia-[0.04] md:object-center"
          />
        </div>

        <div className="plate-caption mt-3 flex flex-col justify-between gap-2 border-t border-[#D8D3C8] pt-3 font-mono text-[10px] tracking-wider text-[#68645D] uppercase sm:flex-row sm:items-center">
          <span>FIG. 01 — HORIZON STUDY / INK &amp; PAPER</span>
          <span>
            &ldquo;Ideas have no summit.&rdquo; — INDEPENDENT STUDIO, INDIA
          </span>
        </div>
      </div>
    </section>
  );
}
