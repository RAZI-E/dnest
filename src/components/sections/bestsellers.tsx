import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { AddToCartButton } from "@/components/add-to-cart-button";
import { Button } from "@/components/ui/button";
import { homepageCopy } from "@/lib/homepage-copy";
import { formatINR, products } from "@/lib/products";

export function Bestsellers() {
  const { bestsellers } = homepageCopy;

  return (
    <section
      id="flavours"
      className="bg-[#FFFFFF] py-16 sm:py-24 border-b border-[#101114]/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14"
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#183A63]">
              {bestsellers.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-[#101114] tracking-[-0.025em]">
              {bestsellers.headline}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#542D29] leading-relaxed">
              {bestsellers.body}
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="hidden md:inline-flex shrink-0 text-xs font-semibold tracking-wider"
          >
            <Link href={bestsellers.cta.href}>
              <span>{bestsellers.cta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div
          data-stagger-group
          className="grid gap-6 md:grid-cols-3 lg:gap-8"
        >
          {products.map((p) => (
            <article
              key={p.slug}
              data-stagger-item
              className="group flex flex-col justify-between rounded-2xl border border-[#101114]/10 bg-[#F5F0E8]/60 p-5 sm:p-6 transition-shadow duration-300 hover:shadow-md"
            >
              <div>
                <Link
                  href={`/products/${p.slug}`}
                  className="block rounded-xl bg-[#FFFFFF] p-6 aspect-square flex items-center justify-center overflow-hidden border border-[#101114]/5"
                >
                  <Image
                    src={p.image}
                    alt={`${p.name} — ${p.weight}`}
                    width={340}
                    height={340}
                    sizes="(max-width: 768px) 90vw, 30vw"
                    className="h-full w-full object-contain drop-shadow-[0_14px_20px_rgba(16,17,20,0.14)] transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                <Link href={`/products/${p.slug}`} className="block mt-5">
                  <h3 className="font-display text-2xl font-semibold text-[#101114] group-hover:text-[#183A63] transition-colors">
                    {p.name}
                  </h3>
                </Link>
                <p className="mt-2 text-sm text-[#101114]/80 leading-relaxed">
                  {p.tagline}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#101114]/10 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-price text-2xl font-semibold text-[#542D29]">
                    {formatINR(p.price)}
                  </span>
                  <span className="text-xs font-medium text-[#542D29]/80">
                    {p.weight}
                  </span>
                </div>

                <AddToCartButton
                  slug={p.slug}
                  className="w-full text-xs font-semibold tracking-wider"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <Button asChild variant="outline" size="lg" className="w-full text-xs font-semibold tracking-wider">
            <Link href={bestsellers.cta.href}>
              <span>{bestsellers.cta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
