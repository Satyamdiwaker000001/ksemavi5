"use client";

import { useEffect, useState } from "react";

export function ControlRoom({ activeSection }: { activeSection: string }) {
  const [timestamp, setTimestamp] = useState("00:00:00:00");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const hh = String(now.getUTCHours()).padStart(2, "0");
      const mm = String(now.getUTCMinutes()).padStart(2, "0");
      const ss = String(now.getUTCSeconds()).padStart(2, "0");
      const ms = String(Math.floor(now.getUTCMilliseconds() / 10)).padStart(2, "0");
      setTimestamp(`${hh}:${mm}:${ss}:${ms}`);
    };
    update();
    const id = setInterval(update, 100);
    return () => clearInterval(id);
  }, []);

  return (
    <aside className="relative flex flex-col justify-between border-b border-white/10 bg-[#08080A]/90 p-8 backdrop-blur-xl lg:sticky lg:top-0 lg:h-screen lg:w-[40%] lg:border-r lg:border-b-0 lg:p-12">
      {/* Glowing orange vertical divider on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 bottom-0 hidden w-px bg-gradient-to-b from-transparent via-[#FF4500] to-transparent opacity-70 shadow-[0_0_16px_#FF4500] lg:block"
      />

      {/* Top: Ksemavi5 Logo */}
      <a
        href="#"
        className="font-heading text-2xl font-bold tracking-tight text-[#FAFAFA] uppercase select-none"
      >
        Ksemavi<span className="text-[#FF4500]">5</span>
      </a>

      {/* Middle: Dynamic Section Block */}
      <div className="my-12 lg:my-0">
        <p className="mb-3 font-mono text-[11px] tracking-widest text-[#FF4500] uppercase">
          [ ACTIVE MODULE ]
        </p>
        <div className="font-heading text-4xl font-bold tracking-tight text-[#FAFAFA] md:text-5xl">
          {activeSection}
        </div>
      </div>

      {/* Bottom: Live Terminal Line */}
      <div className="flex items-center gap-3 font-mono text-xs text-[#FAFAFA]/70">
        <span className="inline-block h-2 w-2 animate-pulse bg-[#FF4500]" />
        <span>[ SYSTEM SECURE ] {timestamp}</span>
      </div>
    </aside>
  );
}
