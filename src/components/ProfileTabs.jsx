"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Loader2, LogOut, Trash2 } from "lucide-react";
import CreateCampaignModal from "@/components/CreateCampaignModal";
import {
  deleteCampaignAction,
  signOutAction,
  updateProfileAction,
} from "@/lib/actions";
import {
  STAGE_META,
  formatRupiah,
  getProgressPercent,
} from "@/lib/format";

const ALLOWED_TABS = ["ide", "petisi", "dana", "pengaturan"];

export default function ProfileTabs({
  initialTab = "ide",
  userEmail,
  initialFullName,
  initialBio,
  createdCampaigns,
  signedCampaigns,
  pledges,
}) {
  const router = useRouter();
  const safeInitial = ALLOWED_TABS.includes(initialTab) ? initialTab : "ide";

  const [activeTab, setActiveTab] = useState(safeInitial);
  const [fullName, setFullName] = useState(initialFullName || "");
  const [bio, setBio] = useState(initialBio || "");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (ALLOWED_TABS.includes(initialTab)) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const tabs = [
    { key: "ide", label: "Ide Saya", count: createdCampaigns.length },
    { key: "petisi", label: "Petisi Didukung", count: signedCampaigns.length },
    { key: "dana", label: "Riwayat Urun Dana", count: pledges.length },
    { key: "pengaturan", label: "Pengaturan", count: null },
  ];

  async function handleSaveProfile(event) {
    event.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setSaving(true);

    const res = await updateProfileAction({ fullName, bio });
    setSaving(false);

    if (res?.error) {
      setErrorMsg(res.error);
      return;
    }

    setSuccessMsg("Profil berhasil diperbarui.");
    router.refresh();
  }

  async function handleDeleteCampaign(campaignId, title) {
    const confirmed = window.confirm(
      `Hapus ide "${title}"? Tindakan ini tidak dapat dibatalkan.`
    );
    if (!confirmed) return;

    setDeletingId(campaignId);
    const res = await deleteCampaignAction({ campaignId });
    setDeletingId(null);

    if (res?.error) {
      window.alert(res.error);
      return;
    }

    router.refresh();
  }

  return (
    <div className="mt-8">
      {/* Kickstarter-Style Horizontal Underline Tab Bar */}
      <div className="flex items-center gap-6 overflow-x-auto border-b border-neutral-200">
        {tabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTab(tab.key);
                setErrorMsg("");
                setSuccessMsg("");
              }}
              className={`-mb-px inline-flex shrink-0 items-center gap-2 border-b-2 pb-3 text-sm font-semibold transition-colors ${
                active
                  ? "border-orange-500 text-neutral-950"
                  : "border-transparent text-neutral-500 hover:text-neutral-950"
              }`}
            >
              <span>{tab.label}</span>
              {tab.count !== null && (
                <span className="text-xs font-bold text-neutral-400">
                  ({tab.count})
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6"
      >
        {activeTab === "ide" && (
          <div className="rounded-xl border border-neutral-200/80 bg-white p-6">
            {createdCampaigns.length === 0 ? (
              <div className="py-8 text-center">
                <p className="font-display text-base font-bold text-neutral-950">
                  Belum ada ide yang diajukan
                </p>
                <p className="mt-1 text-sm text-neutral-500">
                  Ajukan solusi inovatif Anda untuk divalidasi oleh komunitas.
                </p>
                <div className="mt-5">
                  <CreateCampaignModal
                    isLoggedIn
                    triggerLabel="Ajukan Ide Pertama"
                    triggerClassName="inline-flex rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-600"
                  />
                </div>
              </div>
            ) : (
              <div className="divide-y divide-neutral-100">
                {createdCampaigns.map((campaign) => {
                  const meta = STAGE_META[campaign.stage] || STAGE_META.petisi;
                  const isPetition = campaign.stage === "petisi";
                  const progress = isPetition
                    ? `${campaign.signature_count} / ${campaign.signature_target} suara`
                    : `${formatRupiah(campaign.funding_raised)} (${getProgressPercent(
                        campaign.funding_raised,
                        campaign.funding_target
                      )}%)`;

                  return (
                    <div
                      key={campaign.id}
                      className="flex flex-col justify-between gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-neutral-500">
                          <span className={isPetition ? "text-blue-700" : "text-orange-600"}>
                            {meta.label}
                          </span>
                          <span className="mx-2 text-neutral-300">&bull;</span>
                          <span>{progress}</span>
                        </p>
                        <Link
                          href={`/ide/${campaign.slug}`}
                          className="mt-1 block truncate font-display text-base font-bold text-neutral-950 hover:text-orange-600"
                        >
                          {campaign.title}
                        </Link>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <Link
                          href={`/ide/${campaign.slug}`}
                          className="rounded-lg border border-neutral-200 px-3.5 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50"
                        >
                          Lihat
                        </Link>
                        <button
                          type="button"
                          disabled={deletingId === campaign.id}
                          onClick={() =>
                            handleDeleteCampaign(campaign.id, campaign.title)
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-60"
                        >
                          {deletingId === campaign.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="h-3.5 w-3.5" />
                          )}
                          Hapus
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === "petisi" && (
          <div className="rounded-xl border border-neutral-200/80 bg-white p-6">
            {signedCampaigns.length === 0 ? (
              <div className="py-8 text-center">
                <p className="font-display text-base font-bold text-neutral-950">
                  Belum ada petisi yang ditandatangani
                </p>
                <p className="mt-1 text-sm text-neutral-500">
                  Dukung petisi inovasi agar dapat membuka tahap urun dana.
                </p>
                <Link
                  href="/petisi"
                  className="mt-5 inline-flex rounded-lg bg-neutral-950 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-500"
                >
                  Jelajahi Petisi
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-neutral-100">
                {signedCampaigns.map((item) => {
                  if (!item.campaigns) return null;
                  const meta =
                    STAGE_META[item.campaigns.stage] || STAGE_META.petisi;
                  return (
                    <Link
                      key={item.id}
                      href={`/ide/${item.campaigns.slug}`}
                      className="block py-4 first:pt-0 last:pb-0 hover:opacity-80"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-blue-700">
                          {meta.label}
                        </span>
                        <span className="text-neutral-500">
                          {item.campaigns.location}
                        </span>
                      </div>
                      <p className="mt-1 font-display text-base font-bold text-neutral-950">
                        {item.campaigns.title}
                      </p>
                      {item.reason && (
                        <p className="mt-1 text-xs italic text-neutral-600">
                          &ldquo;{item.reason}&rdquo;
                        </p>
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === "dana" && (
          <div className="rounded-xl border border-neutral-200/80 bg-white p-6">
            {pledges.length === 0 ? (
              <div className="py-8 text-center">
                <p className="font-display text-base font-bold text-neutral-950">
                  Belum ada riwayat urun dana
                </p>
                <p className="mt-1 text-sm text-neutral-500">
                  Bantu wujudkan proyek yang sudah lolos validasi publik.
                </p>
                <Link
                  href="/urun-dana"
                  className="mt-5 inline-flex rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-600"
                >
                  Lihat Proyek Urun Dana
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-neutral-100">
                {pledges.map((item) => {
                  if (!item.campaigns) return null;
                  return (
                    <Link
                      key={item.id}
                      href={`/ide/${item.campaigns.slug}`}
                      className="block py-4 first:pt-0 last:pb-0 hover:opacity-80"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-orange-600">
                          {formatRupiah(item.amount)}
                        </span>
                        <span className="text-xs font-medium text-neutral-500">
                          {item.tier_name || "Dukungan Bebas"}
                        </span>
                      </div>
                      <p className="mt-1 font-display text-base font-bold text-neutral-950">
                        {item.campaigns.title}
                      </p>
                      {item.message && (
                        <p className="mt-1 text-xs italic text-neutral-600">
                          &ldquo;{item.message}&rdquo;
                        </p>
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === "pengaturan" && (
          <div className="grid gap-6 md:grid-cols-12">
            <form
              onSubmit={handleSaveProfile}
              className="space-y-5 rounded-xl border border-neutral-200/80 bg-white p-6 md:col-span-8"
            >
              <div>
                <h2 className="font-display text-lg font-bold text-neutral-950">
                  Pengaturan Profil
                </h2>
                <p className="mt-1 text-xs text-neutral-500">
                  Perubahan nama akan tampil pada komentar dan ide yang baru Anda
                  buat.
                </p>
              </div>

              {errorMsg && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="rounded-lg border border-green-200 bg-green-50 px-3.5 py-2.5 text-xs font-medium text-green-700">
                  {successMsg}
                </div>
              )}

              <div>
                <label
                  htmlFor="profile_full_name"
                  className="block text-xs font-semibold text-neutral-700"
                >
                  Nama Lengkap
                </label>
                <input
                  id="profile_full_name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                />
              </div>

              <div>
                <label
                  htmlFor="profile_bio"
                  className="block text-xs font-semibold text-neutral-700"
                >
                  Bio Singkat
                </label>
                <textarea
                  id="profile_bio"
                  rows={3}
                  maxLength={240}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Ceritakan minat atau peran Anda di komunitas..."
                  className="mt-1.5 w-full rounded-lg border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-lg bg-neutral-950 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-500 disabled:opacity-60"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Simpan Perubahan
              </button>
            </form>

            <div className="space-y-4 rounded-xl border border-neutral-200/80 bg-white p-6 md:col-span-4">
              <h3 className="font-display text-base font-bold text-neutral-950">
                Informasi Akun
              </h3>
              <div>
                <p className="text-xs font-semibold text-neutral-500">
                  Email Terdaftar
                </p>
                <p className="mt-1 break-all text-sm font-medium text-neutral-900">
                  {userEmail}
                </p>
              </div>
              <div className="border-t border-neutral-100 pt-4">
                <form action={signOutAction}>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100"
                  >
                    <LogOut className="h-4 w-4" />
                    Keluar dari Akun
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
