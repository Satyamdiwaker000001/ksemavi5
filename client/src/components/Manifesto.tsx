const NON_CLAIMS = [
  { index: "01", text: 'No "military-grade" security.' },
  { index: "02", text: "No certifications we don't hold." },
  { index: "03", text: "No team size we can't show." },
  { index: "04", text: "No numbers we can't source." },
];

export function Manifesto() {
  return (
    <section
      id="non-claims"
      className="border-b-2 border-[#141312] bg-[#EFECE5] px-6 py-16 md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-serif mb-12 text-5xl tracking-tight text-[#141312] md:text-6xl">
          What we won&apos;t claim.
        </h2>

        <div className="grid grid-cols-1 gap-8 border-t border-[#D8D3C8] pt-10 md:grid-cols-2">
          {NON_CLAIMS.map((item) => (
            <div key={item.index} className="flex items-baseline gap-4">
              <span className="font-mono text-xs text-[#FF4D00]">
                {item.index} —
              </span>
              <p className="font-serif text-2xl text-[#141312] md:text-3xl">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
