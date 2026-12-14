import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const FAQS = [
  {
    q: "What does Ksemavi5 build?",
    a: "Custom web applications, backend systems, internal tools, security reviews, and maintained SaaS utilities.",
  },
  {
    q: "Who leads the studio?",
    a: "Ksemavi5 is led by Satyam Diwaker in India. Design and QA support is brought in per project when needed.",
  },
  {
    q: "Is everything open source?",
    a: "Most studio tools and components ship publicly; hosted SaaS versions and client code remain private unless the client chooses otherwise.",
  },
  {
    q: "How is security handled?",
    a: "Threat modeling, dependency and supply-chain review, and deployment checklist before launch.",
  },
  {
    q: "What is the typical timeline?",
    a: "Small tools take 2–4 weeks, web apps take 6–12 weeks, and security reviews take 1–2 weeks.",
  },
  {
    q: "How does pricing work?",
    a: "Fixed scope for defined builds and security reviews, or a monthly retainer for ongoing engineering.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes. Client work is kept private and case notes are published only with explicit client permission.",
  },
  {
    q: "Where are you based?",
    a: "India, working with teams across time zones.",
  },
  {
    q: "How do we start?",
    a: "Send an email, call directly, or use the contact form with your project summary and timeline.",
  },
];

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#141312]">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-6 py-20 md:px-12">
        <p className="font-mono mb-4 text-xs tracking-widest text-[#68645D] uppercase">
          FAQ
        </p>
        <h1 className="font-serif mb-16 text-5xl tracking-tight md:text-7xl">
          Common questions.
        </h1>

        <div className="divide-y divide-[#D8D3C8] border-y border-[#D8D3C8]">
          {FAQS.map((item, idx) => (
            <div
              key={item.q}
              className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12"
            >
              <div className="flex items-baseline gap-3 lg:col-span-5">
                <span className="font-mono text-xs text-[#FF4D00]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2 className="font-serif text-2xl text-[#141312]">{item.q}</h2>
              </div>
              <p className="text-sm leading-relaxed text-[#68645D] lg:col-span-7">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
