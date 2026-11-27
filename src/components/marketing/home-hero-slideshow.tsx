"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/hero-1-v2.png", alt: "Amber vial on compounding sealing equipment" },
  { src: "/hero-2.png", alt: "Novecy pharmaceutical preparations" },
  { src: "/hero-3.png", alt: "Novecy quality-led compounding" },
];

/** Full-bleed media plane for `.ci-hero__media` — absolute on desktop, in-flow on ≤1024. */
export function HomeHeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${
            i === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={i !== index}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            quality={100}
            unoptimized={i === 0}
            className={
              i === 0
                ? "object-cover object-[center_42%]"
                : "object-cover object-center"
            }
            sizes="100vw"
          />
        </div>
      ))}
      <div
        className="ci-hero__wash absolute inset-0 max-[1024px]:hidden"
        style={{
          background:
            "linear-gradient(90deg, color-mix(in srgb, var(--white) 88%, transparent) 0%, color-mix(in srgb, var(--white) 55%, transparent) 38%, transparent 68%)",
        }}
        aria-hidden
      />
    </>
  );
}
