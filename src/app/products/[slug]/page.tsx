import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";

import { SiteShell } from "@/components/site-shell";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { RazorpayCheckoutButton } from "@/components/razorpay-checkout-button";
import { SocialProof } from "@/components/sections/social-proof";
import { Button } from "@/components/ui/button";
import { formatINR, products, productUrl } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const others = products.filter((p) => p.slug !== product.slug);

  return (
    <SiteShell>
      <section className="bg-[#FFFFFF] py-10 sm:py-16 border-b border-[#101114]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#183A63] hover:underline mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Shop</span>
          </Link>

          <div className="grid gap-10 md:grid-cols-2 md:items-center lg:gap-16">
            {/* Image Stage */}
            <div
              className="rounded-2xl p-8 sm:p-12 border border-[#101114]/10 aspect-square flex items-center justify-center"
              style={{ backgroundColor: product.tint }}
            >
              <Image
                src={product.image}
                alt={`${product.name} — ${product.weight}`}
                width={480}
                height={480}
                priority
                className="h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(16,17,20,0.18)]"
              />
            </div>

            {/* Details */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#183A63]">
                {product.weight} · Handcrafted Small Batch
              </p>
              <h1 className="font-display mt-2 text-3xl sm:text-5xl font-semibold text-[#101114] tracking-[-0.025em]">
                {product.name}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#101114]/85 leading-relaxed">
                {product.taste}
              </p>
              <p className="mt-2 text-sm sm:text-base text-[#101114]/75 leading-relaxed">
                {product.description}
              </p>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-price text-3xl sm:text-4xl font-semibold text-[#542D29]">
                  {formatINR(product.price)}
                </span>
                <span className="text-sm text-[#542D29]/80">
                  Inclusive of taxes · {product.weight}
                </span>
              </div>

              {/* Highlights */}
              <ul className="mt-6 flex flex-wrap gap-2">
                {product.highlights.map((h) => (
                  <li
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#DCE7F2]/60 px-3.5 py-1.5 text-xs font-medium text-[#183A63]"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* Actions */}
              <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
                <RazorpayCheckoutButton
                  amountInRupees={product.price}
                  description={`${product.name} (${product.weight})`}
                  label={`Buy Now · ${formatINR(product.price)}`}
                  className="w-full sm:w-auto sm:min-w-[200px]"
                />
                <AddToCartButton
                  slug={product.slug}
                  variant="outline"
                  className="w-full sm:w-auto px-7"
                />
                <Button asChild variant="outlineCocoa" size="lg" className="w-full sm:w-auto px-6">
                  <a
                    href={productUrl(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </Button>
              </div>

              {/* Cocoa Ingredients & Storage */}
              <div className="mt-8 border-t border-[#101114]/10 pt-6 space-y-3 text-sm text-[#542D29]">
                <p>
                  <span className="font-semibold">Ingredients:</span> {product.ingredients}
                </p>
                <p>
                  <span className="font-semibold">Shelf life &amp; storage:</span> 60 days from preparation. Store in a cool, dry place away from direct sunlight.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Flavours */}
      <section className="bg-[#F5F0E8] py-14 sm:py-16 border-b border-[#101114]/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#101114]">
            Explore other flavours
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/products/${o.slug}`}
                className="flex items-center gap-5 rounded-2xl border border-[#101114]/10 bg-[#FFFFFF] p-5 hover:shadow-md transition-shadow"
              >
                <div
                  className="h-24 w-24 rounded-xl p-2 shrink-0 flex items-center justify-center"
                  style={{ backgroundColor: o.tint }}
                >
                  <Image
                    src={o.image}
                    alt={o.name}
                    width={96}
                    height={96}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#101114]">
                    {o.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#101114]/75 line-clamp-2">
                    {o.tagline}
                  </p>
                  <p className="mt-2 font-price text-base font-semibold text-[#542D29]">
                    {formatINR(o.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SocialProof flavourSlug={product.slug} />
    </SiteShell>
  );
}
