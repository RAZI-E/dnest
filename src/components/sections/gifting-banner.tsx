import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { homepageCopy } from "@/lib/homepage-copy";

export function GiftingBanner() {
  const { gifting } = homepageCopy;

  return (
    <section
      id="gift-set"
      className="relative overflow-hidden bg-[#542D29] text-[#F5F0E8] py-16 sm:py-24 lg:py-28 border-b border-white/10"
    >
      {/* Warm Golden Rim Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(245,240,232,0.14)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 md:items-center lg:gap-16">
          {/* Left: Large Chocolate Gift Box Photography */}
          <div
            data-reveal
            className="relative aspect-[4/3.8] w-full overflow-hidden rounded-3xl border border-[#F5F0E8]/15 shadow-2xl"
          >
            <Image
              src="/images/gifting-box.jpg"
              alt="D Nest artisanal chocolate gift box tied with a royal navy ribbon"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          {/* Right: Two-Stage Editorial Headline & Gifting CTA */}
          <div data-reveal className="text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DCE7F2]">
              {gifting.eyebrow}
            </p>
            <h2 className="font-editorial mt-4 text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]">
              Some feelings are better{" "}
              <span className="italic text-[#DCE7F2]">wrapped in chocolate.</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#F5F0E8]/85 max-w-[44ch]">
              {gifting.body}
            </p>

            <div className="mt-8">
              <Button
                asChild
                variant="softBlue"
                size="lg"
                className="px-8 text-xs sm:text-sm font-semibold tracking-wider shadow-md"
              >
                <Link href={gifting.cta.href}>
                  <span>{gifting.cta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
