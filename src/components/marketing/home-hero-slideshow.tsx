"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/hero-1.png", alt: "Novecy compounding laboratory" },
  { src: "/hero-2.png", alt: "Novecy pharmaceutical preparations" },
  { src: "/hero-3.png", alt: "Novecy quality-led compounding" },
];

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
    <div className="absolute inset-0 z-0" aria-hidden>
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${
            i === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            className="object-cover object-right"
            sizes="100vw"
          />
        </div>
      ))}
      {/* Soft left wash so navy type stays legible without a card overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, color-mix(in srgb, var(--white) 88%, transparent) 0%, color-mix(in srgb, var(--white) 55%, transparent) 38%, transparent 68%)",
        }}
      />
    </div>
  );
}
