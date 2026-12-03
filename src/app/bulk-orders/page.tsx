import type { Metadata } from "next";
import { MessageCircle, PackageCheck, Palette, Truck } from "lucide-react";

import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bulk & Corporate Orders",
  description:
    "Corporate chocolate gifting, wedding favours, and bulk jar orders with custom branding and volume pricing from D'nest.",
};

const perks = [
  {
    icon: PackageCheck,
    title: "Volume pricing (10+ jars)",
    text: "Tiered pricing for corporate teams, events, and festive hampers starting at 10 jars.",
  },
  {
    icon: Palette,
    title: "Custom branding & tags",
    text: "Add your company logo, custom foil sleeves, ribbon colours, and personalised cards.",
  },
  {
    icon: Truck,
    title: "Multi-location India dispatch",
    text: "Shipped to a single office hub or directly to individual employee and client pin codes.",
  },
];

export default function BulkOrdersPage() {
  const bulkWhatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    "Hi D'nest! I'd like to enquire about a corporate / bulk order.",
  )}`;

  return (
    <SiteShell>
      <section className="bg-[#101114] text-[#F5F0E8] py-16 sm:py-24 border-b border-white/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DCE7F2]">
            Corporate &amp; Bulk Enquiries
          </p>
          <h1 className="font-display mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.025em] max-w-2xl">
            Bespoke chocolate hampers for teams, clients, and events
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#F5F0E8]/80 leading-relaxed">
            Make every milestone memorable with 500g glass jars of handcrafted, 100% vegetarian artisan chocolate — customised to your brand or occasion.
          </p>
          <div className="mt-8">
            <Button asChild variant="navyOnDark" size="lg">
              <a href={bulkWhatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                <span>Request Bulk Quote on WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F0E8] py-16 sm:py-20 border-b border-[#101114]/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {perks.map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.title}
                  className="rounded-2xl border border-[#101114]/10 bg-[#FFFFFF] p-6 shadow-xs"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE7F2] text-[#183A63]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display mt-4 text-xl font-semibold text-[#101114]">
                    {perk.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#101114]/80 leading-relaxed">
                    {perk.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl bg-[#FFFFFF] border border-[#101114]/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#101114]">
                Need samples or a custom assortment?
              </h2>
              <p className="mt-1.5 text-sm text-[#542D29]">
                Share your jar count, preferred flavours, and delivery timeline on WhatsApp or call {site.phone}.
              </p>
            </div>
            <Button asChild variant="navy" className="shrink-0">
              <a href={bulkWhatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                <span>Chat with us</span>
              </a>
            </Button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
