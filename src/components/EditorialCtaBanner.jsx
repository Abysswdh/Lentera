"use client";

import { useState } from "react";
import { motion } from "motion/react";

export default function EditorialCtaBanner({
  imageUrl,
  imageAlt,
  title,
  description,
  action,
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={{
        scale: hovered ? 1.025 : 1,
        borderRadius: hovered ? 8 : 20,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      className="relative overflow-hidden bg-neutral-950 text-white shadow-sm"
    >
      <motion.img
        src={imageUrl}
        alt={imageAlt}
        animate={{
          scale: hovered ? 1.09 : 1.01,
          opacity: hovered ? 0.62 : 0.46,
        }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <motion.div
        animate={{
          opacity: hovered ? 0.82 : 0.94,
        }}
        transition={{ duration: 0.45 }}
        className="absolute inset-0 bg-gradient-to-r from-neutral-950/92 via-neutral-950/72 to-neutral-950/38"
      />

      <motion.div
        animate={{
          paddingTop: hovered ? 64 : 40,
          paddingBottom: hovered ? 64 : 40,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className="relative z-10 flex flex-col justify-between gap-6 px-8 sm:px-12 md:flex-row md:items-center"
      >
        <div className="max-w-xl">
          <h3 className="font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
            {title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
            {description}
          </p>
        </div>

        <motion.div
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ type: "spring", stiffness: 360, damping: 26 }}
          className="shrink-0"
        >
          {action}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
