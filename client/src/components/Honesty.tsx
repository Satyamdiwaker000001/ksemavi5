"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const NON_CLAIMS = [
  "No 'military-grade' security.",
  "No certifications we don't hold.",
  "No team size we can't show.",
  "No numbers we can't source.",
];

export function Honesty() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".claim-line",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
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
      id="anti-claims"
      className="bg-[#111111] px-8 py-36 text-[#F4F1EA] md:px-20"
    >
      <p className="font-mono mb-8 text-xs tracking-widest text-[#777777] uppercase">
        [ THE STATEMENT ]
      </p>

      <h2 className="font-serif mb-16 text-6xl tracking-tight md:text-8xl">
        What we won&apos;t claim.
      </h2>

      <div className="border-b border-[#333333]">
        {NON_CLAIMS.map((claim) => (
          <div
            key={claim}
            className="claim-line border-t border-[#333333] py-6"
          >
            <p className="font-serif text-2xl text-[#F4F1EA] md:text-3xl">
              {claim}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
