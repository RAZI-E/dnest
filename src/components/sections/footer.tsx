"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";

import { homepageCopy } from "@/lib/homepage-copy";
import { site } from "@/lib/site";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#101114] pt-14 pb-[max(5.5rem,calc(4.5rem+env(safe-area-inset-bottom)))] sm:pb-14 text-[#F5F0E8] border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.9fr_1fr_1.3fr] items-start">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block transition-opacity hover:opacity-90">
              <Image
                src="/images/wordmark.png"
                alt={site.name}
                width={472}
                height={130}
                className="h-7 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F5F0E8]/75">
              {homepageCopy.footer.tagline}
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#DCE7F2]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F0E8]/75">
              {homepageCopy.footer.explore.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-[#DCE7F2] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#DCE7F2]">
              Customer Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F0E8]/75">
              {homepageCopy.footer.support.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-[#DCE7F2] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay Connected + Newsletter */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#DCE7F2]">
              Stay Connected
            </h3>
            <p className="mt-4 text-sm text-[#F5F0E8]/75">
              {homepageCopy.footer.newsletter.socialLine}
            </p>

            <p className="mt-5 font-display text-xs font-semibold uppercase tracking-wider text-[#F5F0E8]">
              {homepageCopy.footer.newsletter.heading}
            </p>
            <p className="mt-1.5 text-xs text-[#F5F0E8]/65 leading-relaxed">
              {homepageCopy.footer.newsletter.subtext}
            </p>

            {subscribed ? (
              <div className="mt-3 flex items-center gap-2 rounded-full border border-[#DCE7F2]/30 bg-[#183A63]/30 px-4 py-2.5 text-xs text-[#DCE7F2]">
                <Check className="h-4 w-4 shrink-0" />
                <span>You&apos;re on the list for sweet updates.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="mt-3 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-[#F5F0E8] placeholder:text-[#F5F0E8]/45 focus:border-[#DCE7F2] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#183A63] text-white hover:bg-[#1E497D] transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-[#F5F0E8]/55 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>{homepageCopy.footer.copyright}</p>
          <div className="flex items-center gap-6">
            {homepageCopy.footer.legal.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-[#DCE7F2] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
