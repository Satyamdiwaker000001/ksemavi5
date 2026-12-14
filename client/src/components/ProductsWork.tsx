import Link from "next/link";

const ITEMS = [
  {
    title: "In-development tools",
    body: "Small SaaS utilities built in-house for daily engineering workflows.",
    tag: "IN PROGRESS",
  },
  {
    title: "Open-source modules",
    body: "Security and workflow components released publicly where useful.",
    tag: "PUBLIC",
  },
  {
    title: "Client work under NDA",
    body: "Custom builds and hardening engagements. Case notes published only with permission.",
    tag: "PRIVATE",
  },
];

export function ProductsWork() {
  return (
    <section
      id="products-work"
      className="border-b border-[#141312] px-6 py-20 md:px-12"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex items-baseline justify-between border-b border-[#D8D3C8] pb-4">
          <h2 className="font-mono text-xs font-bold tracking-widest text-[#141312] uppercase">
            Products &amp; Client Work
          </h2>
          <Link
            href="/products"
            className="font-mono text-xs text-[#68645D] uppercase transition-colors hover:text-[#FF4D00]"
          >
            View status ↗
          </Link>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#D8D3C8] border-y border-[#D8D3C8] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {ITEMS.map((item) => (
            <div key={item.title} className="p-6 lg:p-8">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-serif text-2xl text-[#141312]">
                  {item.title}
                </h3>
                <span className="font-mono text-[10px] tracking-wider text-[#FF4D00] uppercase">
                  {item.tag}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#68645D]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
