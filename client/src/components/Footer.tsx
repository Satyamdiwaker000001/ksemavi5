import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-[#141312] bg-[#EFECE5] px-6 pt-16 pb-10 text-[#141312] md:px-12">
      {/* Plate D: CONTOUR / ELEVATION LINES behind main columns */}
      <svg
        viewBox="0 0 800 200"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-44 w-full opacity-[0.06] lg:w-2/3"
        fill="none"
      >
        <path
          d="M0 160 Q 240 100 480 140 T 800 100"
          stroke="#141312"
          strokeWidth="1.2"
        />
        <path
          d="M0 120 Q 260 60 520 100 T 800 60"
          stroke="#141312"
          strokeWidth="1.2"
        />
        <circle cx="640" cy="95" r="4" fill="#FF4D00" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {/* Col 1 */}
          <div className="space-y-4 lg:border-r lg:border-[#D8D3C8] lg:pr-8">
            <p className="font-mono text-xs text-[#68645D]">
              Independent digital studio · India
            </p>
            <p className="font-serif text-3xl leading-tight text-[#141312]">
              Ideas have no summit.
            </p>
            <Link
              href="/contact"
              className="inline-block border-b border-[#141312] pb-0.5 font-mono text-xs font-bold uppercase transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
            >
              Start a project ↗
            </Link>
          </div>

          {/* Col 2 Explore */}
          <div className="space-y-2 lg:border-r lg:border-[#D8D3C8] lg:px-8">
            <h3 className="mb-3 font-mono text-xs font-bold tracking-wider uppercase">
              Explore
            </h3>
            <ul className="space-y-2 font-mono text-xs text-[#68645D]">
              <li>
                <Link href="/" className="hover:text-[#FF4D00]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#FF4D00]">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#FF4D00]">
                  Client work
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#FF4D00]">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FF4D00]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#FF4D00]">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 Legal */}
          <div className="space-y-2 lg:border-r lg:border-[#D8D3C8] lg:px-8">
            <h3 className="mb-3 font-mono text-xs font-bold tracking-wider uppercase">
              Legal
            </h3>
            <ul className="space-y-2 font-mono text-xs text-[#68645D]">
              <li>
                <Link href="/privacy" className="hover:text-[#FF4D00]">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#FF4D00]">
                  Terms
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4 Connect */}
          <div className="space-y-2 lg:pl-8">
            <h3 className="mb-3 font-mono text-xs font-bold tracking-wider uppercase">
              Connect
            </h3>
            <ul className="space-y-2 font-mono text-xs text-[#68645D]">
              <li className="text-[#141312]">Satyam Diwaker</li>
              <li>
                <a href="tel:+91997161338" className="hover:text-[#FF4D00]">
                  +91 997161338
                </a>
              </li>
              <li>
                <a
                  href="mailto:satyamdiwaker863@gmail.com"
                  className="hover:text-[#FF4D00]"
                >
                  satyamdiwaker863@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="relative z-10 mt-14 flex flex-col justify-between gap-4 border-t border-[#141312] bg-[#EFECE5] pt-6 font-mono text-xs text-[#68645D] sm:flex-row">
          <span>Ksemavi5 © 2026. Built in India.</span>
          <span>Built to go higher.</span>
        </div>
      </div>
    </footer>
  );
}
