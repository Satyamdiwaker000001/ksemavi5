import Link from "next/link";

export function AboutFounder() {
  return (
    <section className="border-b border-[#141312] px-6 py-20 md:px-12">
      <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="font-mono mb-4 text-xs tracking-widest text-[#68645D] uppercase">
            About
          </p>
          <p className="font-serif text-3xl leading-snug text-[#141312]">
            Satyam Diwaker leads Ksemavi5 as an independent digital studio in
            India. Design and QA support is brought in per project when needed.
          </p>
        </div>

        <Link
          href="/about"
          className="inline-block w-fit border-b border-[#141312] pb-1 font-mono text-xs font-bold tracking-wider text-[#141312] uppercase transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
        >
          About the studio ↗
        </Link>
      </div>
    </section>
  );
}
