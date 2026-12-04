"use client";

import { ArrowUpRight, CheckCircle2, Lock } from "lucide-react";
import AuthModal from "@/components/AuthModal";
import { formatRupiah } from "@/lib/format";

export default function RewardTiersSection({
  rewardTiers = [],
  stage,
  isLoggedIn = false,
  slug = "",
}) {
  if (!Array.isArray(rewardTiers) || rewardTiers.length === 0) {
    return null;
  }

  const isFunding = stage === "urun_dana";
  const isPetition = stage === "petisi";

  function selectTier(tier) {
    if (!isFunding || !isLoggedIn) return;
    window.dispatchEvent(new CustomEvent("lentera:select-tier", { detail: tier }));
    const panel = document.getElementById("panel-dukungan");
    if (panel) {
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section className="mt-12 border-t border-neutral-100 pt-10">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-neutral-950">
            Opsi Paket Dukungan
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            {isPetition
              ? "Paket apresiasi berikut akan aktif secara otomatis setelah target petisi tercapai."
              : isFunding
              ? "Pilih paket kontribusi di bawah ini untuk langsung mengisi nominal dukungan."
              : "Target pendanaan telah tercapai. Terima kasih atas dukungan komunitas."}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {rewardTiers.map((tier, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between rounded-xl border border-neutral-200/80 bg-white p-5"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-base font-bold text-neutral-950">
                  {tier.name}
                </h3>
                {isPetition && (
                  <Lock className="h-4 w-4 shrink-0 text-neutral-400" />
                )}
              </div>

              <p className="mt-2 font-display text-xl font-extrabold text-orange-600">
                {formatRupiah(tier.amount)}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                {tier.perk}
              </p>
            </div>

            <div className="mt-5 border-t border-neutral-100 pt-4">
              {isFunding && isLoggedIn ? (
                <button
                  type="button"
                  onClick={() => selectTier(tier)}
                  className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-neutral-950 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-orange-500"
                >
                  Pilih Paket Ini
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              ) : isFunding ? (
                <AuthModal
                  nextPath={slug ? `/ide/${slug}` : "/urun-dana"}
                  trigger={
                    <span className="inline-flex items-center justify-center gap-1.5">
                      Pilih Paket Ini
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  }
                  triggerClassName="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-neutral-950 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-orange-500"
                />
              ) : isPetition ? (
                <p className="text-center text-xs font-medium text-neutral-500">
                  Terbuka saat Urun Dana
                </p>
              ) : (
                <p className="inline-flex w-full items-center justify-center gap-1.5 text-xs font-semibold text-green-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Kampanye Selesai
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
