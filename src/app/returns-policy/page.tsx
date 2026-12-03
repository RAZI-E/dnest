import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Returns & Refunds Policy",
  description:
    "Our policy on damaged jars, wrong items, and refund resolutions for D'nest homemade chocolates.",
};

export default function ReturnsPolicyPage() {
  return (
    <SiteShell>
      <section className="bg-[#FFFFFF] py-14 sm:py-20 border-b border-[#101114]/10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6 text-[#101114]/85 leading-relaxed">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#183A63]">
              Policy
            </p>
            <h1 className="font-display mt-2 text-3xl sm:text-4xl font-semibold text-[#101114]">
              Returns &amp; Refunds Policy
            </h1>
          </div>

          <div className="space-y-4 text-sm sm:text-base">
            <h2 className="font-display text-xl font-semibold text-[#101114]">
              1. Perishable Food Safety
            </h2>
            <p>
              Because D&apos;nest chocolates are fresh, preservative-free food products, we cannot accept general returns once a jar has been opened or delivered in good condition.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#101114]">
              2. Damaged or Incorrect Orders
            </h2>
            <p>
              If your jar arrives damaged in transit, with a broken seal, or if you received the wrong flavour, please share a clear photo or unboxing clip on WhatsApp ({site.phone}) within 24 hours of delivery.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#101114]">
              3. Replacements &amp; Refunds
            </h2>
            <p>
              Once verified, we will dispatch a free replacement jar immediately or process a full refund to your original UPI / bank account within 3 to 5 business days.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
