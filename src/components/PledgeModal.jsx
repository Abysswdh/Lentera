"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import * as Progress from "@radix-ui/react-progress";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Landmark,
  Loader2,
  QrCode,
  Share2,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import AuthVisualPanel from "@/components/AuthVisualPanel";
import { createPledgeAction } from "@/lib/actions";
import { formatRupiah, getProgressPercent } from "@/lib/format";

const NOMINAL_CHIPS = [50000, 100000, 250000, 500000, 1000000];

const PAYMENT_CHANNELS = [
  { id: "QRIS Instan", note: "Verifikasi instan", icon: QrCode },
  { id: "Virtual Account", note: "Transfer bank nasional", icon: Landmark },
  { id: "E-Wallet", note: "GoPay / OVO / DANA", icon: Smartphone },
];

export default function PledgeModal({
  open,
  onOpenChange,
  campaign,
  initialTier = null,
}) {
  const router = useRouter();
  const rewardTiers = Array.isArray(campaign?.reward_tiers)
    ? campaign.reward_tiers
    : [];

  const [step, setStep] = useState(1);
  const [selectedTierName, setSelectedTierName] = useState("Dukungan Bebas");
  const [pledgeAmount, setPledgeAmount] = useState("50000");
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_CHANNELS[0].id);
  const [pledgeMessage, setPledgeMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [copied, setCopied] = useState(false);

  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      const chosen = initialTier || rewardTiers[0] || {
        name: "Dukungan Bebas",
        amount: 50000,
      };
      setStep(1);
      setSelectedTierName(chosen.name);
      setPledgeAmount(String(chosen.amount));
      setErrorMsg("");
      setReceipt(null);
    }
    wasOpenRef.current = open;
  }, [open, initialTier, rewardTiers]);

  const numericAmount = Number.parseInt(String(pledgeAmount || 0), 10) || 0;
  const fundingPercent = getProgressPercent(
    campaign?.funding_raised,
    campaign?.funding_target
  );

  async function handleConfirmPledge(event) {
    event.preventDefault();
    setErrorMsg("");
    if (numericAmount < 10000) {
      setErrorMsg("Minimal dukungan dana adalah Rp 10.000.");
      return;
    }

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

    setReceipt({
      refCode: `LNT-${String(Date.now()).slice(-6)}`,
      amount: res.amount,
      tierName: selectedTierName,
      methodLabel: paymentMethod,
      reachedGoal: Boolean(res.reachedFundingGoal),
    });
    setPledgeMessage("");
    setStep(3);
    router.refresh();
  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-neutral-950/65 backdrop-blur-xs data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 duration-200" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 grid max-h-[92vh] w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-2xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200 md:min-h-[580px] md:grid-cols-12">
          <Dialog.Title className="sr-only">Dukung Pendanaan</Dialog.Title>
          <Dialog.Description className="sr-only">
            Pilih paket dukungan, kanal simulasi, dan selesaikan kontribusi Anda.
          </Dialog.Description>

          {/* Left Ambient Slideshow */}
          <AuthVisualPanel
            headlinePrefix="Bersama"
            headlineAccent="wujudkan dampak."
            subtitle={campaign?.title || "Dukung proyek komunitas tervalidasi."}
            className="hidden p-10 md:col-span-5 md:flex md:flex-col md:justify-between"
            footerSlot={
              <div className="mt-5">
                <div className="flex justify-between text-xs font-bold text-white/90">
                  <span>{formatRupiah(campaign?.funding_raised)}</span>
                  <span>{fundingPercent}%</span>
                </div>
                <Progress.Root
                  value={fundingPercent}
                  className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/20"
                >
                  <Progress.Indicator
                    className="bg-lentera-gradient h-full w-full transition-transform duration-300"
                    style={{
                      transform: `translateX(-${100 - fundingPercent}%)`,
                    }}
                  />
                </Progress.Root>
              </div>
            }
          />

          {/* Right Spacious 3-Step Checkout */}
          <div className="flex max-h-[92vh] flex-col justify-between overflow-y-auto p-8 sm:p-12 md:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-neutral-500">
                  Langkah {step} dari 3
                </span>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Tutup"
                    className="cursor-pointer rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </Dialog.Close>
              </div>

              <Progress.Root
                value={(step / 3) * 100}
                className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100"
              >
                <Progress.Indicator
                  className="bg-lentera-gradient h-full w-full transition-transform duration-300 ease-out"
                  style={{ transform: `translateX(-${100 - (step / 3) * 100}%)` }}
                />
              </Progress.Root>

              {errorMsg && (
                <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {errorMsg}
                </div>
              )}
            </div>

            <form
              onSubmit={handleConfirmPledge}
              className="mt-8 flex flex-1 flex-col justify-between"
            >
              <AnimatePresence mode="wait" initial={false}>
                {step === 1 && (
                  <motion.div
                    key="pledge-1"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-6"
                  >
                    <h2 className="font-display text-2xl font-extrabold text-neutral-950">
                      Pilih paket atau nominal dukungan
                    </h2>

                    {rewardTiers.length > 0 && (
                      <RadioGroup.Root
                        value={selectedTierName}
                        onValueChange={(val) => {
                          const found = rewardTiers.find((t) => t.name === val);
                          setSelectedTierName(val);
                          if (found) setPledgeAmount(String(found.amount));
                        }}
                        className="space-y-2.5"
                      >
                        {rewardTiers.map((tier, idx) => (
                          <RadioGroup.Item
                            key={idx}
                            value={tier.name}
                            className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border border-neutral-200 p-4 text-left transition-colors hover:border-neutral-400 data-[state=checked]:border-orange-500 data-[state=checked]:bg-orange-50/70"
                          >
                            <div>
                              <p className="text-base font-bold text-neutral-950">
                                {tier.name}
                              </p>
                              <p className="mt-0.5 text-sm text-neutral-600">
                                {tier.perk}
                              </p>
                            </div>
                            <span className="shrink-0 font-display text-base font-extrabold text-orange-600">
                              {formatRupiah(tier.amount)}
                            </span>
                          </RadioGroup.Item>
                        ))}
                      </RadioGroup.Root>
                    )}

                    <div>
                      <div className="flex flex-wrap gap-2">
                        {NOMINAL_CHIPS.map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => {
                              setPledgeAmount(String(amt));
                              const match = rewardTiers.find(
                                (t) => Number(t.amount) === amt
                              );
                              setSelectedTierName(
                                match ? match.name : "Dukungan Bebas"
                              );
                            }}
                            className={`cursor-pointer rounded-lg border px-3 py-1.5 text-sm font-semibold ${
                              numericAmount === amt
                                ? "border-neutral-950 bg-neutral-950 text-white"
                                : "border-neutral-200 text-neutral-700 hover:border-neutral-400"
                            }`}
                          >
                            {formatRupiah(amt)}
                          </button>
                        ))}
                      </div>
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
                        className="mt-3 w-full rounded-xl border border-neutral-200 px-4 py-3 text-lg font-extrabold text-neutral-950 outline-none focus:border-orange-500"
                      />
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="pledge-2"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-6"
                  >
                    <h2 className="font-display text-2xl font-extrabold text-neutral-950">
                      Metode &amp; pesan dukungan
                    </h2>

                    <RadioGroup.Root
                      value={paymentMethod}
                      onValueChange={setPaymentMethod}
                      className="grid gap-3 sm:grid-cols-3"
                    >
                      {PAYMENT_CHANNELS.map((ch) => {
                        const Icon = ch.icon;
                        return (
                          <RadioGroup.Item
                            key={ch.id}
                            value={ch.id}
                            className="cursor-pointer rounded-xl border border-neutral-200 p-4 text-left transition-colors hover:border-neutral-400 data-[state=checked]:border-neutral-950 data-[state=checked]:bg-neutral-50"
                          >
                            <Icon className="h-5 w-5 text-orange-500" />
                            <p className="mt-2.5 text-sm font-bold text-neutral-950">
                              {ch.id}
                            </p>
                            <p className="mt-0.5 text-xs text-neutral-500">
                              {ch.note}
                            </p>
                          </RadioGroup.Item>
                        );
                      })}
                    </RadioGroup.Root>

                    <div>
                      <label
                        htmlFor="pledge_msg"
                        className="block text-sm font-semibold text-neutral-700"
                      >
                        Pesan untuk kreator (opsional)
                      </label>
                      <input
                        id="pledge_msg"
                        type="text"
                        maxLength={140}
                        value={pledgeMessage}
                        onChange={(e) => setPledgeMessage(e.target.value)}
                        placeholder="Tulis pesan semangat Anda..."
                        className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3 text-base outline-none focus:border-orange-500"
                      />
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-neutral-200/80 bg-neutral-50/70 px-5 py-4 text-sm">
                      <span className="font-medium text-neutral-600">
                        Total kontribusi (biaya platform Rp 0)
                      </span>
                      <span className="font-display text-lg font-extrabold text-orange-600">
                        {formatRupiah(numericAmount)}
                      </span>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="pledge-3"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-6"
                  >
                    <h2 className="font-display text-2xl font-extrabold text-neutral-950">
                      Dukungan Anda tercatat
                    </h2>

                    <div
                      className={`flex items-center gap-3 rounded-xl border p-4 text-sm font-semibold ${
                        receipt?.reachedGoal
                          ? "border-orange-200 bg-orange-50 text-orange-900"
                          : "border-green-200 bg-green-50 text-green-800"
                      }`}
                    >
                      {receipt?.reachedGoal ? (
                        <Sparkles className="h-5 w-5 shrink-0 text-orange-600" />
                      ) : (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
                      )}
                      <span>
                        {receipt?.reachedGoal
                          ? "Selamat! Proyek ini resmi mencapai 100% Terdanai."
                          : "Simulasi dukungan berhasil tercatat di Lentera."}
                      </span>
                    </div>

                    <dl className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50/50 p-5 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-neutral-500">Kode Referensi</dt>
                        <dd className="font-mono font-bold text-orange-600">
                          #{receipt?.refCode}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-neutral-500">Paket &amp; Kanal</dt>
                        <dd className="font-semibold text-neutral-950">
                          {receipt?.tierName} &bull; {receipt?.methodLabel}
                        </dd>
                      </div>
                      <div className="flex justify-between border-t border-neutral-200 pt-3 text-base font-extrabold">
                        <dt className="text-neutral-950">Total</dt>
                        <dd className="text-orange-600">
                          {formatRupiah(receipt?.amount)}
                        </dd>
                      </div>
                    </dl>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-neutral-100 pt-5">
                {step === 2 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg("");
                      setStep(1);
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 px-5 py-3 text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Kembali
                  </button>
                ) : step === 3 ? (
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 px-5 py-3 text-sm font-semibold text-neutral-700 hover:border-neutral-400"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-green-600" />
                        Tautan Disalin
                      </>
                    ) : (
                      <>
                        <Share2 className="h-4 w-4" />
                        Bagikan
                      </>
                    )}
                  </button>
                ) : (
                  <span />
                )}

                {step === 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg("");
                      if (numericAmount < 10000) {
                        setErrorMsg("Minimal dukungan dana adalah Rp 10.000.");
                        return;
                      }
                      setStep(2);
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-neutral-950 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-500"
                  >
                    Lanjut
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}

                {step === 2 && (
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600 disabled:opacity-60"
                  >
                    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                    Konfirmasi Dukungan
                  </button>
                )}

                {step === 3 && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenChange(false);
                      router.refresh();
                    }}
                    className="cursor-pointer rounded-xl bg-neutral-950 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-500"
                  >
                    Selesai
                  </button>
                )}
              </div>
            </form>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
