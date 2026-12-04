"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { motion } from "motion/react";
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  MapPin,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import CampaignCard from "@/components/CampaignCard";
import CreateCampaignModal from "@/components/CreateCampaignModal";
import { getProgressPercent } from "@/lib/format";

const CATEGORY_TABS = [
  { key: "all", label: "Semua Bidang" },
  { key: "iklim", label: "Iklim & Sumber Daya" },
  { key: "ekonomi", label: "Ekonomi Inklusif" },
  { key: "digital", label: "Digital Aman" },
];

const STAGE_OPTIONS = [
  { key: "petisi", label: "Petisi Aktif", dotClass: "bg-blue-500" },
  { key: "urun_dana", label: "Urun Dana", dotClass: "bg-orange-500" },
  { key: "terdanai", label: "Terdanai", dotClass: "bg-green-500" },
];

const PROGRESS_OPTIONS = [
  { key: "all", label: "Semua progres" },
  { key: "high", label: "Hampir tercapai (>= 70%)" },
  { key: "mid", label: "Sedang bertumbuh (30% - 69%)" },
  { key: "early", label: "Baru dimulai (< 30%)" },
];

const GOAL_OPTIONS = [
  { key: "under20", label: "Di bawah Rp 20 Jt" },
  { key: "20to40", label: "Rp 20 Jt - Rp 40 Jt" },
  { key: "over40", label: "Di atas Rp 40 Jt" },
];

const SORT_OPTIONS = [
  { key: "dekat", label: "Hampir Tercapai" },
  { key: "dana", label: "Dana Terbanyak" },
  { key: "suara", label: "Suara Terbanyak" },
  { key: "terbaru", label: "Terbaru" },
];

function getCampaignProgress(item) {
  return item.stage === "petisi"
    ? getProgressPercent(item.signature_count, item.signature_target)
    : getProgressPercent(item.funding_raised, item.funding_target);
}

