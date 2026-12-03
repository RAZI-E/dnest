import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How D'nest handles customer contact and delivery details when you browse or order via WhatsApp.",
};

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <section className="bg-[#FFFFFF] py-14 sm:py-20 border-b border-[#101114]/10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6 text-[#101114]/85 leading-relaxed">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#183A63]">
              Policy
            </p>
            <h1 className="font-display mt-2 text-3xl sm:text-4xl font-semibold text-[#101114]">
              Privacy Policy
            </h1>
          </div>

          <div className="space-y-4 text-sm sm:text-base">
            <h2 className="font-display text-xl font-semibold text-[#101114]">
              1. Information We Collect
            </h2>
            <p>
              This website does not require account registration or store payment card details. Cart selections are saved locally in your browser. When you place an order via WhatsApp, we collect your name, phone number, and delivery address solely to fulfil your order.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#101114]">
              2. How We Use Your Details
            </h2>
            <p>
              Your contact and address information is used exclusively to confirm orders, coordinate courier delivery, and provide customer support. We never sell or rent customer data to third parties.
            </p>

            <h2 className="font-display text-xl font-semibold text-[#101114]">
              3. Contact
            </h2>
            <p>
              To request deletion or correction of any order details shared with us, reach out on WhatsApp or call {site.phone}.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
