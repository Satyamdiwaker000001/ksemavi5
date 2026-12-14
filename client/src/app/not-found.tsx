import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-start justify-center bg-[#050505] px-10 text-[#F5F5F5] md:px-24">
      <p className="font-mono text-xs tracking-widest text-[#888888] uppercase">
        [ 404 ]
      </p>
      <h1 className="font-serif mt-4 text-6xl tracking-tight md:text-8xl">
        Page not found.
      </h1>
      <Link
        href="/"
        className="mt-8 font-mono text-xs tracking-wider text-[#F5F5F5] uppercase underline decoration-[#222222] underline-offset-8 transition-colors hover:text-[#FF5A00] hover:decoration-[#FF5A00]"
      >
        Return home →
      </Link>
    </div>
  );
}
