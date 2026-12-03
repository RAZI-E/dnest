"use client";

import Image from "next/image";
import { useState } from "react";
import { Play, Star, X, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  happyFaces,
  influencerReels,
  reviews,
  type InfluencerReel,
} from "@/lib/reviews";
import { site } from "@/lib/site";

type SocialProofProps = {
  flavourSlug?: string;
  compact?: boolean;
};

export function SocialProof({ flavourSlug, compact = false }: SocialProofProps) {
  const [activeReel, setActiveReel] = useState<InfluencerReel | null>(null);

  const prioritizedReviews = flavourSlug
    ? [
        ...reviews.filter((r) => r.flavourSlug === flavourSlug),
        ...reviews.filter((r) => r.flavourSlug !== flavourSlug),
      ]
    : reviews;

  return (
    <section
      id="reviews"
      className="bg-[#F5F0E8] text-[#101114] py-16 sm:py-24 border-b border-[#101114]/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-14 sm:space-y-20">
        {/* 1. Customer Reviews */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#183A63]">
                VERIFIED CHOCOLATE LOVERS
              </p>
              <h2 className="font-display mt-2.5 text-3xl sm:text-4xl font-semibold text-[#101114] tracking-[-0.025em]">
                Loved across India
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] border border-[#101114]/10 px-4 py-2 text-xs font-semibold text-[#542D29] self-start sm:self-auto">
              <Star className="h-3.5 w-3.5 fill-[#183A63] text-[#183A63]" />
              <span>5.0 average rating · 100% pure veg</span>
            </div>
          </div>

          <div className="-mx-4 px-4 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {prioritizedReviews.map((r) => (
              <article
                key={r.name}
                className="w-[80vw] max-w-[300px] sm:w-auto sm:max-w-none shrink-0 snap-start rounded-2xl border border-[#101114]/10 bg-[#FFFFFF] p-5 sm:p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-[#183A63] text-[#183A63]"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#183A63] bg-[#DCE7F2]/60 px-2 py-0.5 rounded-full">
                      {r.flavourLabel.replace(" Jar", "")}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#101114]/85">
                    &ldquo;{r.text}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#101114]/10 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#101114]">{r.name}</span>
                  <span className="text-[#542D29]/80">{r.city}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 2. Happy Faces */}
        {!compact && (
          <div>
            <div className="mb-8">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#183A63]">
                HAPPY FACES
              </p>
              <h3 className="font-display mt-2 text-2xl sm:text-3xl font-semibold text-[#101114] tracking-[-0.02em]">
                Real smiles, real chocolate moments
              </h3>
            </div>

            <div className="-mx-4 px-4 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
              {happyFaces.map((face) => (
                <div
                  key={face.name}
                  className="group relative w-[74vw] max-w-[270px] sm:w-auto sm:max-w-none shrink-0 snap-start aspect-[4/4.6] overflow-hidden rounded-2xl bg-[#101114]"
                >
                  <Image
                    src={face.image}
                    alt={`${face.name} — ${face.caption}`}
                    fill
                    sizes="(max-width: 640px) 74vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/90 via-[#101114]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-[#F5F0E8]">
                    <p className="font-display text-sm font-semibold">
                      {face.name} · {face.city}
                    </p>
                    <p className="mt-0.5 text-xs text-[#F5F0E8]/80">
                      {face.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Influencer Reels */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#183A63]">
                CREATOR REELS
              </p>
              <h3 className="font-display mt-2 text-2xl sm:text-3xl font-semibold text-[#101114] tracking-[-0.02em]">
                See why creators can&apos;t stop at one spoon
              </h3>
            </div>
          </div>

          <div className="-mx-4 px-4 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {influencerReels.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => setActiveReel(reel)}
                className="group relative w-[68vw] max-w-[250px] sm:w-auto sm:max-w-none shrink-0 snap-start aspect-[9/14] overflow-hidden rounded-2xl bg-[#101114] text-left cursor-pointer shadow-sm"
              >
                <Image
                  src={reel.thumbnail}
                  alt={`${reel.title} by ${reel.handle}`}
                  fill
                  sizes="(max-width: 640px) 68vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101114]/90 via-transparent to-[#101114]/30" />

                {/* Top Duration & Tag */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between text-[10px] font-semibold text-[#F5F0E8]">
                  <span className="rounded-full bg-[#101114]/70 backdrop-blur-xs px-2.5 py-1">
                    {reel.flavourTag}
                  </span>
                  <span className="rounded-full bg-[#101114]/70 backdrop-blur-xs px-2 py-1 font-mono">
                    {reel.duration}
                  </span>
                </div>

                {/* Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#101114] shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  </span>
                </div>

                {/* Bottom Creator Info */}
                <div className="absolute bottom-0 inset-x-0 p-4 text-[#F5F0E8]">
                  <p className="text-[11px] font-semibold text-[#DCE7F2]">
                    {reel.handle}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold leading-snug">
                    {reel.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Reel Story Preview Modal */}
      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101114]/80 backdrop-blur-sm p-4"
          onClick={() => setActiveReel(null)}
        >
          <div
            className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-[#101114] text-[#F5F0E8] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close reel"
              onClick={() => setActiveReel(null)}
              className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#101114]/75 text-white hover:bg-[#101114] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[9/12] w-full">
              <Image
                src={activeReel.thumbnail}
                alt={activeReel.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-transparent to-transparent" />
            </div>

            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#DCE7F2]">
                  {activeReel.handle} · {activeReel.name}
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px]">
                  {activeReel.flavourTag}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#F5F0E8]/90">
                &ldquo;{activeReel.quote}&rdquo;
              </p>
              <Button asChild variant="navyOnDark" className="w-full mt-2">
                <a
                  href={site.catalogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Try this flavour on WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
