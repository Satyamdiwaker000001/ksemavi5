import Link from "next/link";

const FAQS = [
  {
    q: "What does Ksemavi5 build?",
    a: "Custom web apps, backends, internal tools, security reviews, and maintained SaaS utilities.",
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
    q: "How do we start?",
    a: 'Email, call, or use "Start a project" with scope and timeline.',
  },
];

export function Faq() {
  return (
    <section className="px-6 py-20 md:px-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex items-baseline justify-between border-b border-[#D8D3C8] pb-4">
          <h2 className="font-mono text-xs font-bold tracking-widest text-[#141312] uppercase">
            FAQ
          </h2>
          <Link
            href="/faq"
            className="font-mono text-xs text-[#68645D] uppercase transition-colors hover:text-[#FF4D00]"
          >
            All questions ↗
          </Link>
        </div>

        <div className="divide-y divide-[#D8D3C8] border-b border-[#D8D3C8]">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="grid grid-cols-1 gap-3 py-5 lg:grid-cols-12"
            >
              <h3 className="font-serif text-2xl text-[#141312] lg:col-span-5">
                {item.q}
              </h3>
              <p className="text-sm leading-relaxed text-[#68645D] lg:col-span-7">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
