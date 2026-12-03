import { HeartHandshake, Share2, Gift, Sparkles } from "lucide-react";
import { homepageCopy } from "@/lib/homepage-copy";

const icons = [HeartHandshake, Share2, Gift, Sparkles];

export function WhyDnest() {
  const { whyDnest } = homepageCopy;

  return (
    <section
      id="why-dnest"
      className="bg-[#F5F0E8] py-16 sm:py-24 border-b border-[#101114]/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-reveal className="max-w-2xl text-left mb-12 sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#183A63]">
            {whyDnest.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-[#101114] tracking-[-0.025em] leading-[1.08]">
            {whyDnest.headline}
          </h2>
        </div>

        <div
          data-stagger-group
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {whyDnest.pillars.map((pillar, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div
                key={pillar.title}
                data-stagger-item
                className="rounded-2xl border border-[#101114]/10 bg-[#FFFFFF] p-6 sm:p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCE7F2]/70 text-[#183A63]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-5 text-xl font-semibold text-[#101114]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#542D29]">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
