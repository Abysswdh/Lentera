"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";

export default function CatalogFilterBar({
  categoryLinks,
  activeCategory,
  statusLinks = null,
  activeStatus = "all",
}) {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [hoveredStatus, setHoveredStatus] = useState(null);

  const indicatorCategory = hoveredCategory ?? activeCategory;
  const indicatorStatus = hoveredStatus ?? activeStatus;

  return (
    <div className="mt-5 flex flex-col justify-between gap-4 border-b border-neutral-200 sm:flex-row sm:items-center">
      <div
        onMouseLeave={() => setHoveredCategory(null)}
        className="flex items-center gap-6 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {categoryLinks.map((item) => {
          const isActive = activeCategory === item.key;
          const isCurrent = indicatorCategory === item.key;

          return (
            <Link
              key={item.key}
              href={item.href}
              scroll={false}
              onMouseEnter={() => setHoveredCategory(item.key)}
              onFocus={() => setHoveredCategory(item.key)}
              onBlur={() => setHoveredCategory(null)}
              className={`relative shrink-0 pb-3 text-sm font-semibold transition-colors ${
                isActive || isCurrent
                  ? "text-neutral-950"
                  : "text-neutral-500 hover:text-neutral-950"
              }`}
            >
              {item.label}
              {isCurrent && (
                <motion.span
                  layoutId="catalog-category-underline"
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  className="bg-lentera-gradient pointer-events-none absolute inset-x-0 bottom-0 h-0.5 rounded-full"
                />
              )}
            </Link>
          );
        })}
      </div>

      {statusLinks && (
        <div
          onMouseLeave={() => setHoveredStatus(null)}
          className="flex items-center gap-5 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {statusLinks.map((item) => {
            const isActive = activeStatus === item.key;
            const isCurrent = indicatorStatus === item.key;

            return (
              <Link
                key={item.key}
                href={item.href}
                scroll={false}
                onMouseEnter={() => setHoveredStatus(item.key)}
                onFocus={() => setHoveredStatus(item.key)}
                onBlur={() => setHoveredStatus(null)}
                className={`relative shrink-0 pb-3 text-xs font-semibold transition-colors ${
                  isActive || isCurrent
                    ? "text-neutral-950"
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                {item.label}
                {isCurrent && (
                  <motion.span
                    layoutId="catalog-status-underline"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-neutral-950"
                  />
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
