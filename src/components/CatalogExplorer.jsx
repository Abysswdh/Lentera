"use client";

import { useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { motion } from "motion/react";
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import CampaignCard from "@/components/CampaignCard";
import { getProgressPercent } from "@/lib/format";

const CATEGORY_TABS = [
  { key: "all", label: "Semua Bidang" },
  { key: "iklim", label: "Iklim & Sumber Daya" },
  { key: "ekonomi", label: "Ekonomi Inklusif" },
  { key: "digital", label: "Digital Aman" },
];

const PROGRESS_OPTIONS = [
  { key: "all", label: "Semua Progres", shortLabel: "" },
  { key: "high", label: "Hampir Tercapai (>= 70%)", shortLabel: ">= 70%" },
  { key: "mid", label: "Sedang Bertumbuh (30% - 69%)", shortLabel: "30% - 69%" },
  { key: "early", label: "Baru Dimulai (< 30%)", shortLabel: "< 30%" },
];

const GOAL_OPTIONS = [
  { key: "all", label: "Semua Target Dana", shortLabel: "" },
  { key: "under20", label: "Di bawah Rp 20 Jt", shortLabel: "< Rp 20 Jt" },
  { key: "20to40", label: "Rp 20 Jt - Rp 40 Jt", shortLabel: "Rp 20 - 40 Jt" },
  { key: "over40", label: "Di atas Rp 40 Jt", shortLabel: "> Rp 40 Jt" },
];

const QUOTA_OPTIONS = [
  { key: "all", label: "Semua Kuota Suara", shortLabel: "" },
  { key: "small", label: "<= 30 suara", shortLabel: "<= 30 suara" },
  { key: "medium", label: "31 - 60 suara", shortLabel: "31 - 60 suara" },
  { key: "large", label: "> 60 suara", shortLabel: "> 60 suara" },
];

function getProgress(item, mode) {
  return mode === "petisi"
    ? getProgressPercent(item.signature_count, item.signature_target)
    : getProgressPercent(item.funding_raised, item.funding_target);
}

function matchesProgress(item, mode, progressKey) {
  if (progressKey === "all") return true;
  const pct = getProgress(item, mode);
  if (progressKey === "high") return pct >= 70;
  if (progressKey === "mid") return pct >= 30 && pct < 70;
  if (progressKey === "early") return pct < 30;
  return true;
}

function matchesGoal(item, goalKey) {
  if (goalKey === "all") return true;
  const target = Number(item.funding_target || 0);
  if (goalKey === "under20") return target < 20000000;
  if (goalKey === "20to40") return target >= 20000000 && target <= 40000000;
  if (goalKey === "over40") return target > 40000000;
  return true;
}

function matchesQuota(item, quotaKey) {
  if (quotaKey === "all") return true;
  const target = Number(item.signature_target || 0);
  if (quotaKey === "small") return target <= 30;
  if (quotaKey === "medium") return target > 30 && target <= 60;
  if (quotaKey === "large") return target > 60;
  return true;
}

function FilterDropdownPill({
  label,
  activeShortLabel,
  isActive,
  options,
  value,
  onSelect,
  counts = null,
}) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors outline-none sm:text-sm ${
            isActive
              ? "border-orange-500 bg-orange-50/80 text-orange-700"
              : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 hover:text-neutral-950"
          }`}
        >
          <span className="whitespace-nowrap">
            {isActive && activeShortLabel
              ? `${label}: ${activeShortLabel}`
              : label}
          </span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="start"
          sideOffset={6}
          className="z-50 min-w-56 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-lg animate-in fade-in-0 zoom-in-95 duration-150"
        >
          {options.map((opt) => {
            const selected = opt.key === value;
            const count = counts ? counts[opt.key] : undefined;
            return (
              <DropdownMenu.Item
                key={opt.key}
                onSelect={() => onSelect(opt.key)}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm outline-none transition-colors ${
                  selected
                    ? "bg-orange-50/70 font-semibold text-orange-700"
                    : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                <span className="flex shrink-0 items-center gap-2">
                  {count !== undefined && (
                    <span className="text-xs tabular-nums text-neutral-400">
                      {count}
                    </span>
                  )}
                  {selected && (
                    <Check className="h-4 w-4 shrink-0 text-orange-600" />
                  )}
                </span>
              </DropdownMenu.Item>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

export default function CatalogExplorer({
  mode = "petisi",
  campaigns = [],
  initialCategory = "all",
  initialStatus = "all",
  initialQuery = "",
  initialSort = "dekat",
  sortOptions = [],
  statusTabs = null,
}) {
  const [category, setCategory] = useState(initialCategory || "all");
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [status, setStatus] = useState(initialStatus || "all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [locationSearch, setLocationSearch] = useState("");
  const [progressFilter, setProgressFilter] = useState("all");
  const [goalFilter, setGoalFilter] = useState("all");
  const [quotaFilter, setQuotaFilter] = useState("all");
  const [query, setQuery] = useState(initialQuery || "");
  const [sortKey, setSortKey] = useState(
    initialSort || sortOptions[0]?.key || "dekat"
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isPetition = mode === "petisi";
  const noun = isPetition ? "petisi" : "proyek urun dana";

  // Live counts per category
  const categoryCounts = useMemo(() => {
    const map = { all: campaigns.length, iklim: 0, ekonomi: 0, digital: 0 };
    for (const item of campaigns) {
      if (map[item.category] !== undefined) map[item.category] += 1;
    }
    return map;
  }, [campaigns]);

  // Unique locations with counts
  const { locationOptions, locationCounts } = useMemo(() => {
    const counts = { all: campaigns.length };
    for (const item of campaigns) {
      const loc = String(item.location || "").trim();
      if (!loc) continue;
      counts[loc] = (counts[loc] || 0) + 1;
    }
    const sortedLocs = Object.entries(counts)
      .filter(([k]) => k !== "all")
      .sort((a, b) => b[1] - a[1])
      .map(([loc]) => ({ key: loc, label: loc, shortLabel: loc }));
    return {
      locationOptions: [
        { key: "all", label: "Seluruh Indonesia", shortLabel: "" },
        ...sortedLocs,
      ],
      locationCounts: counts,
    };
  }, [campaigns]);

  // Counts for dropdown options
  const statusCounts = useMemo(() => {
    if (!statusTabs) return null;
    const map = { all: campaigns.length };
    for (const tab of statusTabs) {
      if (tab.key !== "all") {
        map[tab.key] = campaigns.filter((c) => c.stage === tab.key).length;
      }
    }
    return map;
  }, [campaigns, statusTabs]);

  const progressCounts = useMemo(() => {
    const map = { all: campaigns.length, high: 0, mid: 0, early: 0 };
    for (const item of campaigns) {
      const pct = getProgress(item, mode);
      if (pct >= 70) map.high += 1;
      else if (pct >= 30) map.mid += 1;
      else map.early += 1;
    }
    return map;
  }, [campaigns, mode]);

  const goalCounts = useMemo(() => {
    const map = { all: campaigns.length, under20: 0, "20to40": 0, over40: 0 };
    for (const item of campaigns) {
      if (matchesGoal(item, "under20")) map.under20 += 1;
      if (matchesGoal(item, "20to40")) map["20to40"] += 1;
      if (matchesGoal(item, "over40")) map.over40 += 1;
    }
    return map;
  }, [campaigns]);

  const quotaCounts = useMemo(() => {
    if (!isPetition) return null;
    const map = { all: campaigns.length, small: 0, medium: 0, large: 0 };
    for (const item of campaigns) {
      if (matchesQuota(item, "small")) map.small += 1;
      if (matchesQuota(item, "medium")) map.medium += 1;
      if (matchesQuota(item, "large")) map.large += 1;
    }
    return map;
  }, [campaigns, isPetition]);

  // Filtered & sorted list
  const filteredCampaigns = useMemo(() => {
    const q = query.trim().toLowerCase();
    const locQ = locationSearch.trim().toLowerCase();

    const matched = campaigns.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (statusTabs && status !== "all" && item.stage !== status) return false;
      if (locationFilter !== "all" && item.location !== locationFilter) {
        return false;
      }
      if (locQ && !String(item.location || "").toLowerCase().includes(locQ)) {
        return false;
      }
      if (!matchesProgress(item, mode, progressFilter)) return false;
      if (!matchesGoal(item, goalFilter)) return false;
      if (isPetition && !matchesQuota(item, quotaFilter)) return false;
      if (q) {
        const hay = `${item.title} ${item.location} ${item.creator_name} ${item.summary}`
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const list = [...matched];
    if (sortKey === "populer") {
      list.sort((a, b) => (b.signature_count || 0) - (a.signature_count || 0));
    } else if (sortKey === "target_kecil") {
      list.sort(
        (a, b) => (a.signature_target || 0) - (b.signature_target || 0)
      );
    } else if (sortKey === "dana") {
      list.sort(
        (a, b) => Number(b.funding_raised || 0) - Number(a.funding_raised || 0)
      );
    } else if (sortKey === "pendukung") {
      list.sort((a, b) => (b.backer_count || 0) - (a.backer_count || 0));
    } else if (sortKey === "terbaru") {
      list.sort(
        (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)
      );
    } else {
      list.sort((a, b) => getProgress(b, mode) - getProgress(a, mode));
    }
    return list;
  }, [
    campaigns,
    category,
    statusTabs,
    status,
    locationFilter,
    locationSearch,
    progressFilter,
    goalFilter,
    quotaFilter,
    isPetition,
    query,
    sortKey,
    mode,
  ]);

  // Explicit active filter chips for clear user guidance
  const activeChips = useMemo(() => {
    const chips = [];
    if (category !== "all") {
      const label =
        CATEGORY_TABS.find((c) => c.key === category)?.label || category;
      chips.push({
        id: "cat",
        label: `Bidang: ${label}`,
        onRemove: () => setCategory("all"),
      });
    }
    if (statusTabs && status !== "all") {
      const label =
        statusTabs.find((s) => s.key === status)?.label || status;
      chips.push({
        id: "status",
        label: `Status: ${label}`,
        onRemove: () => setStatus("all"),
      });
    }
    if (locationFilter !== "all") {
      chips.push({
        id: "loc",
        label: `Lokasi: ${locationFilter}`,
        onRemove: () => setLocationFilter("all"),
      });
    }
    if (locationSearch.trim()) {
      chips.push({
        id: "loc-q",
        label: `Wilayah: "${locationSearch.trim()}"`,
        onRemove: () => setLocationSearch(""),
      });
    }
    if (progressFilter !== "all") {
      const label =
        PROGRESS_OPTIONS.find((p) => p.key === progressFilter)?.shortLabel ||
        progressFilter;
      chips.push({
        id: "prog",
        label: `Progres: ${label}`,
        onRemove: () => setProgressFilter("all"),
      });
    }
    if (goalFilter !== "all") {
      const label =
        GOAL_OPTIONS.find((g) => g.key === goalFilter)?.shortLabel ||
        goalFilter;
      chips.push({
        id: "goal",
        label: `Target Dana: ${label}`,
        onRemove: () => setGoalFilter("all"),
      });
    }
    if (isPetition && quotaFilter !== "all") {
      const label =
        QUOTA_OPTIONS.find((q) => q.key === quotaFilter)?.shortLabel ||
        quotaFilter;
      chips.push({
        id: "quota",
        label: `Kuota: ${label}`,
        onRemove: () => setQuotaFilter("all"),
      });
    }
    if (query.trim()) {
      chips.push({
        id: "search",
        label: `Pencarian: "${query.trim()}"`,
        onRemove: () => setQuery(""),
      });
    }
    return chips;
  }, [
    category,
    statusTabs,
    status,
    locationFilter,
    locationSearch,
    progressFilter,
    goalFilter,
    isPetition,
    quotaFilter,
    query,
  ]);

  const activeFacetCount =
    (statusTabs && status !== "all" ? 1 : 0) +
    (locationFilter !== "all" ? 1 : 0) +
    (locationSearch.trim() ? 1 : 0) +
    (progressFilter !== "all" ? 1 : 0) +
    (goalFilter !== "all" ? 1 : 0) +
    (isPetition && quotaFilter !== "all" ? 1 : 0);

  function resetAll() {
    setCategory("all");
    setStatus("all");
    setLocationFilter("all");
    setLocationSearch("");
    setProgressFilter("all");
    setGoalFilter("all");
    setQuotaFilter("all");
    setQuery("");
  }

  const indicatorCategory = hoveredCategory ?? category;
  const activeSortObj =
    sortOptions.find((s) => s.key === sortKey) || sortOptions[0];
  const gridKey = [
    category,
    status,
    locationFilter,
    locationSearch.trim(),
    progressFilter,
    goalFilter,
    quotaFilter,
    query.trim(),
    sortKey,
  ].join("|");

  return (
    <div>
      {/* Section Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2 className="font-display text-xl font-bold text-neutral-950 sm:text-2xl">
          {isPetition ? "Jelajahi Semua Petisi" : "Jelajahi Proyek Urun Dana"}
        </h2>

        {/* Instant Search */}
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            id={`catalog-search-${mode}`}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul, lokasi, atau inovator..."
            className="w-full rounded-lg border border-neutral-200 bg-white py-2 pl-9 pr-8 text-sm text-neutral-950 outline-none transition-colors focus:border-neutral-950"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-neutral-400 hover:text-neutral-800"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Row 1: Animated Category Underline Strip with Live Counts */}
      <div
        onMouseLeave={() => setHoveredCategory(null)}
        className="mt-5 flex items-center gap-6 overflow-x-auto overflow-y-hidden border-b border-neutral-200 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {CATEGORY_TABS.map((item) => {
          const isActive = category === item.key;
          const isCurrent = indicatorCategory === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setCategory(item.key)}
              onMouseEnter={() => setHoveredCategory(item.key)}
              onFocus={() => setHoveredCategory(item.key)}
              onBlur={() => setHoveredCategory(null)}
              className={`relative shrink-0 cursor-pointer pb-3 text-sm font-semibold transition-colors ${
                isActive || isCurrent
                  ? "text-neutral-950"
                  : "text-neutral-500 hover:text-neutral-950"
              }`}
            >
              <span>{item.label}</span>
              <span
                className={`ml-1.5 text-xs tabular-nums ${
                  isActive ? "text-orange-600" : "text-neutral-400"
                }`}
              >
                {categoryCounts[item.key] ?? 0}
              </span>
              {isCurrent && (
                <motion.span
                  layoutId={`catalog-category-underline-${mode}`}
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  className="bg-lentera-gradient pointer-events-none absolute inset-x-0 bottom-0 h-0.5 rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Row 2: Smart Horizontal Filter Pills + All-Filters Drawer + Sort */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter (Urun Dana) */}
          {statusTabs && (
            <FilterDropdownPill
              label="Status"
              activeShortLabel={
                statusTabs.find((s) => s.key === status)?.label || ""
              }
              isActive={status !== "all"}
              options={statusTabs}
              value={status}
              onSelect={setStatus}
              counts={statusCounts}
            />
          )}

          {/* Lokasi Filter */}
          <FilterDropdownPill
            label="Lokasi"
            activeShortLabel={locationFilter === "all" ? "" : locationFilter}
            isActive={locationFilter !== "all"}
            options={locationOptions}
            value={locationFilter}
            onSelect={setLocationFilter}
            counts={locationCounts}
          />

          {/* Progres Filter */}
          <FilterDropdownPill
            label="Progres"
            activeShortLabel={
              PROGRESS_OPTIONS.find((p) => p.key === progressFilter)
                ?.shortLabel || ""
            }
            isActive={progressFilter !== "all"}
            options={PROGRESS_OPTIONS}
            value={progressFilter}
            onSelect={setProgressFilter}
            counts={progressCounts}
          />

          {/* Target Dana Filter */}
          <div className="hidden sm:block">
            <FilterDropdownPill
              label="Target Dana"
              activeShortLabel={
                GOAL_OPTIONS.find((g) => g.key === goalFilter)?.shortLabel || ""
              }
              isActive={goalFilter !== "all"}
              options={GOAL_OPTIONS}
              value={goalFilter}
              onSelect={setGoalFilter}
              counts={goalCounts}
            />
          </div>

          {/* Kuota Suara Filter (Petisi) */}
          {isPetition && (
            <div className="hidden md:block">
              <FilterDropdownPill
                label="Kuota Suara"
                activeShortLabel={
                  QUOTA_OPTIONS.find((q) => q.key === quotaFilter)
                    ?.shortLabel || ""
                }
                isActive={quotaFilter !== "all"}
                options={QUOTA_OPTIONS}
                value={quotaFilter}
                onSelect={setQuotaFilter}
                counts={quotaCounts}
              />
            </div>
          )}

          {/* Slide-Over All Filters Drawer (Radix Dialog) */}
          <Dialog.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  activeFacetCount > 0
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400"
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Semua Filter</span>
                {activeFacetCount > 0 && (
                  <span className="rounded-full bg-orange-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {activeFacetCount}
                  </span>
                )}
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-neutral-950/50 backdrop-blur-xs animate-in fade-in-0 duration-150" />
              <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-white p-6 shadow-2xl outline-none animate-in slide-in-from-right duration-200">
                <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
                  <div>
                    <Dialog.Title className="font-display text-lg font-bold text-neutral-950">
                      Filter Lengkap
                    </Dialog.Title>
                    <Dialog.Description className="text-xs text-neutral-500">
                      Sesuaikan kriteria untuk menemukan {noun} yang tepat.
                    </Dialog.Description>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Tutup filter"
                      className="cursor-pointer rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="mt-5 flex-1 space-y-6 overflow-y-auto pr-1">
                  {/* Location Search */}
                  <div>
                    <label
                      htmlFor={`drawer-loc-${mode}`}
                      className="text-xs font-bold tracking-wide text-neutral-500 uppercase"
                    >
                      Cari Kota atau Provinsi
                    </label>
                    <div className="relative mt-2">
                      <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                      <input
                        id={`drawer-loc-${mode}`}
                        type="text"
                        value={locationSearch}
                        onChange={(e) => setLocationSearch(e.target.value)}
                        placeholder="Misal: Lombok, NTT, Bandung..."
                        className="w-full rounded-lg border border-neutral-200 bg-white py-2.5 pl-9 pr-3 text-sm text-neutral-950 outline-none focus:border-neutral-950"
                      />
                    </div>
                  </div>

                  {/* Status (Urun Dana) */}
                  {statusTabs && (
                    <div>
                      <p className="text-xs font-bold tracking-wide text-neutral-500 uppercase">
                        Status Pendanaan
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {statusTabs.map((tab) => {
                          const active = status === tab.key;
                          return (
                            <button
                              key={tab.key}
                              type="button"
                              onClick={() => setStatus(tab.key)}
                              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                active
                                  ? "border-orange-500 bg-orange-50 text-orange-700"
                                  : "border-neutral-200 text-neutral-700 hover:border-neutral-400"
                              }`}
                            >
                              {tab.label} ({statusCounts?.[tab.key] ?? 0})
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Progres */}
                  <div>
                    <p className="text-xs font-bold tracking-wide text-neutral-500 uppercase">
                      Progres Pencapaian
                    </p>
                    <div className="mt-2.5 space-y-2">
                      {PROGRESS_OPTIONS.map((opt) => {
                        const active = progressFilter === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setProgressFilter(opt.key)}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                              active
                                ? "border-orange-500 bg-orange-50 text-orange-700"
                                : "border-neutral-200 text-neutral-700 hover:border-neutral-400"
                            }`}
                          >
                            <span>{opt.label}</span>
                            <span className="tabular-nums opacity-70">
                              {progressCounts[opt.key] ?? 0}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Target Dana */}
                  <div>
                    <p className="text-xs font-bold tracking-wide text-neutral-500 uppercase">
                      Target Dana
                    </p>
                    <div className="mt-2.5 space-y-2">
                      {GOAL_OPTIONS.map((opt) => {
                        const active = goalFilter === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setGoalFilter(opt.key)}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                              active
                                ? "border-orange-500 bg-orange-50 text-orange-700"
                                : "border-neutral-200 text-neutral-700 hover:border-neutral-400"
                            }`}
                          >
                            <span>{opt.label}</span>
                            <span className="tabular-nums opacity-70">
                              {goalCounts[opt.key] ?? 0}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Kuota Suara (Petisi) */}
                  {isPetition && (
                    <div>
                      <p className="text-xs font-bold tracking-wide text-neutral-500 uppercase">
                        Target Kuota Suara
                      </p>
                      <div className="mt-2.5 space-y-2">
                        {QUOTA_OPTIONS.map((opt) => {
                          const active = quotaFilter === opt.key;
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              onClick={() => setQuotaFilter(opt.key)}
                              className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                                active
                                  ? "border-orange-500 bg-orange-50 text-orange-700"
                                  : "border-neutral-200 text-neutral-700 hover:border-neutral-400"
                              }`}
                            >
                              <span>{opt.label}</span>
                              <span className="tabular-nums opacity-70">
                                {quotaCounts?.[opt.key] ?? 0}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-5 flex items-center gap-3 border-t border-neutral-200 pt-4">
                  <button
                    type="button"
                    onClick={resetAll}
                    className="cursor-pointer rounded-lg border border-neutral-200 px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:border-neutral-950"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="flex-1 cursor-pointer rounded-lg bg-neutral-950 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-500"
                  >
                    Tampilkan {filteredCampaigns.length} {noun}
                  </button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>

        {/* Sort Dropdown (Radix) */}
        {sortOptions.length > 0 && (
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs text-neutral-600 transition-colors hover:border-neutral-400 focus:border-neutral-950 focus:outline-none sm:text-sm"
              >
                <ArrowUpDown className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
                <span className="whitespace-nowrap">
                  Urutkan:{" "}
                  <strong className="font-semibold text-neutral-950">
                    {activeSortObj?.label}
                  </strong>
                </span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
              </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={6}
                className="z-50 min-w-52 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-lg animate-in fade-in-0 zoom-in-95 duration-150"
              >
                {sortOptions.map((opt) => {
                  const selected = opt.key === sortKey;
                  return (
                    <DropdownMenu.Item
                      key={opt.key}
                      onSelect={() => setSortKey(opt.key)}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm outline-none transition-colors ${
                        selected
                          ? "bg-orange-50/70 font-semibold text-orange-700"
                          : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950"
                      }`}
                    >
                      <span>{opt.label}</span>
                      {selected && (
                        <Check className="h-4 w-4 shrink-0 text-orange-600" />
                      )}
                    </DropdownMenu.Item>
                  );
                })}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        )}
      </div>

      {/* Row 3: Explicit Active-Filter Guidance Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-neutral-50/80 px-4 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-neutral-600">
            {activeChips.length === 0 ? (
              <>
                Menampilkan semua{" "}
                <strong className="text-neutral-950">{campaigns.length}</strong>{" "}
                {noun}
              </>
            ) : (
              <>
                Menampilkan{" "}
                <strong className="text-neutral-950">
                  {filteredCampaigns.length}
                </strong>{" "}
                dari {campaigns.length} {noun} untuk:
              </>
            )}
          </span>

          {activeChips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-orange-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-orange-700 transition-colors hover:border-orange-400 hover:bg-orange-50"
            >
              <span>{chip.label}</span>
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>

        {activeChips.length > 0 && (
          <button
            type="button"
            onClick={resetAll}
            className="cursor-pointer font-semibold text-orange-600 hover:underline"
          >
            Hapus semua filter
          </button>
        )}
      </div>

      {/* Results Grid */}
      {filteredCampaigns.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-neutral-200/80 bg-neutral-50/50 p-12 text-center">
          <p className="font-display text-lg font-bold text-neutral-950">
            Belum ada {noun} yang cocok dengan filter ini
          </p>
          <p className="mt-1.5 text-sm text-neutral-500">
            Coba hapus salah satu filter aktif di atas atau reset semua filter.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-5 cursor-pointer rounded-lg bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
          >
            Reset Semua Filter
          </button>
        </div>
      ) : (
        <motion.div
          key={gridKey}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredCampaigns.map((campaign) => (
            <CampaignCard key={campaign.slug} campaign={campaign} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
