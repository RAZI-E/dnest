"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { homepageCopy } from "@/lib/homepage-copy";

export function FinalCta() {
  const { finalCta } = homepageCopy;
  const btnRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x: dx, y: dy });
  };

  const resetOffset = () => setOffset({ x: 0, y: 0 });

  return (
    <section className="relative overflow-hidden bg-[#101114] text-[#F5F0E8] py-24 sm:py-32 lg:py-36">
      {/* Macro Chocolate Background with Slow Parallax Zoom */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div data-parallax className="relative h-full w-full">
          <Image
            src="/images/sensory-melt.jpg"
            alt="Rich melted dark chocolate texture"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 bg-[#101114]/65"
        />
      </div>

      <div
        data-reveal
        className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 text-center"
      >
        <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.02em] text-[#FFFFFF]">
          {finalCta.headline}
        </h2>
        <p className="mt-4 text-lg sm:text-xl font-medium text-[#DCE7F2]">
          {finalCta.subhead}
        </p>
        <p className="mt-2 text-base text-[#F5F0E8]/80">
          {finalCta.body}
        </p>

        {/* Subtle Magnetic-Style CTA on Desktop */}
        <div
          ref={btnRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={resetOffset}
          className="mt-9 inline-block p-3"
        >
          <div
            style={{
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            }}
            className="transition-transform duration-200 ease-out"
          >
            <Button
              asChild
              variant="softBlue"
              size="xl"
              className="px-10 text-xs sm:text-sm font-semibold tracking-wider shadow-xl"
            >
              <Link href={finalCta.cta.href}>
                <span>{finalCta.cta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
