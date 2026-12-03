import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Phone, Clock, HelpCircle } from "lucide-react";

import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Support",
  description:
    "Reach D'nest customer support on WhatsApp or phone for order tracking, gifting enquiries, and product questions.",
};

export default function ContactPage() {
  const supportUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    "Hi D'nest! I have a question regarding an order.",
  )}`;

  return (
    <SiteShell>
      <section className="bg-[#F5F0E8] py-16 sm:py-24 border-b border-[#101114]/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#183A63]">
            Customer Support
          </p>
          <h1 className="font-display mt-3 text-3xl sm:text-5xl font-semibold text-[#101114] tracking-[-0.025em]">
            We&apos;re here to help
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#542D29] leading-relaxed">
            Every order and enquiry is handled directly by our team — no bots, no ticket queues.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#101114]/10 bg-[#FFFFFF] p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE7F2] text-[#183A63]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <h2 className="font-display mt-4 text-xl font-semibold text-[#101114]">
                  WhatsApp Concierge
                </h2>
                <p className="mt-2 text-sm text-[#101114]/80 leading-relaxed">
                  Fastest way to place an order, track dispatch, or ask about custom hampers.
                </p>
              </div>
              <Button asChild variant="navy" size="sm" className="mt-6 w-full">
                <a href={supportUrl} target="_blank" rel="noopener noreferrer">
                  Message on WhatsApp
                </a>
              </Button>
            </div>

            <div className="rounded-2xl border border-[#101114]/10 bg-[#FFFFFF] p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE7F2] text-[#183A63]">
                  <Phone className="h-5 w-5" />
                </div>
                <h2 className="font-display mt-4 text-xl font-semibold text-[#101114]">
                  Call Us
                </h2>
                <p className="mt-2 text-sm text-[#101114]/80 leading-relaxed">
                  Speak directly with our kitchen &amp; dispatch desk at {site.phone}.
                </p>
              </div>
              <Button asChild variant="outline" size="sm" className="mt-6 w-full">
                <a href={`tel:${site.phone.replace(/\s+/g, "")}`}>Call {site.phone}</a>
              </Button>
            </div>

            <div className="rounded-2xl border border-[#101114]/10 bg-[#FFFFFF] p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE7F2] text-[#183A63]">
                  <Clock className="h-5 w-5" />
                </div>
                <h2 className="font-display mt-4 text-xl font-semibold text-[#101114]">
                  Support Hours
                </h2>
                <p className="mt-2 text-sm text-[#101114]/80 leading-relaxed">
                  Monday to Saturday, 10:00 AM – 7:00 PM IST. Messages received after hours are answered first thing next morning.
                </p>
              </div>
              <Button asChild variant="outlineCocoa" size="sm" className="mt-6 w-full">
                <Link href="/faq">
                  <HelpCircle className="h-4 w-4" />
                  <span>Browse FAQs</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
