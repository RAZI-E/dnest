import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

import { SiteShell } from "@/components/site-shell";
import { FAQ } from "@/components/sections/faq";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about D'nest homemade chocolates, ingredients, shelf life, WhatsApp ordering, and delivery across India.",
};

export default function FaqPage() {
  return (
    <SiteShell>
      <FAQ />
      <section className="bg-[#F5F0E8] py-12 sm:py-16 border-b border-[#101114]/10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#101114]">
              Still have a question?
            </h2>
            <p className="mt-1 text-sm text-[#542D29]">
              Reach our team directly on WhatsApp or visit our support page.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="navy" size="sm">
              <a href={site.catalogUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/contact">Contact Support</Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
