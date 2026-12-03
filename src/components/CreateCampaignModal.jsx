"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Loader2, X } from "lucide-react";
import { createCampaignAction } from "@/lib/actions";

export default function CreateCampaignModal({
  trigger,
  triggerClassName = "",
  triggerLabel = "Mulai Petisi",
  defaultOpen = false,
  isLoggedIn = true,
  onTriggerClick,
}) {
  const router = useRouter();
  const [open, setOpen] = useState(defaultOpen);
  const [step, setStep] = useState(1);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("iklim");
  const [location, setLocation] = useState("");
  const [summary, setSummary] = useState("");
  const [story, setStory] = useState("");
  const [signatureTarget, setSignatureTarget] = useState("50");
  const [fundingTarget, setFundingTarget] = useState("15000000");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isLoggedIn) {
    return (
      <Link
        href="/masuk?next=/petisi?ajukan=1"
        onClick={() => onTriggerClick?.()}
        className={triggerClassName}
      >
        {trigger || triggerLabel}
      </Link>
    );
  }

  function resetForm() {
    setStep(1);
    setTitle("");
    setCategory("iklim");
    setLocation("");
    setSummary("");
    setStory("");
    setSignatureTarget("50");
    setFundingTarget("15000000");
    setImageUrl("");
    setErrorMsg("");
    setLoading(false);
  }

  function handleOpenChange(nextOpen) {
    setOpen(nextOpen);
    if (nextOpen) {
      onTriggerClick?.();
    } else {
      setErrorMsg("");
    }
  }

  function handleNextStep() {
    setErrorMsg("");
    if (title.trim().length < 5) {
      setErrorMsg("Judul inovasi minimal 5 karakter.");
      return;
    }
    if (location.trim().length < 3) {
      setErrorMsg("Lokasi dampak wajib diisi.");
      return;
    }
    if (summary.trim().length < 15) {
      setErrorMsg("Ringkasan singkat minimal 15 karakter.");
      return;
    }
    setStep(2);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMsg("");
    setLoading(true);

    const res = await createCampaignAction({
      title,
      category,
      location,
      summary,
      story,
      signature_target: signatureTarget,
      funding_target: fundingTarget,
      image_url: imageUrl,
    });

    if (res?.error) {
      setErrorMsg(res.error);
      setLoading(false);
      return;
    }

    resetForm();
    setOpen(false);
    router.push(`/ide/${res.slug}`);
    router.refresh();
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger asChild>
        <button type="button" className={triggerClassName}>
          {trigger || triggerLabel}
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-neutral-950/60 backdrop-blur-xs data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 duration-200" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border border-neutral-200 bg-white p-7 shadow-xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="font-display text-xl font-extrabold text-neutral-950">
                Ajukan Petisi Inovasi
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-xs text-neutral-500">
                Langkah {step} dari 2 &mdash;{" "}
                {step === 1
                  ? "Identitas & masalah utama"
                  : "Rencana solusi & target dukungan"}
              </Dialog.Description>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Tutup"
                className="rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          {/* 2-Segment Step Bar */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="bg-lentera-gradient h-1 rounded-full" />
            <div
              className={`h-1 rounded-full transition-colors ${
                step === 2 ? "bg-lentera-gradient" : "bg-neutral-200"
              }`}
            />
          </div>

          {errorMsg && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              {step === 1 ? (
              <>
                <div>
                  <label
                    htmlFor="modal_title"
                    className="block text-xs font-semibold text-neutral-700"
                  >
                    Judul Inovasi
                  </label>
                  <input
                    id="modal_title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Contoh: Cold Storage Tenaga Surya untuk Nelayan"
                    className="mt-1.5 w-full rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-950"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="modal_category"
                      className="block text-xs font-semibold text-neutral-700"
                    >
                      Kategori Fokus
                    </label>
                    <select
                      id="modal_category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-950"
                    >
                      <option value="iklim">Iklim &amp; Sumber Daya</option>
                      <option value="ekonomi">Ekonomi Inklusif</option>
                      <option value="digital">Digital Aman</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="modal_location"
                      className="block text-xs font-semibold text-neutral-700"
                    >
                      Lokasi Dampak
                    </label>
                    <input
                      id="modal_location"
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Contoh: Lombok Tengah, NTB"
                      className="mt-1.5 w-full rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-950"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal_summary"
                    className="block text-xs font-semibold text-neutral-700"
                  >
                    Ringkasan Singkat
                  </label>
                  <textarea
                    id="modal_summary"
                    rows={3}
                    required
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Jelaskan masalah dan manfaat utama dalam 1-2 kalimat."
                    className="mt-1.5 w-full rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-950"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="inline-flex items-center gap-2 rounded-lg bg-neutral-950 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-500"
                  >
                    Lanjut
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label
                    htmlFor="modal_story"
                    className="block text-xs font-semibold text-neutral-700"
                  >
                    Cerita &amp; Rencana Implementasi
                  </label>
                  <textarea
                    id="modal_story"
                    rows={4}
                    required
                    minLength={30}
                    value={story}
                    onChange={(e) => setStory(e.target.value)}
                    placeholder="Jelaskan siapa yang terdampak, cara kerja solusi, dan rencana penggunaan dana..."
                    className="mt-1.5 w-full rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-950"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="modal_sig_target"
                      className="block text-xs font-semibold text-neutral-700"
                    >
                      Target Suara Petisi
                    </label>
                    <input
                      id="modal_sig_target"
                      type="number"
                      required
                      min={5}
                      value={signatureTarget}
                      onChange={(e) => setSignatureTarget(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-950"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal_fund_target"
                      className="block text-xs font-semibold text-neutral-700"
                    >
                      Target Urun Dana (Rp)
                    </label>
                    <input
                      id="modal_fund_target"
                      type="number"
                      required
                      min={1000000}
                      step={500000}
                      value={fundingTarget}
                      onChange={(e) => setFundingTarget(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-950"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal_image"
                    className="block text-xs font-semibold text-neutral-700"
                  >
                    URL Gambar Sampul{" "}
                    <span className="font-normal text-neutral-500">
                      (opsional)
                    </span>
                  </label>
                  <input
                    id="modal_image"
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="mt-1.5 w-full rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm text-neutral-950 outline-none focus:border-neutral-950"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg("");
                      setStep(1);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-4 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Kembali
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-600 disabled:opacity-60"
                  >
                    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                    Publikasikan Petisi
                  </button>
                </div>
              </>
            )}
            </motion.div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
