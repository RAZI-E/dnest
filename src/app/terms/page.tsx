import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of service, pricing, and ordering conditions for D'nest Homemade Chocolates.",
};

export default function TermsPage() {
  return (
    <SiteShell>
      <section className="bg-[#FFFFFF] py-14 sm:py-20 border-b border-[#101114]/10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6 text-[#101114]/85 leading-relaxed">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#183A63]">
              Legal
            </p>
            <h1 className="font-display mt-2 text-3xl sm:text-4xl font-semibold text-[#101114]">
              Terms &amp; Conditions
            </h1>
          </div>

          <div className="space-y-4 text-sm sm:text-base">
            <h2 className="font-display text-xl font-semibold text-[#101114]">
              1. Orders &amp; Pricing
            </h2>
            <p>
              All prices listed on {site.domain} are in Indian Rupees (INR). Orders are confirmed once payment is verified via our official WhatsApp channel ({site.phone}).
            </p>

            <h2 className="font-display text-xl font-semibold text-[#101114]">
              2. Allergens &amp; Ingredients
            </h2>
            <p>
              Our chocolates are 100% vegetarian and crafted in a kitchen that handles peanuts, tree nuts, dried fruits, and dairy/cocoa products. Please review ingredient lists carefully before ordering if you have food allergies.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#101114]">
              3. Custom &amp; Bulk Orders
            </h2>
            <p>
              Customised gifting and bulk orders require advance confirmation and agreed dispatch timelines prior to preparation.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
