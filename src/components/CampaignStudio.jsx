"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as Progress from "@radix-ui/react-progress";
import * as Slider from "@radix-ui/react-slider";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MapPin,
  Minus,
  Plus,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { ProjectGanttChart } from "@/components/CampaignCharts";
import CreatorAvatar from "@/components/CreatorAvatar";
import { createCampaignAction } from "@/lib/actions";
import {
  SUB_CATEGORIES,
  getSubCategoryByKey,
  suggestCategoryFromTitle,
} from "@/lib/categories";
import { formatRupiah } from "@/lib/format";

const TOTAL_STEPS = 5;
const MAX_RAB_ITEMS = 5;
const MIN_SIGNATURE_TARGET = 10;
const MAX_SIGNATURE_TARGET = 500;

const BUDGET_COLORS = [
  "#FF5E00",
  "#1D1D1D",
  "#FFBB05",
  "#16A34A",
  "#2563EB",
];

const INITIAL_RAB = [
  { id: "rab-1", label: "Pengadaan Alat & Material", amount: 12000000 },
  { id: "rab-2", label: "Instalasi & Uji Lapangan", amount: 6000000 },
  { id: "rab-3", label: "Pelatihan Warga & Operasional", amount: 4000000 },
];

const INITIAL_ROADMAP = [
  { title: "Validasi Petisi & Survei", startMonth: 1, durationMonths: 1 },
  { title: "Pengadaan & Urun Dana", startMonth: 2, durationMonths: 2 },
  { title: "Implementasi & Pelatihan", startMonth: 4, durationMonths: 2 },
  { title: "Evaluasi & Laporan Dampak", startMonth: 6, durationMonths: 1 },
];

const ID_NUMBER_FORMAT = new Intl.NumberFormat("id-ID");

function computeAllocations(items) {
  const amounts = items.map((item) => Math.max(0, Number(item.amount) || 0));
  const total = amounts.reduce((sum, val) => sum + val, 0);

  if (total <= 0) {
    return items.map((item, idx) => ({
      id: item.id,
      label: item.label.trim() || `Pos ${idx + 1}`,
      amount: 0,
      percent: 0,
      description: "Rencana alokasi dana proyek.",
    }));
  }

  const shares = amounts.map((amt, idx) => {
    const exact = (amt / total) * 100;
    const floor = Math.floor(exact);
    return { idx, amt, floor, remainder: exact - floor };
  });

  let remaining = 100 - shares.reduce((sum, s) => sum + s.floor, 0);
  const byRemainder = [...shares]
    .filter((s) => s.amt > 0)
    .sort((a, b) => b.remainder - a.remainder);

  for (let i = 0; i < remaining && byRemainder.length > 0; i += 1) {
    shares[byRemainder[i % byRemainder.length].idx].floor += 1;
  }

  return items.map((item, idx) => ({
    id: item.id,
    label: item.label.trim() || `Pos ${idx + 1}`,
    amount: amounts[idx],
    percent: shares[idx].floor,
    description: "Rencana alokasi dana proyek.",
  }));
}

function RupiahInput({ value, onChange, ariaLabel }) {
  const inputRef = useRef(null);
  const formatted = value > 0 ? ID_NUMBER_FORMAT.format(value) : "";

  function handleChange(event) {
    const raw = event.target.value;
    const caret = event.target.selectionStart ?? raw.length;
    const digitsBeforeCaret = raw.slice(0, caret).replace(/\D/g, "").length;
    const digits = raw.replace(/\D/g, "").slice(0, 12);
    const nextValue = digits ? Number.parseInt(digits, 10) : 0;

    onChange(nextValue);

    const nextFormatted = nextValue > 0 ? ID_NUMBER_FORMAT.format(nextValue) : "";
    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (!el || document.activeElement !== el) return;
      let pos = 0;
      let seenDigits = 0;
      while (pos < nextFormatted.length && seenDigits < digitsBeforeCaret) {
        if (/\d/.test(nextFormatted[pos])) {
          seenDigits += 1;
        }
        pos += 1;
      }
      el.setSelectionRange(pos, pos);
    });
  }

  return (
    <div className="flex items-center rounded-lg border border-neutral-200 bg-neutral-50/60 px-2.5 py-1.5 transition-colors focus-within:border-neutral-950 focus-within:bg-white">
      <span className="mr-1.5 select-none text-xs font-semibold text-neutral-400">
        Rp
      </span>
      <input
        ref={inputRef}
        type="text"
        inputMode="numeric"
        aria-label={ariaLabel}
        value={formatted}
        onChange={handleChange}
        placeholder="0"
        className="w-full min-w-0 bg-transparent text-right font-display text-sm font-bold tabular-nums text-orange-600 outline-none placeholder:text-neutral-300"
      />
    </div>
  );
}

