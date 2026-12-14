"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#141312] bg-[#F7F5F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 md:px-12">
        <Link href="/" aria-label="Ksemavi5 Home">
          <Logo className="h-8 w-auto" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-mono text-xs tracking-wider text-[#141312]/80 uppercase transition-colors hover:text-[#FF4D00]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="border border-[#141312] bg-[#141312] px-4 py-2 font-mono text-xs font-medium tracking-wider text-[#F7F5F0] uppercase transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00]"
          >
            Start a project ↗
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="border border-[#141312] px-3 py-1.5 font-mono text-xs uppercase lg:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#141312] bg-[#EFECE5] px-6 py-5 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-xs tracking-wider text-[#141312] uppercase hover:text-[#FF4D00]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-block border border-[#141312] bg-[#141312] px-4 py-2 text-center font-mono text-xs text-[#F7F5F0] uppercase"
            >
              Start a project ↗
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
