const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export function Sidebar() {
  return (
    <aside className="flex flex-col justify-between border-b border-[#111111] bg-[#F4F1EA] p-6 lg:sticky lg:top-0 lg:col-span-3 lg:h-screen lg:border-r lg:border-b-0 lg:p-10">
      {/* Top: Ksemavi5 Logo */}
      <a
        href="#"
        className="font-serif text-3xl tracking-tight text-[#111111] select-none"
      >
        Ksemavi<span className="text-[#FF4500]">5</span>
      </a>

      {/* Middle: Stacked Nav Links */}
      <nav className="my-8 flex flex-row flex-wrap gap-5 lg:my-0 lg:flex-col lg:gap-4">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="font-mono text-xs tracking-widest text-[#111111] uppercase transition-colors hover:text-[#FF4500]"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Bottom: Start a project */}
      <div>
        <a
          href="mailto:vayumishra0199@gmail.com"
          className="inline-block border-b-2 border-[#111111] pb-1 font-mono text-xs font-bold tracking-widest text-[#111111] uppercase transition-colors hover:border-[#FF4500] hover:text-[#FF4500]"
        >
          Start a project
        </a>
      </div>
    </aside>
  );
}
