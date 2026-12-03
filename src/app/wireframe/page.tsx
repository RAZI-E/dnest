import type { Metadata } from "next";
import Link from "next/link";
import { homepageCopy } from "@/lib/homepage-copy";
import { formatINR, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Homepage Wireframe & Copy V1",
  description:
    "Lo-fi architectural wireframe blueprint and Homepage Copy V1 for D Nest.",
  robots: { index: false, follow: false },
};

function CrosshatchBox({
  label,
  sublabel,
  className = "h-56",
}: {
  label: string;
  sublabel?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center border-[1.5px] border-[#141413]/40 bg-[#EFECE4]/60 p-4 text-center overflow-hidden ${className}`}
    >
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full text-[#141413]/20"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="0.75" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="0.75" />
      </svg>
      <div className="relative z-10 bg-[#FAF7F0]/90 px-3 py-1.5 border border-[#141413]/25">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#141413]">
          {label}
        </p>
        {sublabel && (
          <p className="mt-1 text-[11px] text-[#141413]/75 max-w-[34ch]">
            {sublabel}
          </p>
        )}
      </div>
    </div>
  );
}

function BlueprintNote({
  tag,
  treatment,
  structural,
  strategy,
}: {
  tag: string;
  treatment: string;
  structural: string;
  strategy: string;
}) {
  return (
    <div className="border-b-[1.5px] border-[#141413]/25 bg-[#F2EFE7] px-4 py-2.5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
        <span className="font-mono font-bold uppercase tracking-wider text-[#141413]">
          {tag}
        </span>
        <span className="font-mono text-[11px] border border-[#141413]/35 bg-[#FAF7F0] px-2 py-0.5 text-[#141413]">
          Treatment: {treatment}
        </span>
      </div>
      <div className="grid gap-1 sm:grid-cols-2 text-[11px] leading-snug text-[#141413]/85">
        <p>
          <strong className="text-[#141413]">Design &amp; Structure:</strong> {structural}
        </p>
        <p>
          <strong className="text-[#141413]">Marketing &amp; Strategy:</strong> {strategy}
        </p>
      </div>
    </div>
  );
}

export default function WireframePage() {
  const c = homepageCopy;

  return (
    <div
      className="min-h-screen py-8 px-3 sm:px-6 text-[#141413]"
      style={{
        backgroundColor: "#FAF7F0",
        backgroundImage:
          "linear-gradient(to right, rgba(20,20,19,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,19,0.05) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* Top Review Banner */}
      <div className="mx-auto max-w-6xl mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-[1.5px] border-[#141413]/35 bg-[#FAF7F0] px-4 py-3">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest">
            D NEST · HOMEPAGE WIREFRAME &amp; COPY V1
          </p>
          <p className="text-xs text-[#141413]/75 mt-0.5">
            Lo-fi architectural blueprint mapping all 13 sections, copy hierarchy, and visual treatments prior to high-fidelity build.
          </p>
        </div>
        <Link
          href="/"
          className="font-mono text-xs font-semibold border-[1.5px] border-[#141413] px-3 py-1.5 hover:bg-[#141413] hover:text-[#FAF7F0] transition-colors shrink-0 text-center"
        >
          ← Back to Live Site
        </Link>
      </div>

      {/* Browser Shell */}
      <div className="mx-auto max-w-6xl border-[1.5px] border-[#141413]/45 bg-[#FAF7F0] shadow-sm">
        {/* Browser Chrome */}
        <div className="flex items-center gap-3 border-b-[1.5px] border-[#141413]/35 bg-[#EFECE4] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full border border-[#141413]/45" />
            <span className="h-3 w-3 rounded-full border border-[#141413]/45" />
            <span className="h-3 w-3 rounded-full border border-[#141413]/45" />
          </div>
          <div className="flex-1 border border-[#141413]/25 bg-[#FAF7F0] px-3 py-1 font-mono text-[11px] text-[#141413]/75 truncate">
            https://dnest.co.in/ · Homepage V1 Blueprint
          </div>
        </div>

        {/* 01. Announcement Bar */}
        <section className="border-b-[1.5px] border-[#141413]/30">
          <BlueprintNote
            tag="01 / ANNOUNCEMENT BAR"
            treatment="Z-Black (#101114) strip"
            structural="Full-width slim utility bar above the main header."
            strategy="Sets an immediate warm, playful tone and nudges collection discovery."
          />
          <div className="py-2.5 px-4 text-center text-xs font-medium border-b border-dashed border-[#141413]/20">
            {c.announcementBar}
          </div>
        </section>

        {/* 02. Navigation */}
        <section className="border-b-[1.5px] border-[#141413]/30">
          <BlueprintNote
            tag="02 / PRIMARY NAVIGATION"
            treatment="Sticky Header · Logo Left, Nav Center, Utilities + CTA Right"
            structural="5 core links centered with Search, Account, Cart & 'Shop Now' CTA on right; mobile collapses to drawer."
            strategy="Keeps navigation short and focused on shopping, gifting, and bulk enquiries."
          />
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5">
            <div className="border-[1.5px] border-[#141413]/45 px-3 py-1 font-mono text-xs font-bold">
              [D NEST LOGO]
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
              {c.navigation.links.map((l) => (
                <span key={l.label} className="border-b border-dotted border-[#141413]/40 pb-0.5">
                  {l.label}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="border border-[#141413]/35 px-2 py-1 font-mono text-[10px]">
                [Search] [Acct] [Cart]
              </span>
              <span className="border-[1.5px] border-[#141413] px-3 py-1 text-xs font-semibold">
                {c.navigation.cta.label}
              </span>
            </div>
          </div>
        </section>

        {/* 03. Hero Section */}
        <section className="border-b-[1.5px] border-[#141413]/30">
          <BlueprintNote
            tag="03 / HERO SECTION"
            treatment={c.hero.treatment}
            structural="2-column asymmetric split: sensory headline & dual CTAs left; oversized chocolate visual right."
            strategy="Sells the emotional craving first, then routes visitors directly to chocolate discovery or brand story."
          />
          <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-8 p-6 sm:p-10 items-center">
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-widest border border-[#141413]/30 inline-block px-2 py-0.5">
                {c.hero.eyebrow}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold leading-tight">
                {c.hero.headline}
              </h1>
              <p className="text-sm sm:text-base text-[#141413]/80 max-w-[44ch]">
                {c.hero.body}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <span className="border-[1.5px] border-[#141413] bg-[#141413] text-[#FAF7F0] px-4 py-2 text-xs font-semibold">
                  {c.hero.primaryCta.label}
                </span>
                <span className="border-[1.5px] border-[#141413] px-4 py-2 text-xs font-semibold">
                  {c.hero.secondaryCta.label}
                </span>
              </div>
            </div>
            <CrosshatchBox
              label="[HERO CHOCOLATE VISUAL]"
              sublabel={c.hero.visualDirection}
              className="h-64 sm:h-80"
            />
          </div>
        </section>

        {/* 04. Brand Introduction / Sensory Section */}
        <section className="border-b-[1.5px] border-[#141413]/30">
          <BlueprintNote
            tag="04 / BRAND INTRODUCTION & SENSORY HOOK"
            treatment={c.brandIntro.treatment}
            structural="Dramatic dark contrast band with chocolate splash visual paired with concise 2-paragraph copy."
            strategy="Creates an indulgent sensory pause immediately after the hero to build craving momentum."
          />
          <div className="grid md:grid-cols-2 gap-8 p-6 sm:p-10 items-center">
            <CrosshatchBox
              label="[CHOCOLATE SPLASH / MELT VISUAL]"
              sublabel="Dramatic dark Z-Black canvas with rich chocolate splash"
              className="h-56"
            />
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-widest border border-[#141413]/30 inline-block px-2 py-0.5">
                {c.brandIntro.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold">
                {c.brandIntro.headline}
              </h2>
              {c.brandIntro.paragraphs.map((p) => (
                <p key={p} className="text-sm text-[#141413]/80 leading-relaxed">
                  {p}
                </p>
              ))}
              <div className="pt-2">
                <span className="inline-block border-[1.5px] border-[#141413] px-4 py-2 text-xs font-semibold">
                  {c.brandIntro.cta.label}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 05. Shop Our Chocolates */}
        <section className="border-b-[1.5px] border-[#141413]/30">
          <BlueprintNote
            tag="05 / SHOP OUR CHOCOLATES (MOOD & CATEGORIES)"
            treatment={c.shopCategories.treatment}
            structural="Centered/left intro header above a 4-column category card grid on clean Warm Ivory."
            strategy="Frames product discovery around chocolate moods so shoppers self-select fast."
          />
          <div className="p-6 sm:p-10 space-y-6">
            <div className="max-w-xl space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest border border-[#141413]/30 inline-block px-2 py-0.5">
                {c.shopCategories.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                {c.shopCategories.headline}
              </h2>
              <p className="text-sm text-[#141413]/80">{c.shopCategories.body}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {c.shopCategories.categories.map((cat) => (
                <div
                  key={cat.name}
                  className="border-[1.5px] border-[#141413]/35 p-3 space-y-3 bg-[#FAF7F0]"
                >
                  <CrosshatchBox label="[CATEGORY PHOTO]" className="h-32" />
                  <div>
                    <p className="font-display text-sm font-semibold">{cat.name}</p>
                    <p className="text-[11px] text-[#141413]/70">{cat.mood}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <span className="inline-block border-[1.5px] border-[#141413] px-4 py-2 text-xs font-semibold">
                {c.shopCategories.cta.label}
              </span>
            </div>
          </div>
        </section>

        {/* 06. Bestsellers */}
        <section className="border-b-[1.5px] border-[#141413]/30">
          <BlueprintNote
            tag="06 / BESTSELLERS"
            treatment={c.bestsellers.treatment}
            structural="3-column product grid with image, flavour description, weight, price, and direct ADD TO CART."
            strategy="Reduces decision fatigue by spotlighting crowd favourites with one-tap cart conversion."
          />
          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-xl">
                <p className="font-mono text-[11px] uppercase tracking-widest border border-[#141413]/30 inline-block px-2 py-0.5">
                  {c.bestsellers.eyebrow}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  {c.bestsellers.headline}
                </h2>
                <p className="text-sm text-[#141413]/80">{c.bestsellers.body}</p>
              </div>
              <span className="border-[1.5px] border-[#141413] px-4 py-2 text-xs font-semibold shrink-0">
                {c.bestsellers.cta.label}
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {products.map((p) => (
                <div
                  key={p.slug}
                  className="border-[1.5px] border-[#141413]/35 p-4 flex flex-col justify-between gap-4 bg-[#FAF7F0]"
                >
                  <div className="space-y-3">
                    <CrosshatchBox label="[PRODUCT JAR PHOTO]" className="h-44" />
                    <h3 className="font-display text-lg font-semibold">{p.name}</h3>
                    <p className="text-xs text-[#141413]/80">{p.tagline}</p>
                    <p className="font-mono text-xs text-[#141413]/75">
                      {p.weight} · {formatINR(p.price)}
                    </p>
                  </div>
                  <span className="block text-center border-[1.5px] border-[#141413] py-2 text-xs font-semibold">
                    ADD TO CART
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07. Brand Story */}
        <section className="border-b-[1.5px] border-[#141413]/30">
          <BlueprintNote
            tag="07 / BRAND STORY"
            treatment={c.brandStory.treatment}
            structural="2-column Royal Navy brand block: lifestyle imagery paired with Indian craft narrative."
            strategy="Builds emotional affinity and pride in an authentic Indian chocolate brand."
          />
          <div className="grid md:grid-cols-2 gap-8 p-6 sm:p-10 items-center">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-widest border border-[#141413]/30 inline-block px-2 py-0.5">
                {c.brandStory.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                {c.brandStory.headline}
              </h2>
              {c.brandStory.paragraphs.map((p) => (
                <p key={p} className="text-sm text-[#141413]/80 leading-relaxed">
                  {p}
                </p>
              ))}
              <div className="pt-2">
                <span className="inline-block border-[1.5px] border-[#141413] px-4 py-2 text-xs font-semibold">
                  {c.brandStory.cta.label}
                </span>
              </div>
            </div>
            <CrosshatchBox
              label="[LIFESTYLE / KITCHEN CRAFT PHOTO]"
              sublabel="Warm human chocolate moments & small-batch preparation"
              className="h-60"
            />
          </div>
        </section>

        {/* 08. Why D Nest? */}
        <section className="border-b-[1.5px] border-[#141413]/30">
          <BlueprintNote
            tag="08 / WHY D NEST?"
            treatment={c.whyDnest.treatment}
            structural="4-column / 2x2 icon-led trust grid on light Ivory/White surface."
            strategy="Reinforces quality, sharing culture, versatility, and Indian origin without heavy text."
          />
          <div className="p-6 sm:p-10 space-y-6">
            <div className="max-w-xl space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest border border-[#141413]/30 inline-block px-2 py-0.5">
                {c.whyDnest.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                {c.whyDnest.headline}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {c.whyDnest.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border-[1.5px] border-[#141413]/30 p-4 space-y-2"
                >
                  <div className="h-8 w-8 border border-[#141413]/40 flex items-center justify-center font-mono text-[10px]">
                    [ICON]
                  </div>
                  <h3 className="font-display text-base font-semibold">{pillar.title}</h3>
                  <p className="text-xs text-[#141413]/80">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 09. Gifting Section */}
        <section className="border-b-[1.5px] border-[#141413]/30">
          <BlueprintNote
            tag="09 / GIFTING SECTION"
            treatment={c.gifting.treatment}
            structural="Rich Deep Cocoa / Z-Black showcase band with wrapped/gift-box chocolate visual."
            strategy="Captures high-margin celebratory gifting intent (birthdays, thank-yous, festivals)."
          />
          <div className="grid md:grid-cols-2 gap-8 p-6 sm:p-10 items-center">
            <CrosshatchBox
              label="[GIFTING TRIO & RIBBON BOX PHOTO]"
              sublabel="Deep Cocoa / Z-Black backdrop highlighting gift packaging"
              className="h-56"
            />
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-widest border border-[#141413]/30 inline-block px-2 py-0.5">
                {c.gifting.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                {c.gifting.headline}
              </h2>
              <p className="text-sm text-[#141413]/80">{c.gifting.body}</p>
              <div className="pt-2">
                <span className="inline-block border-[1.5px] border-[#141413] px-4 py-2 text-xs font-semibold">
                  {c.gifting.cta.label}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Corporate Gifting */}
        <section className="border-b-[1.5px] border-[#141413]/30">
          <BlueprintNote
            tag="10 / CORPORATE GIFTING"
            treatment={c.corporateGifting.treatment}
            structural="Royal Navy statement banner with bulk/corporate hamper imagery and direct enquiry CTA."
            strategy="Separates B2B/bulk leads from retail shoppers for higher-volume WhatsApp enquiries."
          />
          <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-8 p-6 sm:p-10 items-center">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-widest border border-[#141413]/30 inline-block px-2 py-0.5">
                {c.corporateGifting.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                {c.corporateGifting.headline}
              </h2>
              {c.corporateGifting.paragraphs.map((p) => (
                <p key={p} className="text-sm text-[#141413]/80">
                  {p}
                </p>
              ))}
              <div className="pt-2">
                <span className="inline-block border-[1.5px] border-[#141413] px-4 py-2 text-xs font-semibold">
                  {c.corporateGifting.cta.label}
                </span>
              </div>
            </div>
            <CrosshatchBox
              label="[CORPORATE HAMPER MOCKUP]"
              className="h-48"
            />
          </div>
        </section>

        {/* 11. Social Media Section */}
        <section className="border-b-[1.5px] border-[#141413]/30">
          <BlueprintNote
            tag="11 / SOCIAL MEDIA COMMUNITY"
            treatment={c.socialCommunity.treatment}
            structural="Editorial header + 4-tile square Instagram photo grid."
            strategy="Adds social proof and everyday visual cravings while growing Instagram followers."
          />
          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-xl">
                <p className="font-mono text-[11px] uppercase tracking-widest border border-[#141413]/30 inline-block px-2 py-0.5">
                  {c.socialCommunity.eyebrow}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  {c.socialCommunity.headline}
                </h2>
                <p className="text-sm text-[#141413]/80">{c.socialCommunity.body}</p>
              </div>
              <span className="border-[1.5px] border-[#141413] px-4 py-2 text-xs font-semibold shrink-0">
                {c.socialCommunity.cta.label}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((n) => (
                <CrosshatchBox
                  key={n}
                  label={`[IG POST 0${n}]`}
                  className="aspect-square"
                />
              ))}
            </div>
          </div>
        </section>

        {/* 12. Final CTA */}
        <section className="border-b-[1.5px] border-[#141413]/30">
          <BlueprintNote
            tag="12 / FINAL CONVERSION CTA"
            treatment={c.finalCta.treatment}
            structural="Centered Z-Black closing banner with dramatic chocolate imagery and single primary CTA."
            strategy="Catches undecided scrollers with a playful, direct nudge to shop."
          />
          <div className="p-8 sm:p-12 text-center space-y-4">
            <h2 className="font-display text-2xl sm:text-4xl font-semibold">
              {c.finalCta.headline}
            </h2>
            <p className="text-sm sm:text-base font-medium">{c.finalCta.subhead}</p>
            <p className="text-sm text-[#141413]/80">{c.finalCta.body}</p>
            <div className="pt-2">
              <span className="inline-block border-[1.5px] border-[#141413] bg-[#141413] text-[#FAF7F0] px-6 py-2.5 text-xs font-semibold">
                {c.finalCta.cta.label}
              </span>
            </div>
          </div>
        </section>

        {/* 13. Footer */}
        <section>
          <BlueprintNote
            tag="13 / FOOTER & NEWSLETTER"
            treatment="Z-Black (#101114) structured multi-column footer"
            structural="4-column grid: Brand, Explore, Customer Support, and Newsletter signup + Legal row."
            strategy="Captures email leads and houses all supporting policy & support links cleanly."
          />
          <div className="p-6 sm:p-10 space-y-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-xs">
              <div className="space-y-2">
                <p className="font-mono font-bold text-sm">D NEST</p>
                <p className="text-[#141413]/75">{c.footer.tagline}</p>
              </div>

              <div className="space-y-2">
                <p className="font-mono font-bold uppercase">Explore</p>
                <ul className="space-y-1 text-[#141413]/80">
                  {c.footer.explore.map((item) => (
                    <li key={item.label}>{item.label}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <p className="font-mono font-bold uppercase">Customer Support</p>
                <ul className="space-y-1 text-[#141413]/80">
                  {c.footer.support.map((item) => (
                    <li key={item.label}>{item.label}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <p className="font-mono font-bold uppercase">Stay Connected</p>
                <p className="text-[#141413]/75">{c.footer.newsletter.socialLine}</p>
                <p className="font-mono text-[11px] font-semibold pt-1">
                  {c.footer.newsletter.heading}
                </p>
                <p className="text-[11px] text-[#141413]/75">
                  {c.footer.newsletter.subtext}
                </p>
                <div className="flex gap-2 pt-1">
                  <span className="flex-1 border border-[#141413]/35 px-2 py-1.5 text-[11px] text-[#141413]/50">
                    [Email input]
                  </span>
                  <span className="border border-[#141413] px-2.5 py-1.5 text-[11px] font-semibold">
                    Join
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#141413]/20 pt-4 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#141413]/70">
              <span>{c.footer.copyright}</span>
              <div className="flex gap-4">
                {c.footer.legal.map((l) => (
                  <span key={l.label}>{l.label}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
