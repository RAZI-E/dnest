const steps = [
  {
    step: "1",
    title: "Browse the catalog",
    sentence: "Tap any order button to open our official WhatsApp catalog with all three 500g flavours.",
  },
  {
    step: "2",
    title: "Select your jars",
    sentence: "Choose your flavours and quantities, then send your selected jars directly in chat.",
  },
  {
    step: "3",
    title: "Confirm and receive",
    sentence: "We share UPI details, confirm your delivery address, and dispatch your jars fresh across India.",
  },
];

export function HowToOrder() {
  return (
    <section id="how-to-order" className="bg-[#FFFFFF] py-16 sm:py-24 border-b border-[#101114]/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="max-w-2xl text-left mb-12 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#101114] tracking-[-0.025em] leading-[1.08]">
            Order in three easy steps
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#542D29] leading-relaxed">
            No accounts or downloads. Direct personal ordering through WhatsApp in under a minute.
          </p>
        </div>

        {/* Mobile Vertical Timeline (< md) */}
        <div className="relative pl-8 md:hidden text-left">
          {/* Continuous thin vertical Soft Blue line on the left */}
          <div
            aria-hidden
            className="absolute left-3.5 top-3.5 bottom-3.5 w-[2px] bg-[#DCE7F2]"
          />

          <ol className="space-y-8">
            {steps.map((s) => (
              <li key={s.step} className="relative flex items-start gap-4">
                {/* Small Royal Navy numeral on the vertical line */}
                <span className="absolute -left-8 flex h-7 w-7 items-center justify-center rounded-full bg-[#183A63] text-white font-price text-xs font-semibold ring-4 ring-[#FFFFFF]">
                  {s.step}
                </span>
                <div className="pt-0.5">
                  <h3 className="font-display text-lg font-semibold text-[#101114]">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#101114]/80">
                    {s.sentence}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Desktop Single Horizontal Sequence (>= md) */}
        <ol className="hidden md:grid md:grid-cols-3 gap-8 lg:gap-12 text-left relative pt-2">
          {/* Thin Soft Blue horizontal connecting line behind numerals */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-4 right-12 top-6 h-[2px] bg-[#DCE7F2] -z-0"
          />
          {steps.map((s) => (
            <li key={s.step} className="relative z-10 flex flex-col items-start">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#183A63] text-white font-price text-sm font-semibold shadow-xs">
                  {s.step}
                </span>
                <h3 className="font-display text-xl lg:text-2xl font-semibold text-[#101114]">
                  {s.title}
                </h3>
              </div>
              <p className="text-sm lg:text-base leading-relaxed text-[#101114]/80 max-w-[38ch]">
                {s.sentence}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
