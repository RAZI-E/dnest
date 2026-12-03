import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { homepageCopy } from "@/lib/homepage-copy";
import { products } from "@/lib/products";

const moodMoments = [
  {
    moment: "3 PM Work Slump",
    line: "When emails pile up and you need a roasted, crunchy reset.",
    name: "Peanut Chocolate Jar",
    href: "/products/peanut-chocolate",
    image: products[0].image,
  },
  {
    moment: "Midnight Craving",
    line: "Quiet house, late-night comfort, and floral rose sweetness.",
    name: "Gulkand Chocolate Jar",
    href: "/products/gulkand-chocolate",
    image: products[1].image,
  },
  {
    moment: "Movie Night",
    line: "Feet up, lights low, and tart berry bursts in every spoon.",
    name: "Mix Fruit Chocolate Jar",
    href: "/products/mix-fruit-chocolate",
    image: products[2].image,
  },
  {
    moment: "Weekend Hosting",
    line: "Friends over, chai brewing, and three jars on the table.",
    name: "Complete Trio Collection",
    href: "/gifting",
    image: "/images/gifting-box.jpg",
  },
];

export function ShopCategories() {
  const { shopCategories } = homepageCopy;

  return (
    <section className="relative overflow-hidden bg-[#542D29] text-[#F5F0E8] py-16 sm:py-24 lg:py-28 border-b border-white/10">
      {/* Subtle warm cocoa depth glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[780px] max-w-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,17,20,0.45)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DCE7F2]">
              {shopCategories.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFFFFF] tracking-[-0.025em]">
              {shopCategories.headline}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#F5F0E8]/85 leading-relaxed">
              {shopCategories.body}
            </p>
          </div>

          <Button
            asChild
            variant="navyOnDark"
            size="lg"
            className="hidden md:inline-flex shrink-0 text-xs font-semibold tracking-wider"
          >
            <Link href={shopCategories.cta.href}>
              <span>{shopCategories.cta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Mobile horizontal swipe / Desktop 4-col staggered melting-chocolate cards */}
        <div
          data-stagger-group
          className="-mx-4 px-4 flex gap-4 overflow-x-auto pb-8 snap-x snap-mandatory sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 lg:pb-10"
        >
          {moodMoments.map((item, index) => {
            const isPhoto = item.image.endsWith(".jpg");
            const isOffset = index % 2 === 1;
            return (
              <Link
                key={item.name}
                href={item.href}
                data-stagger-item
                className={`group relative w-[76vw] max-w-[290px] sm:w-auto sm:max-w-none shrink-0 snap-start rounded-3xl bg-[#F5F0E8] text-[#101114] overflow-hidden flex flex-col justify-between shadow-xl transition-transform duration-300 hover:-translate-y-1.5 ${
                  isOffset ? "lg:translate-y-6" : ""
                }`}
              >
                {/* Melting Chocolate Top Cap + Organic Drips */}
                <div className="relative bg-gradient-to-b from-[#101114] via-[#261412] to-[#3B1D1A] px-5 pt-4 pb-3 text-[#F5F0E8]">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DCE7F2]">
                    0{index + 1} · {item.moment}
                  </p>

                  {/* Liquid Chocolate Drip Edge */}
                  <svg
                    aria-hidden
                    viewBox="0 0 280 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-0 -bottom-[22px] h-[24px] w-full origin-top transition-transform duration-300 ease-out group-hover:scale-y-115 motion-reduce:group-hover:scale-y-100 z-10"
                  >
                    <path
                      d="M0 0H280V6C262 6 256 20 245 20C234 20 228 6 214 6C198 6 192 26 180 26C168 26 162 8 146 8C130 8 124 18 112 18C100 18 94 5 78 5C62 5 55 24 44 24C33 24 27 8 14 8C6 8 3 6 0 6V0Z"
                      fill="#3B1D1A"
                    />
                  </svg>
                </div>

                {/* Product Visual */}
                <div className="relative aspect-[4/3.6] w-full pt-6 px-5 flex items-center justify-center overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill={isPhoto}
                    width={isPhoto ? undefined : 240}
                    height={isPhoto ? undefined : 240}
                    sizes="(max-width: 640px) 76vw, 25vw"
                    className={`transition-transform duration-500 group-hover:scale-105 ${
                      isPhoto
                        ? "object-cover mt-4 rounded-xl"
                        : "h-[82%] w-[82%] object-contain drop-shadow-[0_14px_20px_rgba(16,17,20,0.18)]"
                    }`}
                  />
                </div>

                {/* Real-Life Moment Copy & Product Link */}
                <div className="p-5 pt-3 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#101114] group-hover:text-[#183A63] transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#542D29]">
                      {item.line}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#101114]/10 flex items-center justify-between text-xs font-semibold text-[#183A63]">
                    <span>Taste this moment</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-4 md:hidden">
          <Button
            asChild
            variant="navyOnDark"
            size="lg"
            className="w-full text-xs font-semibold tracking-wider"
          >
            <Link href={shopCategories.cta.href}>
              <span>{shopCategories.cta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
