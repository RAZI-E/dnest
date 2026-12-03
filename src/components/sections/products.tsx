import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { AddToCartButton } from "@/components/add-to-cart-button";
import { Button } from "@/components/ui/button";
import { formatINR, products } from "@/lib/products";

export function Products() {
  return (
    <section id="flavours" className="bg-[#F5F0E8] pt-14 sm:pt-20 lg:pt-24">
      {/* Section Header */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-12 sm:mb-16 text-left">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#101114] tracking-[-0.025em]">
          Pick your favourite chocolate jar
        </h2>
        <p className="mt-3 max-w-xl text-base sm:text-lg text-[#542D29] leading-relaxed">
          Three recipes, hand-poured in 500g glass jars with pure cocoa butter, honest ingredients, and zero preservatives.
        </p>
      </div>

      {/* Three Full-Width Flavour Bands */}
      <div className="flex flex-col">
        {products.map((p, index) => {
          const isEven = index % 2 === 1;

          return (
            <div
              key={p.slug}
              className="w-full border-t border-[#101114]/10 py-12 sm:py-20 lg:py-24"
              style={{ backgroundColor: p.accentBg }}
            >
              <div className="mx-auto max-w-6xl px-5 sm:px-6">
                <div
                  className={`flex flex-col md:grid md:items-center gap-8 lg:gap-16 md:grid-cols-2 ${
                    isEven ? "md:grid-flow-dense" : ""
                  }`}
                >
                  {/* Jar Shot: On top at 4:5 on mobile */}
                  <div
                    className={`relative mx-auto w-full max-w-[280px] sm:max-w-[380px] lg:max-w-[440px] flex items-center justify-center ${
                      isEven ? "md:col-start-2" : ""
                    }`}
                  >
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-full opacity-20 blur-2xl bg-[#DCE7F2]"
                    />
                    <div
                      className="relative z-10 w-full aspect-[4/5] sm:aspect-square rounded-2xl p-4 sm:p-7 border border-[#101114]/8 shadow-xs flex items-center justify-center"
                      style={{ backgroundColor: p.tint }}
                    >
                      <Link href={`/products/${p.slug}`} className="h-full w-full flex items-center justify-center">
                        <Image
                          src={p.image}
                          alt={`${p.name} — 500g jar`}
                          width={440}
                          height={440}
                          sizes="(max-width: 640px) 280px, (max-width: 1024px) 380px, 440px"
                          className="h-full w-full object-contain drop-shadow-[0_16px_24px_rgba(16,17,20,0.18)] transition-transform duration-500 hover:scale-105"
                        />
                      </Link>
                    </div>
                  </div>

                  {/* Text and Actions */}
                  <div className={`text-left w-full ${isEven ? "md:col-start-1" : ""}`}>
                    {/* Flavour Name in DM Sans */}
                    <Link href={`/products/${p.slug}`}>
                      <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold text-[#101114] hover:text-[#183A63] transition-colors tracking-[-0.025em] leading-[1.08]">
                        {p.name}
                      </h3>
                    </Link>

                    {/* Sentence about taste */}
                    <p className="mt-3 sm:mt-4 text-base sm:text-lg text-[#101114]/85 leading-relaxed max-w-[46ch]">
                      {p.taste}
                    </p>

                    {/* Product-related details in Cocoa */}
                    <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-[#542D29] leading-relaxed max-w-[50ch]">
                      <span className="font-semibold">Ingredients:</span>{" "}
                      {p.ingredients}
                    </p>

                    {/* Price and Details */}
                    <div className="mt-5 sm:mt-8 flex items-baseline gap-2.5">
                      <span className="font-price text-2xl sm:text-3xl md:text-4xl font-semibold text-[#542D29]">
                        {formatINR(p.price)}
                      </span>
                      <span className="text-xs sm:text-base text-[#542D29]/80">
                        · {p.weight} · 100% vegetarian
                      </span>
                    </div>

                    {/* Actions: Add to Cart + View Details */}
                    <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3">
                      <AddToCartButton
                        slug={p.slug}
                        className="w-full sm:w-auto min-h-[48px] px-8 font-medium shadow-sm transition-all duration-200 hover:shadow-md"
                      />
                      <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="w-full sm:w-auto min-h-[48px] px-6 font-medium"
                      >
                        <Link href={`/products/${p.slug}`}>
                          <span>View details</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