function StudioBudgetChart({ allocation = [], totalTarget = 0 }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!Array.isArray(allocation) || allocation.length === 0) {
    return null;
  }

  const radius = 74;
  const circumference = 2 * Math.PI * radius;
  const activeSlices = allocation
    .map((item, idx) => ({ ...item, idx }))
    .filter((item) => item.amount > 0);
  const gap = activeSlices.length > 1 ? 3.5 : 0;
  const usableCircumference = Math.max(
    0,
    circumference - activeSlices.length * gap
  );

  let cursor = 0;
  const segments = activeSlices.map((item) => {
    const length =
      totalTarget > 0 ? (item.amount / totalTarget) * usableCircumference : 0;
    const offset = cursor;
    cursor += length + gap;
    return {
      ...item,
      length,
      offset,
      color: BUDGET_COLORS[item.idx % BUDGET_COLORS.length],
    };
  });

  const hoveredItem =
    hoveredIdx !== null && allocation[hoveredIdx] ? allocation[hoveredIdx] : null;

  return (
    <div className="rounded-xl border border-neutral-200/80 bg-white p-5">
      <div className="relative mx-auto aspect-square w-44 max-w-full sm:w-48">
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full overflow-visible"
          role="img"
          aria-label="Diagram alokasi anggaran RAB"
        >
          {segments.length === 0 ? (
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="#E5E5E5"
              strokeWidth="26"
            />
          ) : (
            <g transform="rotate(-90 100 100)">
              {segments.map((seg) => {
                const isDimmed = hoveredIdx !== null && hoveredIdx !== seg.idx;
                return (
                  <circle
                    key={seg.id || seg.idx}
                    cx="100"
                    cy="100"
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={hoveredIdx === seg.idx ? "29" : "26"}
                    strokeDasharray={`${seg.length} ${Math.max(
                      0,
                      circumference - seg.length
                    )}`}
                    strokeDashoffset={-seg.offset}
                    opacity={isDimmed ? 0.3 : 1}
                    className="cursor-pointer transition-all duration-150"
                    onMouseEnter={() => setHoveredIdx(seg.idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                  />
                );
              })}
            </g>
          )}
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          {hoveredItem ? (
            <>
              <span className="max-w-full truncate text-[11px] font-semibold text-neutral-500">
                {hoveredItem.label}
              </span>
              <span className="mt-0.5 max-w-full truncate font-display text-xs font-extrabold text-neutral-950 sm:text-sm">
                {formatRupiah(hoveredItem.amount)}
              </span>
              <span className="mt-0.5 text-[11px] font-bold text-orange-600">
                {hoveredItem.percent}%
              </span>
            </>
          ) : (
            <>
              <span className="text-[11px] font-medium text-neutral-500">
                Total RAB
              </span>
              <span className="mt-0.5 max-w-full truncate font-display text-xs font-extrabold text-neutral-950 sm:text-sm">
                {formatRupiah(totalTarget)}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-2.5 border-t border-neutral-100 pt-4">
        {allocation.map((item, idx) => {
          const color = BUDGET_COLORS[idx % BUDGET_COLORS.length];
          const isActive = hoveredIdx === idx;
          return (
            <div
              key={item.id || idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`flex items-start justify-between gap-3 rounded-lg px-2 py-1 text-xs transition-colors ${
                isActive ? "bg-neutral-50" : ""
              }`}
            >
              <div className="flex min-w-0 flex-1 items-start gap-2">
                <span
                  className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="break-words font-semibold leading-snug text-neutral-800">
                  {item.label}
                </span>
              </div>
              <div className="shrink-0 text-right tabular-nums">
                <span className="font-display font-extrabold text-neutral-950">
                  {item.percent}%
                </span>
                <span className="ml-1.5 text-neutral-500">
                  ({formatRupiah(item.amount)})
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca berkas gambar."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Format gambar tidak valid."));
      img.onload = () => {
        const maxW = 1200;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

export default function CampaignStudio({
  creatorName = "Inovator Lentera",
  creatorAvatar = null,
}) {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const nextRabIdRef = useRef(INITIAL_RAB.length + 1);

  const [step, setStep] = useState(1);

  // Step 1: Judul dulu -> deteksi kategori otomatis
  const [title, setTitle] = useState("");
  const [manualSubCatKey, setManualSubCatKey] = useState(null);
  const [showCatPicker, setShowCatPicker] = useState(false);
  const [location, setLocation] = useState("");

  // Step 2: Foto proyek & ringkasan
  const [uploadedImage, setUploadedImage] = useState("");
  const [imageSizeKb, setImageSizeKb] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [summary, setSummary] = useState("");

  // Step 3: Cerita
  const [story, setStory] = useState("");

  // Step 4: Target suara & RAB
  const [signatureTarget, setSignatureTarget] = useState(50);
  const [rabItems, setRabItems] = useState(INITIAL_RAB);

  // Step 5: Linimasa & terbit
  const [roadmapItems, setRoadmapItems] = useState(INITIAL_ROADMAP);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const detectedSubCat = useMemo(() => suggestCategoryFromTitle(title), [title]);
  const activeSubCat = manualSubCatKey
    ? getSubCategoryByKey(manualSubCatKey)
    : detectedSubCat || getSubCategoryByKey("umkm-koperasi");

  const totalFundingTarget = useMemo(
    () =>
      rabItems.reduce(
        (sum, item) => sum + Math.max(0, Number(item.amount) || 0),
        0
      ),
    [rabItems]
  );

  const computedAllocation = useMemo(
    () => computeAllocations(rabItems),
    [rabItems]
  );

  const ganttRoadmap = useMemo(
    () =>
      roadmapItems.map((item, idx) => ({
        ...item,
        status: idx === 0 ? "berjalan" : "rencana",
      })),
    [roadmapItems]
  );

  async function handleFileSelect(file) {
    if (!file) return;
    setErrorMsg("");
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Unggah foto berformat JPG, PNG, atau WebP.");
      return;
    }

    try {
      const dataUrl = await compressImageFile(file);
      if (dataUrl.length > 600000) {
        setErrorMsg("Ukuran foto terlalu besar. Coba gunakan foto lain.");
        return;
      }
      setUploadedImage(dataUrl);
      setImageSizeKb(Math.round((dataUrl.length * 3) / 4 / 1024));
    } catch (err) {
      setErrorMsg(err?.message || "Gagal memproses gambar.");
    }
  }

  function handleNext() {
    setErrorMsg("");
    if (step === 1) {
      if (title.trim().length < 5) {
        setErrorMsg("Judul inovasi minimal 5 karakter.");
        return;
      }
      if (location.trim().length < 3) {
        setErrorMsg("Lokasi dampak minimal 3 karakter.");
        return;
      }
    }
    if (step === 2 && summary.trim().length < 15) {
      setErrorMsg("Ringkasan singkat minimal 15 karakter.");
      return;
    }
    if (step === 3 && story.trim().length < 30) {
      setErrorMsg("Cerita & rencana solusi minimal 30 karakter.");
      return;
    }
    if (step === 4) {
      if (rabItems.some((item) => !item.label.trim())) {
        setErrorMsg("Lengkapi nama semua pos anggaran RAB.");
        return;
      }
      if (totalFundingTarget < 1000000) {
        setErrorMsg("Total anggaran RAB minimal Rp 1.000.000.");
        return;
      }
    }
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  }

  async function handlePublish(event) {
    event.preventDefault();
    setErrorMsg("");

    if (!agreed) {
      setErrorMsg("Centang komitmen transparansi sebelum menerbitkan.");
      return;
    }

    const metaPayload = {
      subCategory: activeSubCat.key,
      subCategoryLabel: activeSubCat.label,
      allocation: computedAllocation.map(({ label, percent, description }) => ({
        label,
        percent,
        description,
      })),
      roadmap: roadmapItems.map((item) => ({
        title: item.title.trim(),
        startMonth: Number(item.startMonth) || 1,
        durationMonths: Number(item.durationMonths) || 1,
        description: "",
      })),
    };

    const fullStory = [
      story.trim(),
      `<!--LENTERA_META:${JSON.stringify(metaPayload)}-->`,
    ].join("\n\n");

    setLoading(true);
    const res = await createCampaignAction({
      title,
      category: activeSubCat.pillar,
      location,
      summary,
      story: fullStory,
      signature_target: signatureTarget,
      funding_target: totalFundingTarget,
      image_url: uploadedImage,
    });

    if (res?.error) {
      setErrorMsg(res.error);
      setLoading(false);
      return;
    }

    router.push(`/ide/${res.slug}`);
    router.refresh();
  }

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-12">
      {/* LEFT: Calm Live Preview Canvas */}
      <div className="flex min-w-0 flex-col justify-between border-b border-neutral-200/80 bg-[#FAF8F5] px-6 py-8 sm:px-12 lg:col-span-5 lg:border-b-0 lg:border-r lg:px-10 xl:px-14 lg:py-10">
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-block transition-opacity hover:opacity-80">
            <img
              src="/logos/lentera-wordmark-dark.svg"
              alt="Lentera"
              className="h-9 w-auto"
            />
          </Link>
          <Link
            href="/petisi"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Keluar
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-md min-w-0 py-8">
          <p className="text-xs font-semibold text-neutral-500">
            Pratinjau Langsung
          </p>

          <AnimatePresence mode="wait" initial={false}>
            {step <= 3 && (
              <motion.div
                key="preview-card"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="mt-4 overflow-hidden rounded-xl border border-neutral-200/80 bg-white shadow-xs"
              >
                <div className="aspect-16/10 w-full overflow-hidden bg-neutral-900">
                  {uploadedImage ? (
                    <img
                      src={uploadedImage}
                      alt="Pratinjau sampul"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center px-6 text-center text-xs text-white/60">
                      Foto proyek Anda akan tampil di sini
                    </div>
                  )}
                </div>

                <div className="h-1 w-full bg-neutral-100">
                  <div className="h-full w-1/6 bg-blue-500" />
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                    <span className="font-semibold text-neutral-800">
                      {activeSubCat.label}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-orange-500" />
                      {location.trim() || "Lokasi Indonesia"}
                    </span>
                  </div>

                  <h3 className="mt-2.5 line-clamp-2 font-display text-lg font-bold leading-snug text-neutral-950">
                    {title.trim() || "Judul inovasi Anda"}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600">
                    {summary.trim() ||
                      "Ringkasan singkat masalah dan dampak proyek akan muncul di sini."}
                  </p>

                  <div className="mt-5 border-t border-neutral-100 pt-4">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-blue-700">
                        0 / {signatureTarget} suara
                      </span>
                      <span className="text-orange-600">
                        {formatRupiah(totalFundingTarget)}
                      </span>
                    </div>
                    <div className="mt-2.5">
                      <CreatorAvatar
                        name={creatorName}
                        avatarUrl={creatorAvatar}
                        size="xs"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="preview-budget"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="mt-4 space-y-4"
              >
                <div className="rounded-xl border border-neutral-200/80 bg-white p-5">
                  <p className="text-xs text-neutral-500">
                    {title.trim() || "Inovasi Anda"}
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-orange-600">
                    {formatRupiah(totalFundingTarget)}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-600">
                    Terbuka setelah mencapai{" "}
                    <strong className="text-blue-700">
                      {signatureTarget} suara petisi
                    </strong>
                  </p>
                </div>

                <StudioBudgetChart
                  allocation={computedAllocation}
                  totalTarget={totalFundingTarget}
                />
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="preview-gantt"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="mt-4 space-y-4"
              >
                <ProjectGanttChart roadmap={ganttRoadmap} />
                <div className="rounded-xl border border-neutral-200/80 bg-white p-4 text-xs text-neutral-600">
                  <p className="font-bold text-neutral-950">
                    {title.trim() || "Inovasi Anda"}
                  </p>
                  <p className="mt-1">
                    {activeSubCat.label} &bull; {location || "Indonesia"} &bull;{" "}
                    {signatureTarget} suara &bull;{" "}
                    {formatRupiah(totalFundingTarget)}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* RIGHT: Clean Focused Step Input */}
      <div className="flex min-w-0 items-center justify-center px-6 py-10 sm:px-12 lg:col-span-7 lg:px-14 xl:px-16">
        <form onSubmit={handlePublish} className="w-full max-w-xl">
          <div className="flex items-center justify-between text-sm font-semibold text-neutral-500">
            <span>
              Langkah {step} dari {TOTAL_STEPS}
            </span>
            <span className="text-xs text-neutral-400">
              {activeSubCat.pillarLabel}
            </span>
          </div>

          <Progress.Root
            value={(step / TOTAL_STEPS) * 100}
            className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100"
          >
            <Progress.Indicator
              className="bg-lentera-gradient h-full w-full transition-transform duration-300 ease-out"
              style={{
                transform: `translateX(-${100 - (step / TOTAL_STEPS) * 100}%)`,
              }}
            />
          </Progress.Root>

          {errorMsg && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {errorMsg}
            </div>
          )}

          <div className="mt-8 min-h-[340px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                {/* STEP 1: Judul dulu + deteksi kategori otomatis */}
                {step === 1 && (
                  <>
                    <div>
                      <h1 className="font-display text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                        Apa judul inovasi Anda?
                      </h1>
                      <p className="mt-2 text-sm text-neutral-600">
                        Tulis judulnya dulu, Lentera otomatis memilihkan bidang
                        yang paling sesuai.
                      </p>
                    </div>

                    <div>
                      <input
                        type="text"
                        maxLength={90}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Contoh: Cold Storage Tenaga Surya untuk Nelayan Lombok"
                        className="w-full rounded-xl border border-neutral-200 px-4 py-3.5 text-base font-medium text-neutral-950 outline-none focus:border-neutral-950"
                      />

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-neutral-200/80 bg-neutral-50/70 px-4 py-2.5 text-xs">
                        <span className="inline-flex items-center gap-1.5 text-neutral-700">
                          <Sparkles className="h-3.5 w-3.5 text-orange-500" />
                          {detectedSubCat || manualSubCatKey ? (
                            <>
                              Bidang:{" "}
                              <strong className="text-neutral-950">
                                {activeSubCat.label}
                              </strong>{" "}
                              ({activeSubCat.pillarLabel})
                            </>
                          ) : (
                            "Bidang akan terdeteksi otomatis dari judul Anda"
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowCatPicker((prev) => !prev)}
                          className="cursor-pointer font-semibold text-orange-600 hover:underline"
                        >
                          {showCatPicker ? "Tutup" : "Ubah"}
                        </button>
                      </div>

                      {showCatPicker && (
                        <select
                          value={activeSubCat.key}
                          onChange={(e) => {
                            setManualSubCatKey(e.target.value);
                            setShowCatPicker(false);
                          }}
                          className="mt-2.5 w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium text-neutral-950 outline-none focus:border-neutral-950"
                        >
                          {SUB_CATEGORIES.map((c) => (
                            <option key={c.key} value={c.key}>
                              {c.label} ({c.pillarLabel})
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="buat_location"
                        className="block text-sm font-semibold text-neutral-700"
                      >
                        Lokasi Dampak
                      </label>
                      <input
                        id="buat_location"
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Contoh: Lombok Tengah, NTB"
                        className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3 text-base text-neutral-950 outline-none focus:border-neutral-950"
                      />
                    </div>
                  </>
                )}

                {/* STEP 2: Upload foto asli & ringkasan */}
                {step === 2 && (
                  <>
                    <div>
                      <h1 className="font-display text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                        Unggah foto proyek &amp; ringkasan
                      </h1>
                      <p className="mt-2 text-sm text-neutral-600">
                        Gunakan foto lapangan atau prototipe asli dari perangkat
                        Anda.
                      </p>
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      onChange={(e) => handleFileSelect(e.target.files?.[0])}
                    />

                    {uploadedImage ? (
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-neutral-50/60 px-4 py-3 text-sm">
                        <span className="font-semibold text-green-700">
                          Foto siap tayang ({imageSizeKb} KB)
                        </span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="cursor-pointer rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 hover:border-neutral-400"
                          >
                            Ganti
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setUploadedImage("");
                              setImageSizeKb(0);
                            }}
                            className="cursor-pointer rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragActive(true);
                        }}
                        onDragLeave={() => setDragActive(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setDragActive(false);
                          handleFileSelect(e.dataTransfer.files?.[0]);
                        }}
                        onClick={() => fileInputRef.current?.click()}
                        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
                          dragActive
                            ? "border-orange-500 bg-orange-50/50"
                            : "border-neutral-300 bg-neutral-50/40 hover:border-neutral-400"
                        }`}
                      >
                        <Upload className="h-6 w-6 text-orange-500" />
                        <p className="mt-2.5 text-sm font-bold text-neutral-950">
                          Klik untuk unggah atau seret foto ke sini
                        </p>
                        <p className="mt-1 text-xs text-neutral-500">
                          JPG, PNG, atau WebP
                        </p>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="buat_summary"
                        className="block text-sm font-semibold text-neutral-700"
                      >
                        Ringkasan Singkat
                      </label>
                      <textarea
                        id="buat_summary"
                        rows={3}
                        maxLength={200}
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        placeholder="Jelaskan masalah dan manfaat utama dalam 1–2 kalimat."
                        className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3 text-base text-neutral-950 outline-none focus:border-neutral-950"
                      />
                    </div>
                  </>
                )}

                {/* STEP 3: Cerita */}
                {step === 3 && (
                  <>
                    <div>
                      <h1 className="font-display text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                        Ceritakan latar belakang &amp; solusinya
                      </h1>
                      <p className="mt-2 text-sm text-neutral-600">
                        Sampaikan siapa yang terdampak, mengapa mendesak, dan
                        cara kerja solusi Anda.
                      </p>
                    </div>

                    <textarea
                      rows={8}
                      value={story}
                      onChange={(e) => setStory(e.target.value)}
                      placeholder="Tulis cerita lengkap proyek Anda di sini..."
                      className="w-full rounded-xl border border-neutral-200 px-4 py-3.5 text-base leading-relaxed text-neutral-950 outline-none focus:border-neutral-950"
                    />
                  </>
                )}

                {/* STEP 4: Target Suara & RAB */}
                {step === 4 && (
                  <div className="space-y-4">
                    <div>
                      <h1 className="font-display text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                        Target suara &amp; rincian anggaran
                      </h1>
                      <p className="mt-1 text-xs text-neutral-600 sm:text-sm">
                        Atur batas dukungan petisi dan pos biaya proyek Anda.
                      </p>
                    </div>

                    {/* Target Suara Petisi */}
                    <div className="rounded-xl bg-blue-50/45 px-3.5 py-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="min-w-0">
                          <label
                            htmlFor="buat_signature_target"
                            className="block text-sm font-bold text-neutral-950"
                          >
                            Target Suara Petisi
                          </label>
                          <p className="text-[11px] text-neutral-500">
                            Batas dukungan sebelum urun dana dibuka
                          </p>
                        </div>

                        <div className="inline-flex items-center rounded-lg border border-blue-200/80 bg-white p-0.5">
                          <button
                            type="button"
                            aria-label="Kurangi 5 suara"
                            onClick={() =>
                              setSignatureTarget((prev) =>
                                Math.max(MIN_SIGNATURE_TARGET, prev - 5)
                              )
                            }
                            disabled={signatureTarget <= MIN_SIGNATURE_TARGET}
                            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-neutral-600 transition-colors hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <div className="flex items-baseline gap-1 px-1.5">
                            <input
                              id="buat_signature_target"
                              type="number"
                              min={MIN_SIGNATURE_TARGET}
                              max={MAX_SIGNATURE_TARGET}
                              value={signatureTarget}
                              onChange={(e) => {
                                const parsed = Number.parseInt(
                                  e.target.value,
                                  10
                                );
                                if (Number.isFinite(parsed)) {
                                  setSignatureTarget(
                                    Math.min(
                                      MAX_SIGNATURE_TARGET,
                                      Math.max(0, parsed)
                                    )
                                  );
                                } else {
                                  setSignatureTarget(0);
                                }
                              }}
                              onBlur={() =>
                                setSignatureTarget((prev) =>
                                  Math.min(
                                    MAX_SIGNATURE_TARGET,
                                    Math.max(
                                      MIN_SIGNATURE_TARGET,
                                      prev || MIN_SIGNATURE_TARGET
                                    )
                                  )
                                )
                              }
                              className="w-10 bg-transparent text-center font-display text-sm font-extrabold tabular-nums text-blue-700 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                            />
                            <span className="text-[11px] font-semibold text-blue-700">
                              suara
                            </span>
                          </div>
                          <button
                            type="button"
                            aria-label="Tambah 5 suara"
                            onClick={() =>
                              setSignatureTarget((prev) =>
                                Math.min(MAX_SIGNATURE_TARGET, prev + 5)
                              )
                            }
                            disabled={signatureTarget >= MAX_SIGNATURE_TARGET}
                            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-neutral-600 transition-colors hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      <Slider.Root
                        min={MIN_SIGNATURE_TARGET}
                        max={MAX_SIGNATURE_TARGET}
                        step={5}
                        value={[
                          Math.min(
                            MAX_SIGNATURE_TARGET,
                            Math.max(MIN_SIGNATURE_TARGET, signatureTarget)
                          ),
                        ]}
                        onValueChange={(v) =>
                          setSignatureTarget(v[0] ?? MIN_SIGNATURE_TARGET)
                        }
                        className="relative mt-2.5 flex h-4 w-full touch-none select-none items-center"
                      >
                        <Slider.Track className="relative h-1.5 grow overflow-hidden rounded-full bg-blue-100">
                          <Slider.Range className="absolute h-full rounded-full bg-blue-600" />
                        </Slider.Track>
                        <Slider.Thumb
                          aria-label="Target suara petisi"
                          className="block h-4 w-4 cursor-pointer rounded-full border-2 border-blue-600 bg-white shadow-sm outline-none focus:ring-2 focus:ring-blue-500/30"
                        />
                      </Slider.Root>
                    </div>

                    {/* Pos Anggaran (RAB) */}
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="block text-sm font-bold text-neutral-950">
                            Pos Anggaran (RAB)
                          </span>
                          <p
                            className={`text-[11px] ${
                              totalFundingTarget < 1000000
                                ? "font-medium text-red-600"
                                : "text-neutral-500"
                            }`}
                          >
                            {totalFundingTarget < 1000000
                              ? "Minimal total anggaran Rp 1.000.000"
                              : "Target dana dihitung otomatis"}
                          </p>
                        </div>

                        <div className="text-right">
                          <span className="block text-[10px] font-medium uppercase tracking-wide text-neutral-400">
                            Total Dana
                          </span>
                          <span
                            className={`font-display text-base font-extrabold tabular-nums sm:text-lg ${
                              totalFundingTarget < 1000000
                                ? "text-red-600"
                                : "text-orange-600"
                            }`}
                          >
                            {formatRupiah(totalFundingTarget)}
                          </span>
                        </div>
                      </div>

                      {/* Compact proportion bar */}
                      <div className="flex h-1.5 w-full gap-0.5 overflow-hidden rounded-full bg-neutral-200/70">
                        {computedAllocation.map((alloc, idx) =>
                          alloc.percent > 0 ? (
                            <div
                              key={alloc.id || idx}
                              style={{
                                width: `${alloc.percent}%`,
                                backgroundColor:
                                  BUDGET_COLORS[idx % BUDGET_COLORS.length],
                              }}
                              className="h-full transition-all duration-200"
                              title={`${alloc.label}: ${alloc.percent}%`}
                            />
                          ) : null
                        )}
                      </div>

                      {/* Compact RAB Item Rows */}
                      <div className="space-y-1.5">
                        {rabItems.map((item, idx) => {
                          const color =
                            BUDGET_COLORS[idx % BUDGET_COLORS.length];
                          const share = computedAllocation[idx]?.percent ?? 0;
                          const canRemove = rabItems.length > 2;

                          return (
                            <div
                              key={item.id}
                              className="flex flex-col gap-1.5 rounded-xl border border-neutral-200/90 bg-white px-2.5 py-2 transition-colors focus-within:border-neutral-950 sm:flex-row sm:items-center sm:gap-2"
                            >
                              <div className="flex min-w-0 flex-1 items-center gap-2">
                                <span
                                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                                  style={{ backgroundColor: color }}
                                />
                                <input
                                  type="text"
                                  value={item.label}
                                  onChange={(e) =>
                                    setRabItems((prev) =>
                                      prev.map((r) =>
                                        r.id === item.id
                                          ? { ...r, label: e.target.value }
                                          : r
                                      )
                                    )
                                  }
                                  placeholder="Nama pos biaya, mis. Pengadaan alat"
                                  aria-label={`Nama pos anggaran ${idx + 1}`}
                                  className="min-w-0 flex-1 bg-transparent text-sm font-medium text-neutral-950 outline-none placeholder:text-neutral-400"
                                />
                              </div>

                              <div className="flex items-center gap-1.5 sm:shrink-0">
                                <div className="min-w-0 flex-1 sm:w-36 sm:flex-none">
                                  <RupiahInput
                                    value={item.amount}
                                    ariaLabel={`Nominal pos anggaran ${idx + 1}`}
                                    onChange={(nextAmount) =>
                                      setRabItems((prev) =>
                                        prev.map((r) =>
                                          r.id === item.id
                                            ? { ...r, amount: nextAmount }
                                            : r
                                        )
                                      )
                                    }
                                  />
                                </div>

                                <span className="w-10 shrink-0 rounded-md bg-neutral-100 py-1 text-center text-[11px] font-bold tabular-nums text-neutral-700">
                                  {share}%
                                </span>

                                <button
                                  type="button"
                                  disabled={!canRemove}
                                  onClick={() =>
                                    setRabItems((prev) =>
                                      prev.filter((r) => r.id !== item.id)
                                    )
                                  }
                                  aria-label="Hapus pos"
                                  title={
                                    canRemove
                                      ? "Hapus pos"
                                      : "Minimal 2 pos anggaran"
                                  }
                                  className="cursor-pointer rounded-lg p-1 text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-neutral-400"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {rabItems.length < MAX_RAB_ITEMS && (
                        <button
                          type="button"
                          onClick={() => {
                            const newId = `rab-${nextRabIdRef.current}`;
                            nextRabIdRef.current += 1;
                            setRabItems((prev) => [
                              ...prev,
                              { id: newId, label: "", amount: 1000000 },
                            ]);
                          }}
                          className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-neutral-300 bg-white/80 px-3 py-2 text-xs font-semibold text-orange-600 transition-colors hover:border-orange-400 hover:bg-orange-50/40"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Tambah pos
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 5: Linimasa & Publikasikan */}
                {step === 5 && (
                  <>
                    <div>
                      <h1 className="font-display text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                        Atur linimasa &amp; publikasikan
                      </h1>
                      <p className="mt-2 text-sm text-neutral-600">
                        Sesuaikan jadwal 6 bulan pelaksanaan; Gantt chart di
                        kiri langsung diperbarui.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {roadmapItems.map((item, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-12 items-center gap-2"
                        >
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) =>
                              setRoadmapItems((prev) =>
                                prev.map((r, i) =>
                                  i === idx
                                    ? { ...r, title: e.target.value }
                                    : r
                                )
                              )
                            }
                            className="col-span-6 rounded-xl border border-neutral-200 px-3 py-2 text-sm text-neutral-950 outline-none focus:border-neutral-950"
                          />
                          <select
                            value={item.startMonth}
                            onChange={(e) =>
                              setRoadmapItems((prev) =>
                                prev.map((r, i) =>
                                  i === idx
                                    ? { ...r, startMonth: Number(e.target.value) }
                                    : r
                                )
                              )
                            }
                            className="col-span-3 rounded-xl border border-neutral-200 bg-white px-2.5 py-2 text-xs font-semibold text-neutral-800"
                          >
                            {[1, 2, 3, 4, 5, 6].map((m) => (
                              <option key={m} value={m}>
                                Bln {m}
                              </option>
                            ))}
                          </select>
                          <select
                            value={item.durationMonths}
                            onChange={(e) =>
                              setRoadmapItems((prev) =>
                                prev.map((r, i) =>
                                  i === idx
                                    ? {
                                        ...r,
                                        durationMonths: Number(e.target.value),
                                      }
                                    : r
                                )
                              )
                            }
                            className="col-span-3 rounded-xl border border-neutral-200 bg-white px-2.5 py-2 text-xs font-semibold text-neutral-800"
                          >
                            {[1, 2, 3, 4].map((d) => (
                              <option key={d} value={d}>
                                {d} bln
                              </option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-neutral-200 p-4">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-orange-500"
                      />
                      <span className="text-sm leading-relaxed text-neutral-700">
                        Saya menyatakan informasi ini benar dan siap melaporkan
                        perkembangan proyek secara terbuka.
                      </span>
                    </label>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-neutral-100 pt-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => {
                  setErrorMsg("");
                  setStep((s) => s - 1);
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 px-5 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali
              </button>
            ) : (
              <span />
            )}

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-neutral-950 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-500"
              >
                Lanjut
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600 disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" />
                )}
                Publikasikan Petisi
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
