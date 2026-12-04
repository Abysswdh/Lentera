"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

export const AUTH_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    alt: "Inovasi energi surya bersih untuk komunitas",
  },
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    alt: "Kolaborasi komunitas merancang solusi lokal",
  },
  {
    src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80",
    alt: "Pertanian berkelanjutan dan ketahanan pangan",
  },
  {
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
    alt: "Warga dan penggerak komunitas Nusantara",
  },
];

export default function AuthVisualPanel({
  className = "",
  headlineSize = "modal",
  headlinePrefix = "Nyalakan",
  headlineAccent = "ide bersama.",
  subtitle = "Petisi publik & urun dana komunitas.",
  slides = AUTH_SLIDES,
  footerSlot = null,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeSlides = slides.length > 0 ? slides : AUTH_SLIDES;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeSlides.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [safeSlides.length]);

  const currentSlide = safeSlides[activeIndex % safeSlides.length];
  const driftRight = activeIndex % 2 === 0;

  return (
    <div
      className={`relative overflow-hidden bg-neutral-950 text-white ${className}`}
    >
      <AnimatePresence mode="sync" initial={false}>
        <motion.img
          key={currentSlide.src}
          src={currentSlide.src}
          alt={currentSlide.alt}
          initial={{
            opacity: 0,
            scale: 1.08,
            x: driftRight ? "-3%" : "3%",
          }}
          animate={{
            opacity: 1,
            scale: 1.13,
            x: driftRight ? "3%" : "-3%",
          }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.1, ease: "easeInOut" },
            scale: { duration: 6.5, ease: "linear" },
            x: { duration: 6.5, ease: "linear" },
          }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/45 to-neutral-950/35" />

      <div className="relative z-10">
        {headlineSize === "page" ? (
          <Link href="/" className="inline-block transition-opacity hover:opacity-90">
            <img
              src="/logos/lentera-wordmark-white.svg"
              alt="Lentera"
              className="h-11 w-auto sm:h-12"
            />
          </Link>
        ) : (
          <img
            src="/logos/lentera-wordmark-white.svg"
            alt="Lentera"
            className="h-9 w-auto"
          />
        )}
      </div>

      <div className="relative z-10 max-w-sm">
        <p
          className={`font-display font-extrabold leading-tight ${
            headlineSize === "page" ? "text-3xl" : "text-2xl sm:text-3xl"
          }`}
        >
          {headlinePrefix}{" "}
          <span className="text-lentera-gradient">{headlineAccent}</span>
        </p>
        <p
          className={`mt-2.5 text-white/80 ${
            headlineSize === "page" ? "text-sm" : "text-sm"
          }`}
        >
          {subtitle}
        </p>
        {footerSlot}
      </div>
    </div>
  );
}
