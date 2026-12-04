"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  CheckCircle2,
  Flame,
  Loader2,
  Share2,
  Sparkles,
  Users,
} from "lucide-react";
import AuthModal from "@/components/AuthModal";
import PledgeModal from "@/components/PledgeModal";
import { toggleSignatureAction } from "@/lib/actions";
import {
  STAGE_META,
  formatRupiah,
  getProgressPercent,
} from "@/lib/format";

export default function CampaignActions({
  campaign,
  isLoggedIn,
  initialSigned,
}) {
  const router = useRouter();
  const stageMeta = STAGE_META[campaign.stage] || STAGE_META.petisi;
  const isPetition = campaign.stage === "petisi";
  const isFunding = campaign.stage === "urun_dana";

  const rewardTiers = Array.isArray(campaign.reward_tiers)
    ? campaign.reward_tiers
    : [];

  const [signed, setSigned] = useState(initialSigned);
  const [reason, setReason] = useState("");
  const [voluntaryAgreed, setVoluntaryAgreed] = useState(true);
  const [pledgeModalOpen, setPledgeModalOpen] = useState(false);
  const [selectedModalTier, setSelectedModalTier] = useState(
    rewardTiers[0] || null
  );
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [celebrationMsg, setCelebrationMsg] = useState("");

  useEffect(() => {
    function onSelectTier(event) {
      const tier = event.detail;
      if (!tier) return;
      setSelectedModalTier(tier);
      setPledgeModalOpen(true);
    }

    window.addEventListener("lentera:select-tier", onSelectTier);
    return () => window.removeEventListener("lentera:select-tier", onSelectTier);
  }, []);

  const signaturePercent = getProgressPercent(
    campaign.signature_count,
    campaign.signature_target
  );
  const fundingPercent = getProgressPercent(
    campaign.funding_raised,
    campaign.funding_target
  );

  async function handleCopyShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleToggleSignature(event) {
    event.preventDefault();
    if (!signed && !voluntaryAgreed) {
      setErrorMsg("Centang persetujuan dukungan sebelum menandatangani petisi.");
      return;
    }

    setErrorMsg("");
    setFeedbackMsg("");
    setCelebrationMsg("");
    setLoading(true);

    const res = await toggleSignatureAction({
      campaignId: campaign.id,
      slug: campaign.slug,
      reason,
    });

    setLoading(false);

    if (res?.error) {
      setErrorMsg(res.error);
      return;
    }

    setSigned(Boolean(res.signed));
    if (res.signed) {
      setReason("");
      if (res.upgradedToFunding) {
        setCelebrationMsg(
          "Target petisi tercapai! Kampanye ini otomatis naik ke tahap Urun Dana."
        );
      } else {
        setFeedbackMsg("Terima kasih! Tanda tangan petisi Anda telah tercatat.");
      }
    } else {
      setFeedbackMsg("Tanda tangan petisi Anda telah dibatalkan.");
    }

    router.refresh();
  }

  function openPledgeWithTier(tier = null) {
    setSelectedModalTier(tier || rewardTiers[0] || null);
    setPledgeModalOpen(true);
  }

  return (
    <div id="panel-dukungan" className="sticky top-24 space-y-5">
      <div className="rounded-xl border border-neutral-200/80 bg-white p-6">
        {/* 2-Step Pipeline Indicator */}
        <div className="grid grid-cols-2 gap-2 rounded-lg border border-neutral-200/70 bg-neutral-50/70 p-2 text-xs">
          <div
            className={`flex items-center justify-between gap-1.5 rounded-md px-2.5 py-2 font-semibold ${
              isPetition
                ? "bg-white text-blue-700 shadow-xs"
                : "text-green-700"
            }`}
          >
            <span>1. Validasi Petisi</span>
            {!isPetition && (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-600" />
            )}
          </div>
          <div
            className={`flex items-center justify-between gap-1.5 rounded-md px-2.5 py-2 font-semibold ${
              isFunding
                ? "bg-white text-orange-600 shadow-xs"
                : campaign.stage === "terdanai"
                ? "text-green-700"
                : "text-neutral-400"
            }`}
          >
            <span>2. Urun Dana</span>
            {campaign.stage === "terdanai" && (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-600" />
            )}
          </div>
        </div>

        <p className="mt-4 text-sm font-semibold text-neutral-950">
          {stageMeta.label}
        </p>
        <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">
          {stageMeta.description}
        </p>

        {/* Petition Progress */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-sm font-bold">
            <span className="inline-flex items-center gap-1.5 text-blue-700">
              <Users className="h-4 w-4" />
              Validasi Petisi
            </span>
            <span>
              {campaign.signature_count} / {campaign.signature_target}
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-neutral-100">
            <div
              className="h-full rounded-full bg-blue-500 transition-all duration-300"
              style={{ width: `${signaturePercent}%` }}
            />
          </div>
        </div>

        {/* Funding Progress */}
        <div className="mt-5 border-t border-neutral-100 pt-5">
          <div className="flex items-center justify-between text-sm font-bold">
            <span className="inline-flex items-center gap-1.5 text-orange-600">
              <Flame className="h-4 w-4" />
              Urun Dana
            </span>
            <span>{fundingPercent}%</span>
          </div>
          <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950">
            {formatRupiah(campaign.funding_raised)}
          </p>
          <p className="text-xs text-neutral-500">
            Target {formatRupiah(campaign.funding_target)} &bull;{" "}
            {campaign.backer_count || 0} pendukung
          </p>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-neutral-100">
            <div
              className="h-full rounded-full bg-orange-500 transition-all duration-300"
              style={{ width: `${fundingPercent}%` }}
            />
          </div>
        </div>

        {errorMsg && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {errorMsg}
          </div>
        )}

        {feedbackMsg && (
          <div className="mt-4 rounded-lg border border-green-200 bg-green-50 px-3.5 py-2.5 text-xs font-medium text-green-700">
            {feedbackMsg}
          </div>
        )}

        {celebrationMsg && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-orange-200 bg-orange-50 px-3.5 py-3 text-xs font-bold text-orange-800">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
            <span>{celebrationMsg}</span>
          </div>
        )}

        {/* Action Controls */}
        <div className="mt-6 space-y-3">
          {isPetition && !isLoggedIn && (
            <AuthModal
              nextPath={`/ide/${campaign.slug}`}
              triggerLabel="Masuk untuk Tanda Tangani Petisi"
              triggerClassName="block w-full cursor-pointer rounded-lg bg-blue-500 px-5 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-blue-600"
            />
          )}

          {isPetition && isLoggedIn && !signed && (
            <form onSubmit={handleToggleSignature} className="space-y-3">
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Alasan mendukung inovasi ini (opsional)"
                maxLength={140}
                className="w-full rounded-lg border border-neutral-200 px-3.5 py-2.5 text-xs outline-none focus:border-blue-500"
              />
              <label className="flex cursor-pointer items-start gap-2 text-[11px] leading-snug text-neutral-600">
                <input
                  type="checkbox"
                  checked={voluntaryAgreed}
                  onChange={(e) => setVoluntaryAgreed(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 rounded border-neutral-300 accent-blue-600"
                />
                <span>
                  Saya mendukung petisi ini secara sukarela agar inisiatif dapat
                  lanjut ke tahap pendanaan komunitas.
                </span>
              </label>
              <button
                type="submit"
                disabled={loading}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-600 disabled:opacity-60"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                Tanda Tangani Petisi
              </button>
            </form>
          )}

          {isPetition && isLoggedIn && signed && (
            <form onSubmit={handleToggleSignature} className="space-y-3">
              <div className="flex items-center justify-center gap-2 rounded-lg bg-green-50 px-4 py-3 text-xs font-bold text-green-700">
                <CheckCircle2 className="h-4 w-4" />
                Anda sudah menandatangani petisi ini
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full cursor-pointer rounded-lg border border-neutral-200 px-4 py-2.5 text-xs font-semibold text-neutral-600 transition-colors hover:bg-neutral-50 disabled:opacity-60"
              >
                {loading ? "Memproses..." : "Batalkan Tanda Tangan"}
              </button>
            </form>
          )}

          {isFunding && !isLoggedIn && (
            <AuthModal
              nextPath={`/ide/${campaign.slug}`}
              triggerLabel="Masuk untuk Dukung Pendanaan"
              triggerClassName="block w-full cursor-pointer rounded-lg bg-orange-500 px-5 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-orange-600"
            />
          )}

          {isFunding && isLoggedIn && (
            <div className="space-y-3">
              {rewardTiers.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-neutral-700">
                    Pilih Cepat Paket Dukungan
                  </p>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                    {rewardTiers.map((tier, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => openPledgeWithTier(tier)}
                        className="cursor-pointer rounded-lg border border-neutral-200 px-2 py-2 text-center transition-colors hover:border-orange-500 hover:bg-orange-50/60"
                      >
                        <span className="block truncate text-[11px] font-bold text-neutral-950">
                          {tier.name}
                        </span>
                        <span className="block text-[10px] font-bold text-orange-600">
                          {formatRupiah(tier.amount)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => openPledgeWithTier(null)}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600"
              >
                Dukung Proyek Ini
              </button>

              <PledgeModal
                open={pledgeModalOpen}
                onOpenChange={setPledgeModalOpen}
                campaign={campaign}
                initialTier={selectedModalTier}
              />
            </div>
          )}

          {campaign.stage === "terdanai" && (
            <div className="flex items-center justify-center gap-2 rounded-lg bg-green-50 px-5 py-3 text-sm font-bold text-green-700">
              <CheckCircle2 className="h-4 w-4" />
              Target Pendanaan Tercapai
            </div>
          )}

          <button
            type="button"
            onClick={handleCopyShare}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-neutral-200 px-4 py-2.5 text-xs font-semibold text-neutral-700 transition-colors hover:border-neutral-400 hover:bg-neutral-50"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-green-600" />
                Tautan Disalin
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                Bagikan Tautan Inovasi
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
