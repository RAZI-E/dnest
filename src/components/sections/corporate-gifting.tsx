import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { homepageCopy } from "@/lib/homepage-copy";
import { products } from "@/lib/products";

export function CorporateGifting() {
  const { corporateGifting } = homepageCopy;

  return (
    <section className="bg-[#F5F0E8] py-16 sm:py-24 border-b border-[#101114]/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          data-reveal
          className="rounded-3xl bg-[#101114] text-[#F5F0E8] border border-white/10 p-7 sm:p-12 lg:p-14 grid gap-10 md:grid-cols-[1.15fr_0.85fr] items-center shadow-xl"
        >
          {/* Left: Professional Corporate Gifting Copy */}
          <div className="text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DCE7F2]">
              {corporateGifting.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FFFFFF] tracking-[-0.025em] leading-[1.08]">
              {corporateGifting.headline}
            </h2>
            <div className="mt-4 space-y-3 text-base text-[#F5F0E8]/80 max-w-[44ch] leading-relaxed">
              {corporateGifting.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8">
              <Button
                asChild
                variant="navyOnDark"
                size="lg"
                className="px-8 text-xs sm:text-sm font-semibold tracking-wider transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Link href={corporateGifting.cta.href}>
                  <span>{corporateGifting.cta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right: Clean Trio Packaging Arrangement */}
          <div className="rounded-2xl bg-[#F5F0E8] p-6 sm:p-8 flex items-end justify-center -space-x-6 sm:-space-x-8">
            {products.map((p, idx) => (
              <div
                key={p.slug}
                className={`relative aspect-square ${
                  idx === 1 ? "w-28 sm:w-36 z-20" : "w-24 sm:w-32 z-10"
                }`}
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="144px"
                  className="object-contain drop-shadow-[0_12px_18px_rgba(16,17,20,0.22)]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
