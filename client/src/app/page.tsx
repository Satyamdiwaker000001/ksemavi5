import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { ProductsWork } from "@/components/ProductsWork";
import { Manifesto } from "@/components/Manifesto";
import { AboutFounder } from "@/components/AboutFounder";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#141312]">
      <Navbar />
      <main className="mx-auto max-w-[1360px] border-x border-[#141312]/15">
        <Hero />
        <Services />
        <ProductsWork />
        <Manifesto />
        <AboutFounder />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
