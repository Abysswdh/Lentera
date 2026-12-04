"use client";

import Link from "next/link";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ArrowUpDown, Check, ChevronDown } from "lucide-react";

export default function CatalogSortDropdown({ sortLinks = [], activeSort = "" }) {
  if (!sortLinks || sortLinks.length === 0) return null;

  const activeOption =
    sortLinks.find((opt) => opt.key === activeSort) || sortLinks[0];

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-600 transition-colors hover:border-neutral-400 focus:border-neutral-950 focus:outline-none"
        >
          <ArrowUpDown className="h-4 w-4 shrink-0 text-neutral-500" />
          <span className="whitespace-nowrap">
            Urutkan:{" "}
            <strong className="font-semibold text-neutral-950">
              {activeOption?.label}
            </strong>
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-neutral-500" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={6}
          className="z-50 min-w-52 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-lg animate-in fade-in-0 zoom-in-95 duration-150"
        >
          {sortLinks.map((opt) => {
            const isActive = opt.key === activeOption?.key;
            return (
              <DropdownMenu.Item key={opt.key} asChild>
                <Link
                  href={opt.href}
                  scroll={false}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm outline-none transition-colors ${
                    isActive
                      ? "bg-orange-50/70 font-semibold text-orange-600"
                      : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950"
                  }`}
                >
                  <span>{opt.label}</span>
                  {isActive && <Check className="h-4 w-4 shrink-0 text-orange-600" />}
                </Link>
              </DropdownMenu.Item>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
