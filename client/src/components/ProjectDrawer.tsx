"use client";

import { useState } from "react";
import { Check, Copy, X, ArrowUpRight } from "lucide-react";

interface ProjectDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function ProjectDrawer({ open, onClose }: ProjectDrawerProps) {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  if (!open) return null;

  const copyValue = async (value: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Start a project"
      className="fixed inset-0 z-50 flex justify-end bg-[#141312]/40"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col justify-between border-l border-[#141312] bg-[#F7F5F0] p-8 text-[#141312]"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#D8D3C8] pb-4">
            <span className="font-mono text-xs tracking-widest text-[#68645D] uppercase">
              [ DIRECT DISPATCH ]
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="border border-[#141312] p-1.5 text-[#141312] transition-colors hover:bg-[#141312] hover:text-[#F7F5F0]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <h2 className="font-serif mt-8 text-4xl tracking-tight text-[#141312]">
            Start a project.
          </h2>
          <p className="mt-3 font-mono text-xs leading-relaxed text-[#68645D]">
            Send your scope, timeline, or repository details directly to Satyam
            Diwaker. No sales deck, no middlemen.
          </p>

          <div className="mt-8 space-y-4 border-t border-[#D8D3C8] pt-6">
            <div className="flex items-center justify-between border border-[#D8D3C8] bg-[#EFECE5] p-4">
              <div>
                <p className="font-mono text-[10px] text-[#68645D] uppercase">
                  EMAIL
                </p>
                <a
                  href="mailto:satyamdiwaker863@gmail.com"
                  className="font-mono text-xs text-[#141312] hover:text-[#FF4D00]"
                >
                  satyamdiwaker863@gmail.com
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyValue("satyamdiwaker863@gmail.com", "email")}
                className="border border-[#141312] p-2 text-[#141312] transition-colors hover:bg-[#141312] hover:text-[#F7F5F0]"
                aria-label="Copy email"
              >
                {copied === "email" ? (
                  <Check className="h-3.5 w-3.5 text-[#FF4D00]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between border border-[#D8D3C8] bg-[#EFECE5] p-4">
              <div>
                <p className="font-mono text-[10px] text-[#68645D] uppercase">
                  PHONE
                </p>
                <a
                  href="tel:+919997161338"
                  className="font-mono text-xs text-[#141312] hover:text-[#FF4D00]"
                >
                  09997161338
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyValue("09997161338", "phone")}
                className="border border-[#141312] p-2 text-[#141312] transition-colors hover:bg-[#141312] hover:text-[#F7F5F0]"
                aria-label="Copy phone"
              >
                {copied === "phone" ? (
                  <Check className="h-3.5 w-3.5 text-[#FF4D00]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href="mailto:satyamdiwaker863@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Ksemavi5"
              className="flex items-center justify-between border border-[#141312] bg-[#141312] px-4 py-3 font-mono text-xs text-[#F7F5F0] uppercase transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00]"
            >
              <span>Open Email Client</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="tel:+919997161338"
              className="flex items-center justify-between border border-[#141312] px-4 py-3 font-mono text-xs text-[#141312] uppercase transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
            >
              <span>Call Directly</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="border-t border-[#D8D3C8] pt-4 font-mono text-[11px] text-[#68645D]">
          KSEMAVI5 · INDEPENDENT DIGITAL STUDIO · INDIA
        </div>
      </div>
    </div>
  );
}
