"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function CinematicEffects() {
  const markerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marker = markerRef.current;
    const section = marker?.closest(".hero-section");
    if (!marker || !section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const glow = section.querySelector(".hero-glow");
      const ornaments = section.querySelectorAll(".floral-drift");
      const line = section.querySelector(".fine-line");

      if (glow) {
        gsap.to(glow, {
          yPercent: 34,
          scale: 1.18,
          opacity: 0.48,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 1.2 },
        });
      }

      if (ornaments.length) {
        gsap.to(ornaments, {
          y: 54,
          rotation: (index) => (index === 0 ? -12 : 12),
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 1.5 },
        });
      }

      if (line) {
        gsap.fromTo(line, { scaleX: 0.25, transformOrigin: "center" }, {
          scaleX: 1,
          ease: "power2.out",
          scrollTrigger: { trigger: line, start: "top 88%", end: "top 55%", scrub: 0.8 },
        });
      }
    }, section);

    return () => context.revert();
  }, []);

  return <div ref={markerRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />;
}
