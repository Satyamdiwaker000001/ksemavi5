import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#141312]">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-6 py-20 md:px-12">
        <p className="font-mono mb-4 text-xs tracking-widest text-[#68645D] uppercase">
          Legal
        </p>
        <h1 className="font-serif mb-12 text-5xl tracking-tight md:text-7xl">
          Privacy
        </h1>
        <div className="max-w-2xl space-y-5 border-t border-[#D8D3C8] pt-8 text-sm leading-relaxed text-[#141312]/85">
          <p>
            Ksemavi5 collects only the information you choose to send by email,
            phone, or the contact form.
          </p>
          <p>
            No third-party ad trackers or behavioral analytics scripts are
            loaded on this website.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
