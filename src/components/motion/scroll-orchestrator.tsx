"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates section-level scroll reveals, staggered cards, liquid drip entrance,
 * and subtle desktop-only parallax while respecting prefers-reduced-motion.
 */
export function HomeMotionOrchestrator({
  children,
}: {
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // 1. Line-by-line hero headline & text entrance (550-750ms)
        gsap.from("[data-hero-line]", {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.from("[data-hero-visual]", {
          scale: 0.94,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform",
        });

        // 1b. Hero background scrolls slower than hero text
        gsap.utils.toArray<HTMLElement>("[data-hero-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: 0 },
            {
              yPercent: 14,
              ease: "none",
              scrollTrigger: {
                trigger: "#top",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });

        // 2. Progressive section reveals (500-700ms)
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });

        // 3. Staggered card grids (80-120ms stagger)
        gsap.utils.toArray<HTMLElement>("[data-stagger-group]").forEach((group) => {
          const cards = group.querySelectorAll("[data-stagger-item]");
          if (cards.length === 0) return;
          gsap.from(cards, {
            y: 24,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: group,
              start: "top 84%",
              once: true,
            },
          });
        });

        // 4. Liquid chocolate drip downward animation
        gsap.utils.toArray<HTMLElement>("[data-drip]").forEach((drip) => {
          gsap.from(drip, {
            y: -28,
            scaleY: 0.85,
            transformOrigin: "top center",
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: drip,
              start: "top 90%",
              once: true,
            },
          });
        });

        // 6. Chocolate Days choreography
        const cdLines = gsap.utils.toArray<HTMLElement>("[data-cd-line]");
        if (cdLines.length > 0) {
          gsap.from(cdLines, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: cdLines[0],
              start: "top 86%",
              once: true,
            },
          });
        }

        const cdFeatured = root.querySelector<HTMLElement>("[data-cd-featured]");
        if (cdFeatured) {
          gsap.from(cdFeatured, {
            scale: 0.9,
            rotate: -2.5,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: cdFeatured,
              start: "top 84%",
              once: true,
            },
          });
        }

        const cdLeft = root.querySelector<HTMLElement>("[data-cd-left]");
        const cdRight = root.querySelector<HTMLElement>("[data-cd-right]");
        if (cdLeft) {
          gsap.from(cdLeft, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: cdLeft, start: "top 85%", once: true },
          });
        }
        if (cdRight) {
          gsap.from(cdRight, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            delay: 0.12,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: cdRight, start: "top 85%", once: true },
          });
        }

        const cdCta = root.querySelector<HTMLElement>("[data-cd-cta]");
        if (cdCta) {
          gsap.from(cdCta, {
            y: 20,
            opacity: 0,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: cdCta, start: "top 90%", once: true },
          });
        }

        // 5. Desktop-only subtle parallax & slow image scale
        mm.add("(min-width: 768px)", () => {
          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
            gsap.fromTo(
              el,
              { yPercent: -4, scale: 1.04 },
              {
                yPercent: 4,
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: el.closest("section") ?? el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