function toggleArrayItem(list, value) {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

function matchesGoalFilter(fundingTarget, selectedGoals) {
  if (selectedGoals.length === 0) return true;
  const target = Number(fundingTarget || 0);
  return selectedGoals.some((bucket) => {
    if (bucket === "under20") return target < 20000000;
    if (bucket === "20to40") return target >= 20000000 && target <= 40000000;
    if (bucket === "over40") return target > 40000000;
    return false;
  });
}

function FilterPanel({
  stageCounts,
  selectedStages,
  onToggleStage,
  locationOptions,
  selectedLocation,
  onSelectLocation,
  locationQuery,
  onLocationQueryChange,
  progressFilter,
  onProgressFilterChange,
  selectedGoals,
  onToggleGoal,
  hasActiveFilters,
  onReset,
}) {
  return (
    <div className="space-y-7">
      <div className="flex items-center justify-between border-b border-neutral-200/80 pb-3">
        <span className="font-display text-sm font-bold text-neutral-950">
          Filter
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="cursor-pointer text-xs font-semibold text-orange-600 hover:underline"
          >
            Reset
          </button>
        )}
      </div>

      {/* Tahap Inovasi */}
      <div>
        <h3 className="text-xs font-bold tracking-wide text-neutral-500 uppercase">
          Tahap Inovasi
        </h3>
        <div className="mt-3 space-y-2.5">
          {STAGE_OPTIONS.map((stage) => {
            const checked = selectedStages.includes(stage.key);
            return (
              <button
                key={stage.key}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => onToggleStage(stage.key)}
                className="group flex w-full cursor-pointer items-center justify-between text-left text-sm"
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? "border-neutral-950 bg-neutral-950 text-white"
                        : "border-neutral-300 bg-white group-hover:border-neutral-500"
                    }`}
                  >
                    {checked && <Check className="h-3 w-3 stroke-[3]" />}
                  </span>
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${stage.dotClass}`}
                  />
                  <span
                    className={
                      checked
                        ? "font-semibold text-neutral-950"
                        : "text-neutral-700 group-hover:text-neutral-950"
                    }
                  >
                    {stage.label}
                  </span>
                </span>
                <span className="text-xs tabular-nums text-neutral-400">
                  {stageCounts[stage.key] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lokasi */}
      <div className="border-t border-neutral-200/80 pt-6">
        <h3 className="text-xs font-bold tracking-wide text-neutral-500 uppercase">
          Lokasi
        </h3>
        <div className="mt-3 space-y-2">
          <button
            type="button"
            role="radio"
            aria-checked={selectedLocation === "all"}
            onClick={() => onSelectLocation("all")}
            className="group flex w-full cursor-pointer items-center gap-2.5 text-left text-sm"
          >
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                selectedLocation === "all"
                  ? "border-neutral-950"
                  : "border-neutral-300 group-hover:border-neutral-500"
              }`}
            >
              {selectedLocation === "all" && (
                <span className="h-2 w-2 rounded-full bg-neutral-950" />
              )}
            </span>
            <span
              className={
                selectedLocation === "all"
                  ? "font-semibold text-neutral-950"
                  : "text-neutral-700 group-hover:text-neutral-950"
              }
            >
              Seluruh Indonesia
            </span>
          </button>

          {locationOptions.map((loc) => {
            const active = selectedLocation === loc;
            return (
              <button
                key={loc}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSelectLocation(loc)}
                className="group flex w-full cursor-pointer items-center gap-2.5 text-left text-sm"
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    active
                      ? "border-neutral-950"
                      : "border-neutral-300 group-hover:border-neutral-500"
                  }`}
                >
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-neutral-950" />
                  )}
                </span>
                <span
                  className={`truncate ${
                    active
                      ? "font-semibold text-neutral-950"
                      : "text-neutral-700 group-hover:text-neutral-950"
                  }`}
                >
                  {loc}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative mt-3">
          <MapPin className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={locationQuery}
            onChange={(e) => onLocationQueryChange(e.target.value)}
            placeholder="Cari kota atau provinsi..."
            className="w-full rounded-lg border border-neutral-200 bg-white py-2 pl-8 pr-3 text-xs text-neutral-900 outline-none transition-colors focus:border-neutral-950"
          />
        </div>
      </div>

      {/* Progres Pencapaian */}
      <div className="border-t border-neutral-200/80 pt-6">
        <h3 className="text-xs font-bold tracking-wide text-neutral-500 uppercase">
          Progres Pencapaian
        </h3>
        <div className="mt-3 space-y-2">
          {PROGRESS_OPTIONS.map((opt) => {
            const active = progressFilter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onProgressFilterChange(opt.key)}
                className="group flex w-full cursor-pointer items-center gap-2.5 text-left text-sm"
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    active
                      ? "border-neutral-950"
                      : "border-neutral-300 group-hover:border-neutral-500"
                  }`}
                >
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-neutral-950" />
                  )}
                </span>
                <span
                  className={
                    active
                      ? "font-semibold text-neutral-950"
                      : "text-neutral-700 group-hover:text-neutral-950"
                  }
                >
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Target Dana */}
      <div className="border-t border-neutral-200/80 pt-6">
        <h3 className="text-xs font-bold tracking-wide text-neutral-500 uppercase">
          Target Dana
        </h3>
        <div className="mt-3 space-y-2.5">
          {GOAL_OPTIONS.map((goal) => {
            const checked = selectedGoals.includes(goal.key);
            return (
              <button
                key={goal.key}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => onToggleGoal(goal.key)}
                className="group flex w-full cursor-pointer items-center gap-2.5 text-left text-sm"
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                    checked
                      ? "border-neutral-950 bg-neutral-950 text-white"
                      : "border-neutral-300 bg-white group-hover:border-neutral-500"
                  }`}
                >
                  {checked && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
                <span
                  className={
                    checked
                      ? "font-semibold text-neutral-950"
                      : "text-neutral-700 group-hover:text-neutral-950"
                  }
                >
                  {goal.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function JelajahDiscover({
  campaigns = [],
  isLoggedIn = false,
  displayName = "",
}) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [selectedStages, setSelectedStages] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [locationQuery, setLocationQuery] = useState("");
  const [progressFilter, setProgressFilter] = useState("all");
  const [selectedGoals, setSelectedGoals] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortKey, setSortKey] = useState("dekat");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const stageCounts = useMemo(() => {
    const counts = { petisi: 0, urun_dana: 0, terdanai: 0 };
    for (const item of campaigns) {
      if (activeCategory !== "all" && item.category !== activeCategory) continue;
      if (counts[item.stage] !== undefined) counts[item.stage] += 1;
    }
    return counts;
  }, [campaigns, activeCategory]);

  const topLocations = useMemo(() => {
    const seen = new Map();
    for (const item of campaigns) {
      const loc = String(item.location || "").trim();
      if (!loc) continue;
      seen.set(loc, (seen.get(loc) || 0) + 1);
    }
    return [...seen.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([loc]) => loc);
  }, [campaigns]);

  const filteredCampaigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const locQ = locationQuery.trim().toLowerCase();

    const matched = campaigns.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      if (selectedStages.length > 0 && !selectedStages.includes(item.stage)) {
        return false;
      }
      if (selectedLocation !== "all" && item.location !== selectedLocation) {
        return false;
      }
      if (
        locQ &&
        !String(item.location || "").toLowerCase().includes(locQ)
      ) {
        return false;
      }
      if (progressFilter !== "all") {
        const pct = getCampaignProgress(item);
        if (progressFilter === "high" && pct < 70) return false;
        if (progressFilter === "mid" && (pct < 30 || pct >= 70)) return false;
        if (progressFilter === "early" && pct >= 30) return false;
      }
      if (!matchesGoalFilter(item.funding_target, selectedGoals)) {
        return false;
      }
      if (q) {
        const hay = `${item.title} ${item.location} ${item.creator_name} ${item.summary}`
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...matched];
    if (sortKey === "dana") {
      sorted.sort(
        (a, b) => Number(b.funding_raised || 0) - Number(a.funding_raised || 0)
      );
    } else if (sortKey === "suara") {
      sorted.sort(
        (a, b) => (b.signature_count || 0) - (a.signature_count || 0)
      );
    } else if (sortKey === "terbaru") {
      sorted.sort(
        (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)
      );
    } else {
      sorted.sort((a, b) => getCampaignProgress(b) - getCampaignProgress(a));
    }
    return sorted;
  }, [
    campaigns,
    activeCategory,
    selectedStages,
    selectedLocation,
    locationQuery,
    progressFilter,
    selectedGoals,
    searchQuery,
    sortKey,
  ]);

  const activeCategoryObj =
    CATEGORY_TABS.find((c) => c.key === activeCategory) || CATEGORY_TABS[0];
  const activeSortObj =
    SORT_OPTIONS.find((s) => s.key === sortKey) || SORT_OPTIONS[0];
  const indicatorCategory = hoveredCategory ?? activeCategory;

  const activeFilterCount =
    selectedStages.length +
    (selectedLocation !== "all" ? 1 : 0) +
    (locationQuery.trim() ? 1 : 0) +
    (progressFilter !== "all" ? 1 : 0) +
    selectedGoals.length;

  const hasAnyActiveFilter =
    activeCategory !== "all" ||
    activeFilterCount > 0 ||
    searchQuery.trim().length > 0;

  function resetAllFilters() {
    setActiveCategory("all");
    setSelectedStages([]);
    setSelectedLocation("all");
    setLocationQuery("");
    setProgressFilter("all");
    setSelectedGoals([]);
    setSearchQuery("");
  }

  const filterPanelProps = {
    stageCounts,
    selectedStages,
    onToggleStage: (key) =>
      setSelectedStages((prev) => toggleArrayItem(prev, key)),
    locationOptions: topLocations,
    selectedLocation,
    onSelectLocation: setSelectedLocation,
    locationQuery,
    onLocationQueryChange: setLocationQuery,
    progressFilter,
    onProgressFilterChange: setProgressFilter,
    selectedGoals,
    onToggleGoal: (key) =>
      setSelectedGoals((prev) => toggleArrayItem(prev, key)),
    hasActiveFilters: hasAnyActiveFilter,
    onReset: resetAllFilters,
  };

  const activeChips = [
    ...selectedStages.map((key) => ({
      id: `stage-${key}`,
      label: STAGE_OPTIONS.find((s) => s.key === key)?.label || key,
      onRemove: () => setSelectedStages((prev) => prev.filter((k) => k !== key)),
    })),
    ...(selectedLocation !== "all"
      ? [
          {
            id: "location",
            label: selectedLocation,
            onRemove: () => setSelectedLocation("all"),
          },
        ]
      : []),
    ...(locationQuery.trim()
      ? [
          {
            id: "loc-query",
            label: `Lokasi: ${locationQuery.trim()}`,
            onRemove: () => setLocationQuery(""),
          },
        ]
      : []),
    ...(progressFilter !== "all"
      ? [
          {
            id: "progress",
            label:
              PROGRESS_OPTIONS.find((p) => p.key === progressFilter)?.label ||
              progressFilter,
            onRemove: () => setProgressFilter("all"),
          },
        ]
      : []),
    ...selectedGoals.map((key) => ({
      id: `goal-${key}`,
      label: GOAL_OPTIONS.find((g) => g.key === key)?.label || key,
      onRemove: () => setSelectedGoals((prev) => prev.filter((k) => k !== key)),
    })),
    ...(searchQuery.trim()
      ? [
          {
            id: "search",
            label: `"${searchQuery.trim()}"`,
            onRemove: () => setSearchQuery(""),
          },
        ]
      : []),
  ];

  const gridKey = [
    activeCategory,
    selectedStages.join(","),
    selectedLocation,
    locationQuery.trim(),
    progressFilter,
    selectedGoals.join(","),
    searchQuery.trim(),
    sortKey,
  ].join("|");

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-white">
      {/* Slim Horizontal Category Strip (Kickstarter Discover Pattern) */}
      <div className="border-b border-neutral-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 sm:px-10 lg:px-14">
          <div
            onMouseLeave={() => setHoveredCategory(null)}
            className="flex items-center gap-6 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORY_TABS.map((cat) => {
              const isActive = activeCategory === cat.key;
              const isCurrent = indicatorCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  onMouseEnter={() => setHoveredCategory(cat.key)}
                  onFocus={() => setHoveredCategory(cat.key)}
                  onBlur={() => setHoveredCategory(null)}
                  className={`relative shrink-0 cursor-pointer py-4 text-sm font-semibold transition-colors ${
                    isActive || isCurrent
                      ? "text-neutral-950"
                      : "text-neutral-500 hover:text-neutral-950"
                  }`}
                >
                  {cat.label}
                  {isCurrent && (
                    <motion.span
                      layoutId="jelajah-category-underline"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                      className="bg-lentera-gradient pointer-events-none absolute inset-x-0 bottom-0 h-0.5 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="hidden shrink-0 items-center gap-3 py-2.5 sm:flex">
            {isLoggedIn && displayName && (
              <Link
                href="/profil"
                className="text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-950"
              >
                Halo, <span className="font-semibold text-neutral-950">{displayName}</span>
              </Link>
            )}
            <CreateCampaignModal
              isLoggedIn={isLoggedIn}
              trigger={
                <span className="inline-flex items-center gap-1.5">
                  <Plus className="h-3.5 w-3.5" />
                  Mulai Petisi
                </span>
              }
              triggerClassName="cursor-pointer rounded-lg bg-orange-500 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-orange-600"
            />
          </div>
        </div>
      </div>

      {/* Main 2-Column Discover Workspace */}
      <div className="mx-auto flex max-w-7xl items-start gap-10 px-6 py-8 sm:px-10 lg:px-14">
        {/* Left Sticky Filter Rail */}
        <aside className="sticky top-24 hidden w-60 shrink-0 lg:block">
          <FilterPanel {...filterPanelProps} />
        </aside>

        {/* Right Header Toolbar + Borderless Grid */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              {activeCategory !== "all" && (
                <p className="text-xs font-medium text-neutral-500">
                  Jelajah / {activeCategoryObj.label}
                </p>
              )}
              <div className="flex items-baseline gap-3">
                <h1 className="font-display text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
                  {activeCategory === "all"
                    ? "Semua Inovasi"
                    : activeCategoryObj.label}
                </h1>
                <span className="text-xs font-medium text-neutral-500">
                  {filteredCampaigns.length} inovasi
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Instant Search */}
              <div className="relative flex-1 sm:w-60 sm:flex-initial">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <input
                  id="jelajah-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari judul, kreator, atau lokasi..."
                  className="w-full rounded-lg border border-neutral-200 bg-white py-2 pl-9 pr-3 text-sm text-neutral-950 outline-none transition-colors focus:border-neutral-950"
                />
              </div>

              {/* Mobile Filter Drawer Trigger */}
              <Dialog.Root
                open={mobileFilterOpen}
                onOpenChange={setMobileFilterOpen}
              >
                <Dialog.Trigger asChild>
                  <button
                    type="button"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm font-semibold text-neutral-800 transition-colors hover:border-neutral-400 lg:hidden"
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                    Filter
                    {activeFilterCount > 0 && (
                      <span className="rounded-full bg-orange-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>
                </Dialog.Trigger>

                <Dialog.Portal>
                  <Dialog.Overlay className="fixed inset-0 z-50 bg-neutral-950/50 backdrop-blur-xs animate-in fade-in-0 duration-150 lg:hidden" />
                  <Dialog.Content className="fixed inset-y-0 left-0 z-50 flex w-full max-w-xs flex-col bg-white p-6 shadow-xl outline-none animate-in slide-in-from-left duration-200 lg:hidden">
                    <div className="flex items-center justify-between pb-2">
                      <Dialog.Title className="font-display text-base font-bold text-neutral-950">
                        Filter Inovasi
                      </Dialog.Title>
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
                    <Dialog.Description className="sr-only">
                      Saring daftar inovasi berdasarkan tahap, lokasi, progres,
                      dan target dana.
                    </Dialog.Description>

                    <div className="mt-2 flex-1 overflow-y-auto pr-1">
                      <FilterPanel {...filterPanelProps} />
                    </div>

                    <div className="border-t border-neutral-200 pt-4">
                      <button
                        type="button"
                        onClick={() => setMobileFilterOpen(false)}
                        className="w-full cursor-pointer rounded-lg bg-neutral-950 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-500"
                      >
                        Lihat {filteredCampaigns.length} Inovasi
                      </button>
                    </div>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>

              {/* Sort Dropdown (Radix) */}
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button
                    type="button"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-600 transition-colors hover:border-neutral-400 focus:border-neutral-950 focus:outline-none"
                  >
                    <ArrowUpDown className="h-4 w-4 shrink-0 text-neutral-500" />
                    <span className="whitespace-nowrap">
                      Urutkan:{" "}
                      <strong className="font-semibold text-neutral-950">
                        {activeSortObj.label}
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
                    {SORT_OPTIONS.map((opt) => {
                      const active = opt.key === sortKey;
                      return (
                        <DropdownMenu.Item
                          key={opt.key}
                          onSelect={() => setSortKey(opt.key)}
                          className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm outline-none transition-colors ${
                            active
                              ? "bg-orange-50/70 font-semibold text-orange-600"
                              : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950"
                          }`}
                        >
                          <span>{opt.label}</span>
                          {active && (
                            <Check className="h-4 w-4 shrink-0 text-orange-600" />
                          )}
                        </DropdownMenu.Item>
                      );
                    })}
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            </div>
          </div>

          {/* Active Filter Chips */}
          {activeChips.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-800 transition-colors hover:border-neutral-400 hover:bg-white"
                >
                  <span>{chip.label}</span>
                  <X className="h-3 w-3 text-neutral-500" />
                </button>
              ))}
              <button
                type="button"
                onClick={resetAllFilters}
                className="cursor-pointer px-1.5 text-xs font-semibold text-orange-600 hover:underline"
              >
                Reset semua
              </button>
            </div>
          )}

          {/* Borderless 3-Column Cards Grid */}
          {filteredCampaigns.length === 0 ? (
            <div className="mt-10 rounded-xl border border-neutral-200/80 bg-neutral-50/50 p-12 text-center">
              <p className="font-display text-lg font-bold text-neutral-950">
                Tidak ada inovasi yang cocok dengan filter ini
              </p>
              <p className="mt-1.5 text-sm text-neutral-500">
                Coba longgarkan pilihan tahap, lokasi, atau kata kunci
                pencarian Anda.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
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
              className="mt-7 grid gap-x-6 gap-y-9 sm:grid-cols-2 xl:grid-cols-3"
            >
              {filteredCampaigns.map((campaign) => (
                <CampaignCard key={campaign.slug} campaign={campaign} />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
