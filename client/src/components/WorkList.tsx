"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORK_ITEMS = [
  {
    title: "Custom Builds",
    category: "Web Apps · Backends · Internal Tools",
    href: "mailto:vayumishra0199@gmail.com",
  },
  {
    title: "Security Engineering",
    category: "Threat Modeling · Hardening · Audits",
    href: "mailto:vayumishra0199@gmail.com",
  },
  {
    title: "SaaS Tools",
    category: "Independent Products · Daily Utilities",
    href: "mailto:vayumishra0199@gmail.com",
  },
];

export function WorkList() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".work-row",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          duration: 1.1,
          ease: "power4.out",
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
      id="work"
      className="border-b border-[#111111] px-6 py-20 md:px-14"
    >
      <p
        id="products"
        className="mb-10 font-mono text-xs tracking-widest text-[#111111]/60 uppercase"
      >
        [ WORK &amp; PRODUCTS ]
      </p>

      <div className="border-t border-[#111111]">
        {WORK_ITEMS.map((item) => (
          <a
            key={item.title}
            href={item.href}
            className="work-row group flex flex-col justify-between gap-3 border-b border-[#111111] py-8 transition-colors hover:border-[#FF4500] md:flex-row md:items-baseline"
          >
            <h2 className="font-serif text-4xl text-[#111111] transition-colors group-hover:text-[#FF4500] md:text-5xl">
              {item.title}
            </h2>
            <span className="font-mono text-xs text-[#111111]/70 uppercase">
              {item.category} →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
