import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { SiteShell } from "@/components/site-shell";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { SocialProof } from "@/components/sections/social-proof";
import { Button } from "@/components/ui/button";
import { formatINR, products } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop All Chocolate Jars",
  description:
    "Explore all D'nest 500g handcrafted chocolate jars: Peanut, Shahi Gulkand, and Mix Fruit. 100% vegetarian with pure cocoa butter.",
};

export default function ShopPage() {
  const trioPrice = products[0].price * 3;

  return (
    <SiteShell>
      {/* Page Hero */}
      <section className="bg-[#101114] text-[#F5F0E8] py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DCE7F2]">
            All Products &amp; Collections
          </p>
          <h1 className="font-display mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.025em]">
            Handcrafted 500g Chocolate Jars
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#F5F0E8]/80 leading-relaxed">
            Small-batch homemade chocolates made with pure cocoa butter, zero preservatives, and 100% vegetarian ingredients.
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="bg-[#F5F0E8] py-14 sm:py-20 border-b border-[#101114]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {products.map((p) => (
              <article
                key={p.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#101114]/10 bg-[#FFFFFF] p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <Link
                    href={`/products/${p.slug}`}
                    className="block rounded-xl p-6 aspect-square flex items-center justify-center mb-5"
                    style={{ backgroundColor: p.tint }}
                  >
                    <Image
                      src={p.image}
                      alt={`${p.name} — ${p.weight}`}
                      width={320}
                      height={320}
                      className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
                    />
                  </Link>

                  <Link href={`/products/${p.slug}`}>
                    <h2 className="font-display text-2xl font-semibold text-[#101114] hover:text-[#183A63] transition-colors">
                      {p.name}
                    </h2>
                  </Link>
                  <p className="mt-2 text-sm text-[#101114]/80 leading-relaxed">
                    {p.description}
                  </p>
                  <p className="mt-3 text-xs text-[#542D29] leading-relaxed">
                    <span className="font-semibold">Ingredients:</span> {p.ingredients}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#101114]/10 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="font-price text-2xl font-semibold text-[#542D29]">
                      {formatINR(p.price)}
                    </span>
                    <span className="text-xs text-[#542D29]/80">
                      {p.weight} · 100% veg
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <AddToCartButton slug={p.slug} className="w-full" />
                    <Button asChild variant="outline" size="sm" className="w-full">
                      <Link href={`/products/${p.slug}`}>
                        <span>View details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Complete Trio Collection Callout */}
          <div className="mt-12 rounded-2xl bg-[#101114] text-[#F5F0E8] p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#DCE7F2]">
                Complete Trio Collection
              </p>
              <h2 className="font-editorial mt-2 text-2xl sm:text-3xl font-medium">
                All three 500g signature jars — {formatINR(trioPrice)}
              </h2>
              <p className="mt-2 text-sm text-[#F5F0E8]/75 max-w-xl">
                Includes Peanut Chocolate, Gulkand Chocolate, and Mix Fruit Chocolate (1.5 kg total).
              </p>
            </div>
            <Button asChild variant="navyOnDark" size="lg" className="shrink-0">
              <a href={site.catalogUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                <span>Order Trio on WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>
      </section>

      <SocialProof />
    </SiteShell>
  );
}
