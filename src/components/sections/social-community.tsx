import Image from "next/image";

import { Button } from "@/components/ui/button";
import { homepageCopy } from "@/lib/homepage-copy";
import { products } from "@/lib/products";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const gallery = [
  {
    src: "/images/hero-chocolate.jpg",
    alt: "Breaking dark and milk chocolate bars",
    caption: "Fresh batch break",
  },
  {
    src: products[0].image,
    alt: products[0].name,
    caption: "Peanut crunch jar",
  },
  {
    src: "/images/story-craft.jpg",
    alt: "Pouring tempered chocolate into glass jars",
    caption: "Kitchen pour",
  },
  {
    src: products[1].image,
    alt: products[1].name,
    caption: "Shahi Gulkand jar",
  },
];

export function SocialCommunity() {
  const { socialCommunity } = homepageCopy;

  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-24 border-b border-[#101114]/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          data-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#183A63]">
              {socialCommunity.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-[#101114] tracking-[-0.025em]">
              {socialCommunity.headline}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#542D29] leading-relaxed">
              {socialCommunity.body}
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="shrink-0 text-xs font-semibold tracking-wider"
          >
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>{socialCommunity.cta.label}</span>
            </a>
          </Button>
        </div>

        <div
          data-stagger-group
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {gallery.map((item) => {
            const isProductPng = item.src.endsWith(".png");
            return (
              <a
                key={item.caption}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                data-stagger-item
                className="group relative aspect-square overflow-hidden rounded-2xl border border-[#101114]/10 bg-[#F5F0E8]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className={`transition-transform duration-500 group-hover:scale-105 ${
                    isProductPng ? "object-contain p-6" : "object-cover"
                  }`}
                />
                <div className="absolute inset-0 bg-[#101114]/65 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center p-4 text-center text-[#F5F0E8]">
                  <InstagramIcon className="h-5 w-5 text-[#DCE7F2] mb-2" />
                  <p className="text-xs font-semibold tracking-wider uppercase">
                    @dnestchocolates
                  </p>
                  <p className="mt-1 text-xs text-[#F5F0E8]/80">{item.caption}</p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
