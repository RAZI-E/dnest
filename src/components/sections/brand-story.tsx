import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { homepageCopy } from "@/lib/homepage-copy";

export function BrandStory() {
  const { brandStory } = homepageCopy;

  return (
    <section className="bg-[#101114] text-[#F5F0E8] py-16 sm:py-24 lg:py-28 border-b border-white/10 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 md:items-center lg:gap-16">
          {/* Left: Editorial Copy */}
          <div data-reveal className="text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DCE7F2]">
              {brandStory.eyebrow}
            </p>
            <h2 className="font-display mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#FFFFFF]">
              {brandStory.headline}
            </h2>

            <div className="mt-5 space-y-4 text-base sm:text-lg leading-relaxed text-[#F5F0E8]/80 max-w-[46ch]">
              {brandStory.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-8">
              <Button
                asChild
                variant="navyOnDark"
                size="lg"
                className="px-8 text-xs sm:text-sm font-semibold tracking-wider"
              >
                <Link href={brandStory.cta.href}>
                  <span>{brandStory.cta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right: Lifestyle / Manufacturing Imagery with Soft Mask & Parallax */}
          <div
            data-reveal
            className="relative aspect-[4/4.2] w-full overflow-hidden rounded-3xl border border-white/15 shadow-2xl"
          >
            <div data-parallax className="relative h-full w-full">
              <Image
                src="/images/story-craft.jpg"
                alt="Chocolatier pouring tempered chocolate into glass jars in an Indian kitchen"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
