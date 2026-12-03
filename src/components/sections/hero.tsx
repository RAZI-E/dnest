"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { MeltingChocolateButton } from "@/components/ui/melting-chocolate-button";
import { homepageCopy } from "@/lib/homepage-copy";

export function Hero() {
  const { hero } = homepageCopy;
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -14, y: ny * -10 });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative overflow-hidden bg-[#101114] text-[#F5F0E8] min-h-[86svh] flex items-end md:bg-[#F5F0E8] md:text-[#101114] md:min-h-[calc(100svh-104px)] md:items-center"
    >
      {/* Mobile Full-Bleed Vertical Craving Backdrop (< md) */}
      <div
        data-hero-visual
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden md:hidden"
      >
        <div data-hero-parallax className="relative -top-[10%] h-[120%] w-full">
          <div className="animate-hero-bg relative h-full w-full">
            <Image
              src="/images/hero-mobile-craving.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
        {/* Subtle top vignette + rich bottom scrim for crisp white/ivory typography */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#101114]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-[#101114]/80 via-40% to-transparent" />
      </div>

      {/* Desktop Full-Bleed Chocolate Splash Backdrop (>= md) */}
      <div
        data-hero-visual
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
      >
        <div data-hero-parallax className="relative -top-[10%] h-[120%] w-full">
          <div
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
            }}
            className="relative h-full w-full transition-transform duration-300 ease-out"
          >
            <div className="animate-hero-bg relative h-full w-full">
              <Image
                src="/images/hero-masterpiece.jpg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-right"
              />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0E8] via-[#F5F0E8]/80 via-44% to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F5F0E8] to-transparent" />
      </div>

      {/* Editorial Copy */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 pt-48 pb-10 sm:pt-56 sm:pb-12 md:py-20 lg:py-24">
        <div className="max-w-xl lg:max-w-2xl mx-auto md:mx-0 text-center md:text-left">
          <p
            data-hero-line
            className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#DCE7F2] md:text-[#183A63]"
          >
            {hero.eyebrow}
          </p>

          <h1 className="font-display mt-3 sm:mt-4 text-[2.5rem] sm:text-[3.75rem] lg:text-[5.25rem] font-semibold leading-[1.02] tracking-[-0.035em] text-[#FFFFFF] md:text-[#101114]">
            <span data-hero-line className="block">
              Life is better
            </span>
            <span data-hero-line className="block">
              with a little
            </span>
            <span
              data-hero-line
              className="font-editorial italic font-medium text-[#F5F0E8] md:text-[#542D29] block mt-0.5 sm:mt-1"
            >
              chocolate.
            </span>
          </h1>

          <p
            data-hero-line
            className="mt-3.5 sm:mt-6 mx-auto md:mx-0 max-w-[38ch] text-[15px] sm:text-lg leading-relaxed text-[#F5F0E8]/85 md:text-[#542D29]"
          >
            {hero.body}
          </p>

          <div
            data-hero-line
            className="mt-6 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <MeltingChocolateButton
              href={hero.primaryCta.href}
              label={hero.primaryCta.label}
            />
            <Button
              asChild
              variant="outlineLight"
              size="lg"
              className="w-full sm:w-auto min-h-[50px] px-7 text-xs sm:text-sm font-semibold tracking-wider md:hidden"
            >
              <Link href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </Link>
            </Button>
            <Button
              asChild
              variant="outlineCocoa"
              size="lg"
              className="hidden md:inline-flex w-auto min-h-[50px] px-7 text-sm font-semibold tracking-wider bg-[#F5F0E8]/75 backdrop-blur-xs mb-2"
            >
              <Link href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </Link>
            </Button>
          </div>

          <p
            data-hero-line
            className="mt-5 sm:mt-7 text-[11px] sm:text-xs font-medium tracking-wide text-[#F5F0E8]/65 md:text-[#542D29]/80"
          >
            500g Glass Jars · Pure Cocoa Butter · 100% Vegetarian · Small-Batch India
          </p>
        </div>
      </div>
    </section>
  );
}
