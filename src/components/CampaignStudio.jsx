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
  Plus,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { BudgetDonutChart, ProjectGanttChart } from "@/components/CampaignCharts";
import CreatorAvatar from "@/components/CreatorAvatar";
import { createCampaignAction } from "@/lib/actions";
import {
  SUB_CATEGORIES,
  getSubCategoryByKey,
  suggestCategoryFromTitle,
} from "@/lib/categories";
import { formatRupiah } from "@/lib/format";

const TOTAL_STEPS = 5;

const INITIAL_RAB = [
  { label: "Pengadaan Alat & Material", amount: 12000000 },
  { label: "Instalasi & Uji Lapangan", amount: 6000000 },
  { label: "Pelatihan Warga & Operasional", amount: 4000000 },
];

const INITIAL_ROADMAP = [
  { title: "Validasi Petisi & Survei", startMonth: 1, durationMonths: 1 },
  { title: "Pengadaan & Urun Dana", startMonth: 2, durationMonths: 2 },
  { title: "Implementasi & Pelatihan", startMonth: 4, durationMonths: 2 },
  { title: "Evaluasi & Laporan Dampak", startMonth: 6, durationMonths: 1 },
];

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

  const computedAllocation = useMemo(() => {
    const safeTotal = totalFundingTarget > 0 ? totalFundingTarget : 1;
    let used = 0;
    return rabItems.map((item, idx) => {
      const percent =
        idx === rabItems.length - 1
          ? Math.max(0, 100 - used)
          : Math.round(((Number(item.amount) || 0) / safeTotal) * 100);
      used += percent;
      return {
        label: item.label || `Pos ${idx + 1}`,
        percent,
        description: "Rencana alokasi dana proyek.",
      };
    });
  }, [rabItems, totalFundingTarget]);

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
    if (step === 4 && totalFundingTarget < 1000000) {
      setErrorMsg("Total anggaran RAB minimal Rp 1.000.000.");
      return;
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
      allocation: computedAllocation,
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
      <div className="flex flex-col justify-between border-b border-neutral-200/80 bg-[#FAF8F5] px-6 py-8 sm:px-12 lg:col-span-5 lg:border-b-0 lg:border-r lg:px-14 lg:py-10">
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

        <div className="mx-auto my-auto w-full max-w-md py-8">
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

                <BudgetDonutChart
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
      <div className="flex items-center justify-center px-6 py-10 sm:px-12 lg:col-span-7 lg:px-16">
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
                  <>
                    <div>
                      <h1 className="font-display text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                        Target suara &amp; rincian anggaran
                      </h1>
                      <p className="mt-2 text-sm text-neutral-600">
                        Target dana dihitung otomatis dari pos anggaran di bawah.
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-sm font-semibold">
                        <span className="text-neutral-700">
                          Target Suara Petisi
                        </span>
                        <span className="font-display text-lg font-extrabold text-blue-700">
                          {signatureTarget} suara
                        </span>
                      </div>
                      <Slider.Root
                        min={10}
                        max={500}
                        step={5}
                        value={[signatureTarget]}
                        onValueChange={(v) => setSignatureTarget(v[0] || 50)}
                        className="relative mt-4 flex h-5 w-full touch-none select-none items-center"
                      >
                        <Slider.Track className="relative h-2 grow overflow-hidden rounded-full bg-neutral-100">
                          <Slider.Range className="absolute h-full rounded-full bg-blue-600" />
                        </Slider.Track>
                        <Slider.Thumb
                          aria-label="Target suara petisi"
                          className="block h-5 w-5 cursor-pointer rounded-full border-2 border-blue-600 bg-white shadow-md outline-none"
                        />
                      </Slider.Root>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-neutral-700">
                          Pos Anggaran (RAB)
                        </span>
                        {rabItems.length < 5 && (
                          <button
                            type="button"
                            onClick={() =>
                              setRabItems((prev) => [
                                ...prev,
                                { label: "Pos Tambahan", amount: 2500000 },
                              ])
                            }
                            className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-orange-600 hover:underline"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Tambah pos
                          </button>
                        )}
                      </div>

                      {rabItems.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2.5">
                          <input
                            type="text"
                            value={item.label}
                            onChange={(e) =>
                              setRabItems((prev) =>
                                prev.map((r, i) =>
                                  i === idx
                                    ? { ...r, label: e.target.value }
                                    : r
                                )
                              )
                            }
                            placeholder="Nama pos biaya"
                            className="min-w-0 flex-1 rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-950"
                          />
                          <input
                            type="number"
                            min={100000}
                            step={100000}
                            value={item.amount}
                            onChange={(e) =>
                              setRabItems((prev) =>
                                prev.map((r, i) =>
                                  i === idx
                                    ? { ...r, amount: e.target.value }
                                    : r
                                )
                              )
                            }
                            className="w-36 rounded-xl border border-neutral-200 px-3 py-2.5 text-sm font-bold text-orange-600 outline-none focus:border-neutral-950"
                          />
                          {rabItems.length > 2 && (
                            <button
                              type="button"
                              onClick={() =>
                                setRabItems((prev) =>
                                  prev.filter((_, i) => i !== idx)
                                )
                              }
                              aria-label="Hapus pos"
                              className="cursor-pointer rounded-lg p-2 text-neutral-400 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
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
