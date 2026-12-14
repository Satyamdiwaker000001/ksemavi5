import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const DELIVERABLES = [
  {
    index: "01",
    title: "Custom Builds",
    items: "Web applications, backend APIs, internal tools, and automation.",
    timeline: "6–12 weeks (web apps) · 2–4 weeks (small tools)",
  },
  {
    index: "02",
    title: "Security Engineering",
    items: "Threat modeling, dependency review, and pre-launch hardening.",
    timeline: "1–2 weeks",
  },
  {
    index: "03",
    title: "SaaS Tools",
    items: "Small utilities built and maintained in-house for daily workflows.",
    timeline: "Ongoing",
  },
];

const PROCESS = ["Scope", "Build", "Review", "Handover"];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#141312]">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-6 py-20 md:px-12">
        <p className="font-mono mb-4 text-xs tracking-widest text-[#68645D] uppercase">
          Services
        </p>
        <h1 className="font-serif mb-16 text-5xl tracking-tight md:text-7xl">
          What we build &amp; how we work.
        </h1>

        <div className="divide-y divide-[#D8D3C8] border-y border-[#D8D3C8]">
          {DELIVERABLES.map((item) => (
            <div
              key={item.index}
              className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12"
            >
              <span className="font-mono text-xs text-[#FF4D00] lg:col-span-1">
                {item.index}
              </span>
              <h2 className="font-serif text-3xl lg:col-span-4">{item.title}</h2>
              <p className="text-sm text-[#141312]/85 lg:col-span-4">
                {item.items}
              </p>
              <p className="font-mono text-xs text-[#68645D] lg:col-span-3 lg:text-right">
                {item.timeline}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 border-b border-[#D8D3C8] pb-16 lg:grid-cols-2">
          <div>
            <h2 className="font-mono mb-4 text-xs font-bold tracking-widest uppercase">
              Process
            </h2>
            <p className="font-serif text-3xl text-[#141312]">
              {PROCESS.join(" → ")}
            </p>
          </div>
          <div>
            <h2 className="font-mono mb-4 text-xs font-bold tracking-widest uppercase">
              Pricing Model
            </h2>
            <p className="text-sm leading-relaxed text-[#68645D]">
              Fixed scope for defined builds and security reviews, or monthly
              retainer for ongoing engineering support.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-block border border-[#141312] bg-[#141312] px-6 py-3 font-mono text-xs font-medium tracking-wider text-[#F7F5F0] uppercase transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00]"
          >
            Start a project ↗
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
