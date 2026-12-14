const FAQS = [
  {
    q: "What won't we claim?",
    a: "No 'military-grade' security. No certifications we don't hold. No team size we can't show. No numbers we can't source.",
  },
  {
    q: "How do we work?",
    a: "Direct engineering without layers. Clear scope, readable codebases, and systems built to survive real traffic.",
  },
];

export function AboutFaq() {
  return (
    <section id="about" className="px-6 py-20 md:px-14">
      <p className="mb-8 font-mono text-xs tracking-widest text-[#111111]/60 uppercase">
        [ ABOUT ]
      </p>

      <p className="max-w-2xl text-base leading-relaxed text-[#111111] first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-none">
        Ksemavi5 is an independent digital studio in India led by Vayu Nandan
        Mishra. We build custom software, harden production systems, and ship
        focused SaaS utilities without inflated claims.
      </p>

      <div id="faq" className="mt-20 border-t border-[#111111] pt-12">
        <p className="mb-8 font-mono text-xs tracking-widest text-[#111111]/60 uppercase">
          [ FAQ ]
        </p>

        <div className="space-y-8">
          {FAQS.map((item) => (
            <div key={item.q} className="border-b border-[#111111]/20 pb-6">
              <h3 className="font-serif text-2xl text-[#111111]">{item.q}</h3>
              <p className="mt-2 max-w-2xl font-mono text-xs leading-relaxed text-[#111111]/80">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
