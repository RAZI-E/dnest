import type { Metadata } from "next";
import Link from "next/link";
import { Gift, Heart, Sparkles, Building2, MessageCircle } from "lucide-react";

import { SiteShell } from "@/components/site-shell";
import { GiftingBanner } from "@/components/sections/gifting-banner";
import { SocialProof } from "@/components/sections/social-proof";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gifting & Hampers",
  description:
    "Occasion-led artisanal chocolate gifting for weddings, Diwali, birthdays, and corporate milestones by D'nest.",
};

const occasions = [
  {
    icon: Sparkles,
    title: "Festive & Diwali Hampers",
    description:
      "Heavy glass jars sealed in custom festive sleeves, ribbon accents, and personalised greeting cards for family and friends.",
    cta: "Plan festive gifting",
  },
  {
    icon: Heart,
    title: "Weddings & Trousseau",
    description:
      "Bespoke chocolate favours and welcome-room jars tailored with couple monograms and coordinated colour ribbons.",
    cta: "Enquire for weddings",
  },
  {
    icon: Gift,
    title: "Birthdays & Anniversaries",
    description:
      "Send a single signature jar or the complete 1.5 kg trio collection directly to their doorstep with a handwritten note.",
    cta: "Send a gift jar",
  },
  {
    icon: Building2,
    title: "Corporate Milestones",
    description:
      "Memorable, 100% vegetarian client and team gifts with custom branding and multi-address dispatch across India.",
    cta: "Explore bulk gifting",
    href: "/bulk-orders",
  },
];

export default function GiftingPage() {
  return (
    <SiteShell>
      {/* Intro */}
      <section className="bg-[#F5F0E8] py-14 sm:py-20 border-b border-[#101114]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#183A63]">
            Occasion-Led Discovery
          </p>
          <h1 className="font-editorial mt-3 text-3xl sm:text-5xl font-medium text-[#101114] tracking-[-0.02em] max-w-2xl">
            Thoughtful chocolate gifts for every Indian celebration
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#542D29] leading-relaxed">
            Every D&apos;nest 500g glass jar is crafted in small batches and finished to look like a keepsake on any celebration table.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {occasions.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#101114]/10 bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DCE7F2] text-[#183A63]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-display mt-5 text-xl sm:text-2xl font-semibold text-[#101114]">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-sm sm:text-base text-[#101114]/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    {item.href ? (
                      <Button asChild variant="outline" size="sm">
                        <Link href={item.href}>{item.cta}</Link>
                      </Button>
                    ) : (
                      <Button asChild variant="navy" size="sm">
                        <a
                          href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
                            `Hi D'nest! I'd like to enquire about ${item.title}.`,
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>{item.cta}</span>
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <GiftingBanner />
      <SocialProof />
    </SiteShell>
  );
}
