import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#141312]">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-6 py-20 md:px-12">
        <p className="font-mono mb-4 text-xs tracking-widest text-[#68645D] uppercase">
          Legal
        </p>
        <h1 className="font-serif mb-12 text-5xl tracking-tight md:text-7xl">
          Terms
        </h1>
        <div className="max-w-2xl space-y-5 border-t border-[#D8D3C8] pt-8 text-sm leading-relaxed text-[#141312]/85">
          <p>
            All client engagements are governed by written scope, timeline, and
            NDA terms agreed before work begins.
          </p>
          <p>
            Open-source modules are licensed under their respective repository
            licenses.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
