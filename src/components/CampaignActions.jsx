"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Flame,
  Loader2,
  Sparkles,
  Users,
} from "lucide-react";
import { createPledgeAction, toggleSignatureAction } from "@/lib/actions";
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
  const defaultTier = rewardTiers[0] || {
    name: "Dukungan Bebas",
    amount: 50000,
  };

  const [signed, setSigned] = useState(initialSigned);
  const [reason, setReason] = useState("");
  const [selectedTierName, setSelectedTierName] = useState(defaultTier.name);
  const [pledgeAmount, setPledgeAmount] = useState(String(defaultTier.amount));
  const [pledgeMessage, setPledgeMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [celebrationMsg, setCelebrationMsg] = useState("");

  const signaturePercent = getProgressPercent(
    campaign.signature_count,
    campaign.signature_target
  );
  const fundingPercent = getProgressPercent(
    campaign.funding_raised,
    campaign.funding_target
  );

  async function handleToggleSignature(event) {
    event.preventDefault();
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

  async function handleCreatePledge(event) {
    event.preventDefault();
    setErrorMsg("");
    setFeedbackMsg("");
    setCelebrationMsg("");
    setLoading(true);

    const res = await createPledgeAction({
      campaignId: campaign.id,
      slug: campaign.slug,
      amount: pledgeAmount,
      tierName: selectedTierName,
      message: pledgeMessage,
    });

    setLoading(false);

    if (res?.error) {
      setErrorMsg(res.error);
      return;
    }

    setPledgeMessage("");
    if (res.reachedFundingGoal) {
      setCelebrationMsg(
        `Selamat! Dukungan ${formatRupiah(
          res.amount
        )} membuat target pendanaan 100% tercapai!`
      );
    } else {
      setFeedbackMsg(
        `Terima kasih! Simulasi dukungan ${formatRupiah(
          res.amount
        )} telah tercatat.`
      );
    }

    router.refresh();
  }

  function handleSelectTier(tier) {
    setSelectedTierName(tier.name);
    setPledgeAmount(String(tier.amount));
  }

  return (
    <div className="sticky top-24 space-y-6">
      <div className="rounded-xl border border-neutral-200/80 bg-white p-6">
        <p className="text-xs font-semibold text-neutral-500">
          {stageMeta.label}
        </p>
        <p className="mt-1 text-sm text-neutral-700">{stageMeta.description}</p>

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
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-neutral-50">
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
            {campaign.backer_count} pendukung
          </p>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-neutral-50">
            <div
              className="h-full rounded-full bg-orange-500 transition-all duration-300"
              style={{ width: `${fundingPercent}%` }}
            />
          </div>
        </div>

        {errorMsg && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {errorMsg}
          </div>
        )}

        {feedbackMsg && (
          <div className="mt-4 rounded-xl border border-green-200 bg-green-50 px-3.5 py-2.5 text-xs font-medium text-green-700">
            {feedbackMsg}
          </div>
        )}

        {celebrationMsg && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-3 text-xs font-bold text-orange-800">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
            <span>{celebrationMsg}</span>
          </div>
        )}

        {/* Action Controls */}
        <div className="mt-6">
          {isPetition && !isLoggedIn && (
            <Link
              href={`/masuk?next=${encodeURIComponent(`/ide/${campaign.slug}`)}`}
              className="block w-full rounded-xl bg-blue-500 px-5 py-3.5 text-center text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-600"
            >
              Masuk untuk Tanda Tangani Petisi
            </Link>
          )}

          {isPetition && isLoggedIn && !signed && (
            <form onSubmit={handleToggleSignature} className="space-y-3">
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Alasan mendukung (opsional)"
                maxLength={140}
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-xs outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-600 disabled:opacity-60"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                Tanda Tangani Petisi
              </button>
            </form>
          )}

          {isPetition && isLoggedIn && signed && (
            <form onSubmit={handleToggleSignature} className="space-y-3">
              <div className="flex items-center justify-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-xs font-bold text-green-700">
                <CheckCircle2 className="h-4 w-4" />
                Anda sudah menandatangani petisi ini
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-xs font-semibold text-neutral-600 transition-colors hover:bg-neutral-50 disabled:opacity-60"
              >
                {loading ? "Memproses..." : "Batalkan Tanda Tangan"}
              </button>
            </form>
          )}

          {isFunding && !isLoggedIn && (
            <Link
              href={`/masuk?next=${encodeURIComponent(`/ide/${campaign.slug}`)}`}
              className="block w-full rounded-xl bg-orange-500 px-5 py-3.5 text-center text-sm font-bold text-white shadow-sm transition-colors hover:bg-orange-600"
            >
              Masuk untuk Dukung Pendanaan
            </Link>
          )}

          {isFunding && isLoggedIn && (
            <form onSubmit={handleCreatePledge} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-neutral-700">
                  Nominal Dukungan (Rp)
                </label>
                <input
                  type="number"
                  min={10000}
                  step={10000}
                  required
                  value={pledgeAmount}
                  onChange={(e) => {
                    setPledgeAmount(e.target.value);
                    setSelectedTierName("Dukungan Bebas");
                  }}
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-orange-500"
                />
              </div>

              <input
                type="text"
                value={pledgeMessage}
                onChange={(e) => setPledgeMessage(e.target.value)}
                placeholder="Pesan semangat untuk kreator (opsional)"
                maxLength={140}
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-xs outline-none focus:border-orange-500"
              />

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600 disabled:opacity-60"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                Konfirmasi Dukungan (Simulasi)
              </button>
            </form>
          )}

          {campaign.stage === "terdanai" && (
            <div className="flex items-center justify-center gap-2 rounded-xl bg-green-50 px-5 py-3.5 text-sm font-bold text-green-700">
              <CheckCircle2 className="h-4 w-4" />
              Target Pendanaan Tercapai
            </div>
          )}
        </div>
      </div>

      {rewardTiers.length > 0 && (
        <div className="rounded-xl border border-neutral-200/80 bg-white p-6">
          <h3 className="font-display text-base font-bold text-neutral-950">
            Paket Dukungan
          </h3>
          <div className="mt-4 space-y-3">
            {rewardTiers.map((tier, idx) => {
              const selected =
                isFunding &&
                selectedTierName === tier.name &&
                Number(pledgeAmount) === Number(tier.amount);

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={!isFunding}
                  onClick={() => handleSelectTier(tier)}
                  className={`w-full rounded-lg border p-4 text-left transition-colors ${
                    selected
                      ? "border-orange-500 bg-orange-50/70"
                      : "border-neutral-200/80 bg-neutral-50/40 hover:border-orange-300"
                  } disabled:cursor-default disabled:hover:border-neutral-200/80`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-neutral-950">
                      {tier.name}
                    </span>
                    <span className="text-sm font-extrabold text-orange-600">
                      {formatRupiah(tier.amount)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                    {tier.perk}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
