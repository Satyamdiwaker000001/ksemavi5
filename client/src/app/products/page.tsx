import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const STATUS_LIST = [
  {
    index: "01",
    title: "In-development tools",
    status: "IN PROGRESS",
    description:
      "Small SaaS utilities built and maintained in-house for daily engineering workflows.",
    linkLabel: null,
    href: null,
  },
  {
    index: "02",
    title: "Open-source modules",
    status: "PUBLIC",
    description:
      "Security and workflow components released publicly where they help teams ship safer software.",
    linkLabel: "GitHub ↗",
    href: "https://github.com",
  },
  {
    index: "03",
    title: "Client work",
    status: "NDA",
    description:
      "Custom builds and hardening engagements delivered under NDA. Case notes are published only with client permission.",
    linkLabel: null,
    href: null,
  },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#141312]">
      <Navbar />
      <main className="mx-auto max-w-[1400px] px-6 py-20 md:px-12">
        <p className="font-mono mb-4 text-xs tracking-widest text-[#68645D] uppercase">
          Products &amp; Work
        </p>
        <h1 className="font-serif mb-16 text-5xl tracking-tight md:text-7xl">
          Current studio output.
        </h1>

        <div className="divide-y divide-[#D8D3C8] border-y border-[#D8D3C8]">
          {STATUS_LIST.map((item) => (
            <div
              key={item.index}
              className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12"
            >
              <span className="font-mono text-xs text-[#68645D] lg:col-span-1">
                {item.index}
              </span>
              <h2 className="font-serif text-3xl lg:col-span-4">{item.title}</h2>
              <p className="text-sm text-[#141312]/85 lg:col-span-5">
                {item.description}
              </p>
              <div className="flex items-baseline justify-between lg:col-span-2 lg:flex-col lg:items-end">
                <span className="font-mono text-[10px] tracking-wider text-[#FF4D00] uppercase">
                  {item.status}
                </span>
                {item.href && item.linkLabel && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs underline underline-offset-4 hover:text-[#FF4D00]"
                  >
                    {item.linkLabel}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
