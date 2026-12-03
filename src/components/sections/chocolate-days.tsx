"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { AddToCartButton } from "@/components/add-to-cart-button";
import { Button } from "@/components/ui/button";
import { formatINR, products } from "@/lib/products";

export function ChocolateDays() {
  const [featured, second, third] = products;
  const [showBrokenMobile, setShowBrokenMobile] = useState(false);

  return (
    <section
      id="flavours"
      className="bg-[#FFFFFF] text-[#101114] py-16 sm:py-24 lg:py-32 border-b border-[#101114]/10 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* 1. Emotional Editorial Hook */}
        <div className="max-w-3xl text-left mb-12 sm:mb-20">
          <p
            data-cd-line
            className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#183A63]"
          >
            THE D NEST COLLECTION 01 — DISCOVER
          </p>

          <h2 className="font-display mt-4 text-[2.25rem] sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-[-0.03em] text-[#101114]">
            <span data-cd-line className="block">
              GOOD DAYS.
            </span>
            <span data-cd-line className="block">
              BAD DAYS.
            </span>
            <span
              data-cd-line
              className="font-editorial italic font-medium text-[#542D29] block mt-1"
            >
              CHOCOLATE DAYS.
            </span>
          </h2>

          <p
            data-cd-line
            className="mt-4 sm:mt-5 max-w-[44ch] text-base sm:text-lg leading-relaxed text-[#542D29]"
          >
            Whatever the day looks like, there&apos;s always room for chocolate.
          </p>
        </div>

        {/* 2. Featured Product — Oversized Asymmetrical Focal Stage */}
        <div className="grid gap-8 md:grid-cols-[1.25fr_0.75fr] md:items-center lg:gap-14 mb-16 sm:mb-24 lg:mb-28">
          <div data-cd-featured className="relative">
            <div className="group relative aspect-[4/3.8] sm:aspect-[16/11] w-full overflow-hidden rounded-3xl bg-[#F5F0E8] flex items-center justify-center">
              {/* Primary Jar Image */}
              <Image
                src={featured.image}
                alt={`${featured.name} — ${featured.weight}`}
                width={520}
                height={520}
                sizes="(max-width: 768px) 92vw, 60vw"
                className={`h-[82%] w-[82%] object-contain drop-shadow-[0_22px_34px_rgba(16,17,20,0.18)] transition-all duration-500 ${
                  showBrokenMobile
                    ? "opacity-0 scale-95 md:opacity-100 md:scale-100"
                    : "opacity-100 scale-100"
                } md:group-hover:opacity-0 md:group-hover:scale-105`}
              />

              {/* Secondary Broken-Open Chocolate Photo (Hover on Desktop, Tap Toggle on Mobile) */}
              <Image
                src="/images/peanut-broken.jpg"
                alt="Handcrafted peanut chocolate broken open revealing roasted peanuts and gooey cocoa"
                fill
                sizes="(max-width: 768px) 92vw, 60vw"
                className={`object-cover transition-all duration-500 ${
                  showBrokenMobile
                    ? "opacity-100 scale-105 md:opacity-0 md:scale-100"
                    : "opacity-0 scale-100"
                } md:group-hover:opacity-100 md:group-hover:scale-105`}
              />

              {/* Subtle Desktop Hover Hint */}
              <span
                aria-hidden
                className="hidden md:inline-flex pointer-events-none absolute bottom-4 left-4 rounded-full bg-[#101114]/75 backdrop-blur-xs px-3 py-1 text-[11px] font-medium text-[#F5F0E8] transition-opacity duration-300 group-hover:opacity-0"
              >
                Hover to break open
              </span>

              {/* Mobile Tap Toggle Pill */}
              <button
                type="button"
                onClick={() => setShowBrokenMobile((prev) => !prev)}
                className="md:hidden absolute bottom-3.5 right-3.5 z-10 rounded-full bg-[#101114]/85 backdrop-blur-xs px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#F5F0E8] shadow-sm active:scale-95 cursor-pointer"
              >
                {showBrokenMobile ? "View Jar" : "Break It Open"}
              </button>
            </div>
          </div>

          {/* Featured Product Minimal Editorial Details */}
          <div data-reveal className="text-left space-y-4">
            <p className="font-editorial italic text-xl sm:text-2xl text-[#542D29]">
              A little more indulgence.
            </p>
            <Link href={`/products/${featured.slug}`} className="block group">
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#101114] group-hover:text-[#183A63] transition-colors tracking-[-0.02em]">
                {featured.name}
              </h3>
            </Link>
            <p className="text-sm sm:text-base text-[#101114]/80 leading-relaxed max-w-[36ch]">
              {featured.taste}
            </p>
            <div className="flex items-baseline gap-2.5 pt-1">
              <span className="font-price text-2xl sm:text-3xl font-semibold text-[#542D29]">
                {formatINR(featured.price)}
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#542D29]/75">
                · {featured.weight}
              </span>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <AddToCartButton
                slug={featured.slug}
                className="w-full sm:w-auto px-7 text-xs font-semibold tracking-wider"
              />
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto px-6 text-xs font-semibold">
                <Link href={`/products/${featured.slug}`}>View jar</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* 3. Two Supporting Products — Asymmetrical Proportions */}
        <div className="grid gap-12 md:grid-cols-2 md:gap-12 lg:gap-20 items-start">
          {/* Product Two (Taller Portrait Stage) */}
          <article data-cd-left className="group text-left">
            <Link
              href={`/products/${second.slug}`}
              className="relative block aspect-[4/4.3] w-full overflow-hidden rounded-3xl bg-[#F5F0E8] p-8 flex items-center justify-center"
            >
              <Image
                src={second.image}
                alt={`${second.name} — ${second.weight}`}
                width={420}
                height={420}
                sizes="(max-width: 768px) 92vw, 45vw"
                className="h-[82%] w-[82%] object-contain drop-shadow-[0_18px_28px_rgba(16,17,20,0.16)] transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <div className="mt-6 space-y-2.5">
              <p className="font-editorial italic text-lg text-[#542D29] transition-transform duration-300 group-hover:translate-x-1">
                Your next favourite bite.
              </p>
              <Link href={`/products/${second.slug}`} className="block">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#101114] group-hover:text-[#183A63] transition-colors">
                  {second.name}
                </h3>
              </Link>
              <p className="text-sm text-[#101114]/80 max-w-[38ch] leading-relaxed">
                {second.taste}
              </p>
              <div className="flex items-baseline gap-2 pt-1">
                <span className="font-price text-xl sm:text-2xl font-semibold text-[#542D29]">
                  {formatINR(second.price)}
                </span>
                <span className="text-xs text-[#542D29]/75">· {second.weight}</span>
              </div>
              <div className="pt-2">
                <AddToCartButton
                  slug={second.slug}
                  size="default"
                  className="w-full sm:w-auto px-7 text-xs font-semibold tracking-wider"
                />
              </div>
            </div>
          </article>

          {/* Product Three (Offset Asymmetrical Stage on Soft Blue Tint) */}
          <article data-cd-right className="group text-left md:mt-20">
            <Link
              href={`/products/${third.slug}`}
              className="relative block aspect-[4/3.5] w-full overflow-hidden rounded-3xl bg-[#DCE7F2]/45 p-8 flex items-center justify-center"
            >
              <Image
                src={third.image}
                alt={`${third.name} — ${third.weight}`}
                width={420}
                height={420}
                sizes="(max-width: 768px) 92vw, 45vw"
                className="h-[85%] w-[85%] object-contain drop-shadow-[0_18px_28px_rgba(16,17,20,0.16)] transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <div className="mt-6 space-y-2.5">
              <p className="font-editorial italic text-lg text-[#542D29] transition-transform duration-300 group-hover:translate-x-1">
                Hard to stop at one.
              </p>
              <Link href={`/products/${third.slug}`} className="block">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#101114] group-hover:text-[#183A63] transition-colors">
                  {third.name}
                </h3>
              </Link>
              <p className="text-sm text-[#101114]/80 max-w-[38ch] leading-relaxed">
                {third.taste}
              </p>
              <div className="flex items-baseline gap-2 pt-1">
                <span className="font-price text-xl sm:text-2xl font-semibold text-[#542D29]">
                  {formatINR(third.price)}
                </span>
                <span className="text-xs text-[#542D29]/75">· {third.weight}</span>
              </div>
              <div className="pt-2">
                <AddToCartButton
                  slug={third.slug}
                  size="default"
                  className="w-full sm:w-auto px-7 text-xs font-semibold tracking-wider"
                />
              </div>
            </div>
          </article>
        </div>

        {/* 4. Bottom Campaign CTA */}
        <div
          data-cd-cta
          className="mt-16 sm:mt-24 pt-10 border-t border-[#101114]/10 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#183A63]">
            MADE FOR YOUR CRAVINGS.
          </p>
          <Button
            asChild
            variant="navy"
            size="lg"
            className="w-full sm:w-auto px-8 text-xs sm:text-sm font-semibold tracking-wider"
          >
            <Link href="/shop">
              <span>EXPLORE ALL CHOCOLATES</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
