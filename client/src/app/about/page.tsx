import Image from "next/image";
import satyamPortrait from "@/assets/satyam.png";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const META_ROWS = [
  { label: "FOUNDER", value: "Satyam Diwaker" },
  { label: "BASE", value: "India" },
  { label: "FOCUS", value: "Web apps, backend, security review" },
  {
    label: "CONTACT",
    value: "09997161338 / satyamdiwaker863@gmail.com",
  },
];

const WORKING_STACK = [
  { label: "FRONTEND", value: "React.js, Next.js, JavaScript, Tailwind CSS" },
  { label: "BACKEND", value: "Node.js, Express.js, NestJS, FastAPI" },
  { label: "DATABASES", value: "MySQL, PostgreSQL, Prisma ORM" },
  { label: "AI & AUTOMATION", value: "Python, LangChain, LangGraph, Hugging Face" },
  { label: "ENVIRONMENT", value: "Git, GitHub, Docker, Linux" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#141312]">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-6 py-20 md:px-12">
        <p className="font-mono mb-4 text-xs tracking-widest text-[#68645D] uppercase">
          04 / ABOUT THE FOUNDER
        </p>
        <h2 className="font-serif mb-14 text-5xl tracking-tight md:text-7xl">
          Satyam Diwaker
        </h2>

        <div className="grid grid-cols-1 gap-12 border-t border-[#D8D3C8] pt-12 lg:grid-cols-12">
          {/* Left column (bio) */}
          <div className="space-y-6 text-base leading-relaxed text-[#141312]/85 lg:col-span-7">
            <p>
              I am Satyam Diwaker, founder of Ksemavi5. I build web
              applications, backend systems, and AI-assisted tools, and I run
              security reviews before software goes live.
            </p>
            <p>
              My background is in Computer Science. Most of my work sits across
              JavaScript and Python: frontend interfaces, APIs, databases, and
              automation.
            </p>
            <p>
              I work in written scopes and hand over documented code that keeps
              running after launch. For larger builds, design and QA support is
              brought in per project when needed.
            </p>

            <p className="font-serif pt-4 text-3xl text-[#141312] italic md:text-4xl">
              &ldquo;Ideas have no summit.&rdquo;
            </p>
          </div>

          {/* Right column (portrait plate + meta) */}
          <div className="space-y-8 lg:col-span-5">
            <figure className="w-full max-w-[320px] border border-[#D8D3C8] bg-[#EFECE5] p-4 lg:ml-auto">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D8D3C8] bg-[#EFECE5]">
                <Image
                  src={satyamPortrait}
                  alt="Satyam Diwaker — Founder, Ksemavi5 · India"
                  fill
                  className="object-cover object-top mix-blend-multiply grayscale contrast-110 brightness-95 sepia-[0.12]"
                />
              </div>
              <figcaption className="font-mono mt-3 flex justify-between border-t border-[#D8D3C8] pt-2.5 text-[10px] tracking-wider text-[#68645D] uppercase">
                <span>Satyam Diwaker — Founder, Ksemavi5</span>
                <span>India</span>
              </figcaption>
            </figure>

            <dl className="divide-y divide-[#D8D3C8] border-y border-[#D8D3C8]">
              {META_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline"
                >
                  <dt className="font-mono text-[11px] tracking-widest text-[#68645D] uppercase">
                    {row.label}
                  </dt>
                  <dd className="font-mono text-xs text-[#141312] sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Working Stack ledger */}
        <div className="mt-20 border-t border-[#141312] pt-12">
          <p className="font-mono mb-8 text-xs tracking-widest text-[#68645D] uppercase">
            Working Stack
          </p>

          <dl className="divide-y divide-[#D8D3C8] border-y border-[#D8D3C8]">
            {WORKING_STACK.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12"
              >
                <dt className="font-mono text-xs font-bold tracking-wider text-[#141312] uppercase sm:col-span-4">
                  {row.label}
                </dt>
                <dd className="font-mono text-xs text-[#68645D] sm:col-span-8">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </main>
      <Footer />
    </div>
  );
}
