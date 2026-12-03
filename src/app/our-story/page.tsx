import type { Metadata } from "next";
import Link from "next/link";

import { SiteShell } from "@/components/site-shell";
import { WhyDnest } from "@/components/sections/why-dnest";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover D'nest's homemade small-batch chocolate craft, pure cocoa butter philosophy, and honest Indian ingredients.",
};

export default function OurStoryPage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="bg-[#101114] text-[#F5F0E8] py-16 sm:py-24 border-b border-white/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DCE7F2]">
            Brand &amp; Manufacturing Story
          </p>
          <h1 className="font-editorial mt-3 text-3xl sm:text-5xl font-medium tracking-[-0.02em] leading-[1.1]">
            Crafted in small kitchen batches, never on a factory line
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#F5F0E8]/80 leading-relaxed">
            D&apos;nest began with a simple kitchen conviction: chocolate should taste like real cocoa, roasted nuts, and slow-cooked Indian botanicals — never waxy palm oil or artificial essence.
          </p>
        </div>
      </section>

      {/* Craft Narrative */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20 border-b border-[#101114]/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-8 text-base sm:text-lg text-[#101114]/85 leading-relaxed">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101114]">
              Pure cocoa butter &amp; honest ingredients
            </h2>
            <p className="mt-3">
              Every batch starts with tempered pure cocoa butter and whole cocoa solids. Whether it is golden peanuts slow-roasted for crunch, sun-cooked Shahi gulkand infused with damask rose petals, or tart cranberries and raisins, each inclusion is folded by hand before the chocolate is poured warm into heavy 500g glass jars.
            </p>
          </div>

          <div className="rounded-2xl bg-[#DCE7F2]/45 border border-[#183A63]/15 p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-[#183A63]">
              Our kitchen standards
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-[#101114]/85">
              <li>• 100% pure vegetarian confectionery with zero animal fats</li>
              <li>• Zero palm oil, zero artificial preservatives, and zero synthetic gloss</li>
              <li>• Reusable 500g glass jars sealed fresh for 60-day shelf life</li>
              <li>• Dispatched within 24–48 hours of preparation across India</li>
            </ul>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Button asChild variant="navy" size="lg">
              <Link href="/shop">Explore the Jars</Link>
            </Button>
            <Button asChild variant="outlineCocoa" size="lg">
              <Link href="/gifting">Discover Gifting</Link>
            </Button>
          </div>
        </div>
      </section>

      <WhyDnest />
    </SiteShell>
  );
}
