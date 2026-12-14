import Image from "next/image";
import Link from "next/link";
import satyamPortrait from "@/assets/satyam.png";

const META = [
  { label: "FOUNDER", value: "Satyam Diwaker" },
  { label: "BASE", value: "India" },
  { label: "FOCUS", value: "Web apps, backend, security review" },
];

export function AboutFounder() {
  return (
    <section className="border-b border-[#141312]/25 px-6 py-16 md:px-12">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        {/* Left: Bio & Meta */}
        <div className="lg:col-span-7">
          <p className="font-mono mb-3 text-xs tracking-widest text-[#68645D] uppercase">
            About the founder
          </p>
          <h2 className="font-serif mb-6 text-4xl tracking-tight text-[#141312] md:text-5xl">
            Satyam Diwaker
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-[#141312]/85">
            I am Satyam Diwaker, founder of Ksemavi5. I build web applications,
            backend systems, and AI-assisted tools, and I run security reviews
            before software goes live. For larger builds, design and QA support
            is brought in per project when needed.
          </p>

          <dl className="mt-8 divide-y divide-[#141312]/20 border-y border-[#141312]/20">
            {META.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 py-3"
              >
                <dt className="font-mono text-[11px] tracking-widest text-[#68645D] uppercase">
                  {row.label}
                </dt>
                <span
                  aria-hidden="true"
                  className="hidden flex-1 border-b border-dotted border-[#141312]/25 sm:block"
                />
                <dd className="font-mono text-xs text-[#141312] text-right">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <Link
              href="/about"
              className="inline-block border-b border-[#141312] pb-1 font-mono text-xs font-bold tracking-wider text-[#141312] uppercase transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
            >
              Read full profile &amp; stack ↗
            </Link>
          </div>
        </div>

        {/* Right: Portrait Plate */}
        <div className="flex justify-start lg:col-span-5 lg:justify-end">
          <figure className="w-full max-w-[300px] border border-[#D8D3C8] bg-[#EFECE5] p-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D8D3C8] bg-[#EFECE5]">
              <Image
                src={satyamPortrait}
                alt="Satyam Diwaker — Founder, Ksemavi5"
                fill
                className="object-cover object-top mix-blend-multiply grayscale contrast-110 sepia-[0.12]"
              />
            </div>
            <figcaption className="font-mono mt-3 flex items-center justify-between gap-2 border-t border-[#D8D3C8] pt-2.5 text-[10px] tracking-wider text-[#68645D] uppercase">
              <span>SATYAM DIWAKER</span>
              <span>FOUNDER · INDIA</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
