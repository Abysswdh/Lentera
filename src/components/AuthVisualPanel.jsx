"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const AUTH_SLIDES = [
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
    src: "https://images.unsplash.com/photo-1606722590583-6951b5ea92ad?auto=format&fit=crop&w=1200&q=80",
    alt: "Kriya lokal dan ekonomi inklusif Nusantara",
  },
];

export default function AuthVisualPanel({
  className = "",
  headlineSize = "modal",
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % AUTH_SLIDES.length);
    }, 5500);

    return () => clearInterval(timer);
  }, []);

  const currentSlide = AUTH_SLIDES[activeIndex];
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
        <img
          src="/logos/lentera-wordmark-white.svg"
          alt="Lentera"
          className="h-8 w-auto"
        />
      </div>

      <div className="relative z-10 max-w-sm">
        <p
          className={`font-display font-extrabold leading-tight ${
            headlineSize === "page" ? "text-3xl" : "text-2xl"
          }`}
        >
          Nyalakan{" "}
          <span className="text-lentera-gradient">ide bersama.</span>
        </p>
        <p
          className={`mt-2 text-white/75 ${
            headlineSize === "page" ? "text-sm" : "text-xs"
          }`}
        >
          Petisi publik &amp; urun dana komunitas.
        </p>
      </div>
    </div>
  );
}
