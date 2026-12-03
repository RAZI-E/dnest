import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { homepageCopy } from "@/lib/homepage-copy";

export function SensoryIntro() {
  const { brandIntro } = homepageCopy;

  return (
    <section className="relative overflow-hidden bg-[#101114] text-[#F5F0E8]">
      {/* Liquid Chocolate Drip Edge (visible on desktop Warm Ivory -> Z-Black transition) */}
      <div
        data-drip
        aria-hidden
        className="relative z-20 hidden md:block w-full overflow-hidden leading-none text-[#F5F0E8]"
      >
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 sm:h-16 md:h-20 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H1440V22C1395 22 1380 68 1340 68C1300 68 1285 24 1235 24C1185 24 1170 86 1120 86C1070 86 1055 20 995 20C935 20 920 62 870 62C820 62 805 18 745 18C685 18 665 92 610 92C555 92 535 24 475 24C415 24 395 72 345 72C295 72 280 20 220 20C160 20 140 78 90 78C40 78 25 22 0 22V0Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Macro Chocolate Melt Background with Subtle Parallax */}
      <div className="absolute inset-0 z-0 opacity-45">
        <div data-parallax className="relative h-full w-full">
          <Image
            src="/images/sensory-melt.jpg"
            alt="Rich melted dark chocolate swirling in glossy waves"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[#101114] via-[#101114]/80 to-[#101114]/45"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-28 lg:py-36">
        <div data-reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DCE7F2]">
            {brandIntro.eyebrow}
          </p>

          <h2 className="font-editorial mt-4 text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-[-0.02em] text-[#F5F0E8]">
            {brandIntro.headline}
          </h2>

          <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-[#F5F0E8]/85 max-w-[50ch]">
            {brandIntro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-9">
            <Button
              asChild
              variant="navyOnDark"
              size="lg"
              className="px-8 text-xs sm:text-sm font-semibold tracking-wider"
            >
              <Link href={brandIntro.cta.href}>
                <span>{brandIntro.cta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
