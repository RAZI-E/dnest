import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description:
    "Dispatch timelines, pan-India delivery coverage, and warm-weather packaging for D'nest homemade chocolate jars.",
};

export default function ShippingPolicyPage() {
  return (
    <SiteShell>
      <section className="bg-[#FFFFFF] py-14 sm:py-20 border-b border-[#101114]/10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6 text-[#101114]/85 leading-relaxed">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#183A63]">
              Policy
            </p>
            <h1 className="font-display mt-2 text-3xl sm:text-4xl font-semibold text-[#101114]">
              Shipping Policy
            </h1>
          </div>

          <div className="space-y-4 text-sm sm:text-base">
            <h2 className="font-display text-xl font-semibold text-[#101114]">
              1. Fresh Batch Dispatch
            </h2>
            <p>
              All D&apos;nest chocolate jars are prepared in small batches. Confirmed orders are freshly packed and dispatched within 24 to 48 business hours.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#101114]">
              2. Delivery Timelines
            </h2>
            <p>
              We ship across serviceable Indian pin codes via trusted express courier partners. Standard delivery typically takes 3 to 5 business days depending on your city.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#101114]">
              3. Protective Glass Jar Packaging
            </h2>
            <p>
              Every 500g glass jar is cushioned in multi-layer protective wrapping to prevent transit breakage. During warmer months, we take extra insulation precautions to protect chocolate texture.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#101114]">
              4. Tracking &amp; Support
            </h2>
            <p>
              Tracking details are shared directly on your WhatsApp thread once dispatched. For urgent delivery updates, message us or call {site.phone}.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
