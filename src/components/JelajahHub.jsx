"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import * as Tabs from "@radix-ui/react-tabs";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Leaf,
  MapPin,
  Newspaper,
  Plus,
  ShieldCheck,
  Store,
  Users,
} from "lucide-react";
import CampaignCard from "@/components/CampaignCard";
import CreateCampaignModal from "@/components/CreateCampaignModal";
import CreatorAvatar from "@/components/CreatorAvatar";
import {
  CATEGORY_META,
  STAGE_META,
  formatRupiah,
  getProgressPercent,
} from "@/lib/format";

const CURATED_TABS = [
  { key: "petisi", label: "Hampir Lolos Petisi", href: "/petisi", linkLabel: "Semua Petisi" },
  { key: "urun_dana", label: "Sedang Galang Dana", href: "/urun-dana", linkLabel: "Semua Urun Dana" },
  { key: "terdanai", label: "Kisah Terdanai", href: "/urun-dana?status=terdanai", linkLabel: "Semua Terdanai" },
];

const PILLAR_INFO = [
  {
    key: "iklim",
    icon: Leaf,
    iconBg: "bg-green-100 text-green-700",
    description:
      "Energi surya, air bersih desa, biogas komunal, dan solusi ketahanan ekologi warga.",
  },
  {
    key: "ekonomi",
    icon: Store,
    iconBg: "bg-orange-100 text-orange-600",
    description:
      "Koperasi penenun, cold storage nelayan, bengkel vokasi, hingga pasar rakyat inklusif.",
  },
  {
    key: "digital",
    icon: ShieldCheck,
    iconBg: "bg-blue-100 text-blue-700",
    description:
      "Keamanan siber koperasi, literasi anti-penipuan lansia, dan akses internet terpencil.",
  },
];

const HOW_IT_WORKS = [
  {
    num: "01",
    title: "Validasi Publik lewat Petisi",
    body: "Warga menandatangani petisi untuk membuktikan urgensi dan kesiapan komunitas sebelum penggalangan dana dimulai.",
  },
  {
    num: "02",
    title: "Transisi Otomatis ke Urun Dana",
    body: "Begitu kuota suara tercapai, inovasi otomatis terbuka bagi publik untuk mendukung RAB dan paket apresiasi.",
  },
  {
    num: "03",
    title: "Realisasi & Kabar Transparan",
    body: "Setiap progres lapangan, alokasi anggaran, dan linimasa pelaksanaan dilaporkan terbuka kepada seluruh pendukung.",
  },
];

export default function JelajahHub({
  campaigns = [],
  newsItems = [],
  isLoggedIn = false,
  displayName = "",
}) {
  const [activeTab, setActiveTab] = useState("petisi");
  const [hoveredTab, setHoveredTab] = useState(null);

  const summary = useMemo(() => {
    const totalVotes = campaigns.reduce(
      (sum, item) => sum + Number(item.signature_count || 0),
      0
    );
    const totalFunding = campaigns.reduce(
      (sum, item) => sum + Number(item.funding_raised || 0),
      0
    );
    return {
      totalCampaigns: campaigns.length,
      totalVotes,
      totalFunding,
    };
  }, [campaigns]);

  const spotlight = useMemo(() => {
    const activeFunding = campaigns
      .filter((item) => item.stage === "urun_dana")
      .sort(
        (a, b) =>
          getProgressPercent(b.funding_raised, b.funding_target) -
          getProgressPercent(a.funding_raised, a.funding_target)
      );
    if (activeFunding.length > 0) return activeFunding[0];

    const petitions = campaigns
      .filter((item) => item.stage === "petisi")
      .sort(
        (a, b) =>
          getProgressPercent(b.signature_count, b.signature_target) -
          getProgressPercent(a.signature_count, a.signature_target)
      );
    return petitions[0] || campaigns[0] || null;
  }, [campaigns]);

  const curatedLists = useMemo(() => {
    const petisi = campaigns
      .filter((item) => item.stage === "petisi")
      .sort(
        (a, b) =>
          getProgressPercent(b.signature_count, b.signature_target) -
          getProgressPercent(a.signature_count, a.signature_target)
      )
      .slice(0, 3);

    const urun_dana = campaigns
      .filter((item) => item.stage === "urun_dana")
      .sort(
        (a, b) =>
          getProgressPercent(b.funding_raised, b.funding_target) -
          getProgressPercent(a.funding_raised, a.funding_target)
      )
      .slice(0, 3);

    const terdanai = campaigns
      .filter((item) => item.stage === "terdanai")
      .slice(0, 3);

    return { petisi, urun_dana, terdanai };
  }, [campaigns]);

  const pillarStats = useMemo(() => {
    const map = {};
    for (const key of ["iklim", "ekonomi", "digital"]) {
      const items = campaigns.filter((c) => c.category === key);
      const votes = items.reduce(
        (sum, c) => sum + Number(c.signature_count || 0),
        0
      );
      map[key] = { count: items.length, votes };
    }
    return map;
  }, [campaigns]);

  const activeItems = curatedLists[activeTab] || [];
  const activeTabMeta =
    CURATED_TABS.find((t) => t.key === activeTab) || CURATED_TABS[0];
  const indicatorTab = hoveredTab ?? activeTab;

  const spotStage = spotlight
    ? STAGE_META[spotlight.stage] || STAGE_META.urun_dana
    : null;
  const spotIsPetition = spotlight?.stage === "petisi";
  const spotPercent = spotlight
    ? spotIsPetition
      ? getProgressPercent(spotlight.signature_count, spotlight.signature_target)
      : getProgressPercent(spotlight.funding_raised, spotlight.funding_target)
    : 0;

  return (
    <div className="bg-white">
      {/* Editorial Masthead */}
      <section className="border-b border-neutral-200/80 bg-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
                {isLoggedIn && displayName
                  ? `Jelajah Lentera, ${displayName}`
                  : "Jelajah Lentera"}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                Sorotan inovasi terpilih, kabar lapangan terbaru, dan info
                gerakan komunitas Nusantara.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {isLoggedIn && (
                <Link
                  href="/profil"
                  className="rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-800 transition-colors hover:border-neutral-950"
                >
                  Aktivitas Saya
                </Link>
              )}
              <CreateCampaignModal
                isLoggedIn={isLoggedIn}
                trigger={
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="h-4 w-4" />
                    Mulai Petisi
                  </span>
                }
                triggerClassName="cursor-pointer rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-600"
              />
            </div>
          </div>

          <div className="mt-8 grid gap-4 border-t border-neutral-200/80 pt-6 sm:grid-cols-3">
            <div>
              <p className="font-display text-2xl font-extrabold text-neutral-950">
                {summary.totalCampaigns} Inisiatif
              </p>
              <p className="mt-0.5 text-xs text-neutral-600">
                Petisi &amp; urun dana aktif di Nusantara
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-blue-700">
                {summary.totalVotes.toLocaleString("id-ID")} Suara
              </p>
              <p className="mt-0.5 text-xs text-neutral-600">
                Validasi warga yang tercatat langsung
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-extrabold text-orange-600">
                {formatRupiah(summary.totalFunding)}
              </p>
              <p className="mt-0.5 text-xs text-neutral-600">
                Dana komunitas terkumpul bersama
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Sorotan Utama & Kabar Terbaru Lapangan */}
      {spotlight && (
        <section className="mx-auto max-w-7xl px-6 pt-10 sm:px-10 lg:px-14">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left 7 Cols: Editorial Spotlight */}
            <div className="lg:col-span-7">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-neutral-950">
                  Sorotan Minggu Ini
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600">
                  <Flame className="h-3.5 w-3.5" />
                  Pilihan Editor
                </span>
              </div>

              <Link
                href={`/ide/${spotlight.slug}`}
                className="group relative block aspect-16/11 overflow-hidden rounded-2xl bg-neutral-950 sm:aspect-16/10"
              >
                <img
                  src={spotlight.image_url}
                  alt={spotlight.title}
                  className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/95 via-neutral-950/55 to-neutral-950/20" />

                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-7">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                    {spotStage?.label}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-white/85">
                    <MapPin className="h-3.5 w-3.5 text-yellow-400" />
                    {spotlight.location}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <h3 className="font-display text-2xl font-extrabold leading-tight text-white transition-colors group-hover:text-yellow-300 sm:text-3xl">
                    {spotlight.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-relaxed text-white/80">
                    {spotlight.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <CreatorAvatar
                        name={spotlight.creator_name}
                        avatarUrl={spotlight.profiles?.avatar_url}
                        size="sm"
                        showName={false}
                      />
                      <span className="text-xs font-semibold text-white">
                        {spotlight.creator_name}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-neutral-950 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                      Baca Cerita &amp; Dukung
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-white/90">
                      <span>
                        {spotIsPetition
                          ? `${spotlight.signature_count} / ${spotlight.signature_target} suara`
                          : `${formatRupiah(spotlight.funding_raised)} terkumpul`}
                      </span>
                      <span>{spotPercent}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                      <div
                        className="bg-lentera-gradient h-full rounded-full"
                        style={{ width: `${spotPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            {/* Right 5 Cols: Kabar Terbaru Lapangan */}
            <div className="lg:col-span-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold text-neutral-950">
                  <Newspaper className="h-4 w-4 text-orange-500" />
                  Kabar Terbaru Lapangan
                </h2>
                <Link
                  href="/urun-dana"
                  className="text-xs font-semibold text-orange-600 hover:underline"
                >
                  Lihat semua
                </Link>
              </div>

              <div className="divide-y divide-neutral-200/80 rounded-2xl border border-neutral-200/80 bg-white px-5">
                {newsItems.map((news) => (
                  <Link
                    key={news.slug}
                    href={`/ide/${news.slug}`}
                    className="group flex gap-3.5 py-4 first:pt-5 last:pb-5"
                  >
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                      <img
                        src={news.image_url}
                        alt={news.campaignTitle}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold text-orange-600">
                        {news.date} &bull; {news.location}
                      </p>
                      <h3 className="mt-0.5 line-clamp-2 font-display text-sm font-bold leading-snug text-neutral-950 transition-colors group-hover:text-orange-600">
                        {news.title}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-xs text-neutral-500">
                        {news.body}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 2: Curated Highlight Tabs (Radix Tabs + Motion) */}
      <section className="mx-auto max-w-7xl px-6 pt-14 sm:px-10 lg:px-14">
        <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-neutral-950">
                Sorotan Pilihan
              </h2>

              <Tabs.List
                onMouseLeave={() => setHoveredTab(null)}
                className="mt-3 flex items-center gap-6 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {CURATED_TABS.map((tab) => {
                  const isActive = activeTab === tab.key;
                  const isCurrent = indicatorTab === tab.key;
                  return (
                    <Tabs.Trigger
                      key={tab.key}
                      value={tab.key}
                      onMouseEnter={() => setHoveredTab(tab.key)}
                      onFocus={() => setHoveredTab(tab.key)}
                      onBlur={() => setHoveredTab(null)}
                      className={`relative shrink-0 cursor-pointer pb-3 text-sm font-semibold outline-none transition-colors ${
                        isActive || isCurrent
                          ? "text-neutral-950"
                          : "text-neutral-500 hover:text-neutral-950"
                      }`}
                    >
                      {tab.label}
                      {isCurrent && (
                        <motion.span
                          layoutId="jelajah-curated-tab"
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 38,
                          }}
                          className="bg-lentera-gradient pointer-events-none absolute inset-x-0 bottom-0 h-0.5 rounded-full"
                        />
                      )}
                    </Tabs.Trigger>
                  );
                })}
              </Tabs.List>
            </div>

            <Link
              href={activeTabMeta.href}
              className="inline-flex shrink-0 items-center gap-1.5 pb-3 text-sm font-semibold text-orange-600 transition-colors hover:text-orange-700"
            >
              {activeTabMeta.linkLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className={`grid gap-x-6 gap-y-9 ${
                  activeItems.length === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {activeItems.map((campaign) => (
                  <CampaignCard key={campaign.slug} campaign={campaign} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </Tabs.Root>
      </section>

      {/* Section 3: 3 Pilar Ketahanan & Info Cara Kerja Lentera */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-neutral-950">
              Pilar Ketahanan &amp; Info Platform
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              Telusuri inisiatif berdasarkan fokus dampak atau pelajari mekanisme
              dua tahap Lentera.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {PILLAR_INFO.map((pillar) => {
            const Icon = pillar.icon;
            const meta = CATEGORY_META[pillar.key];
            const stat = pillarStats[pillar.key] || { count: 0, votes: 0 };

            return (
              <div
                key={pillar.key}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200/80 bg-[#FAF8F5] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${pillar.iconBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold text-neutral-500">
                      {stat.count} inisiatif &bull;{" "}
                      {stat.votes.toLocaleString("id-ID")} suara
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-neutral-950">
                    {meta?.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-4 border-t border-neutral-200/70 pt-4 text-xs font-bold">
                  <Link
                    href={`/petisi?category=${pillar.key}`}
                    className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                  >
                    Lihat Petisi
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/urun-dana?category=${pillar.key}`}
                    className="inline-flex items-center gap-1 text-orange-600 hover:underline"
                  >
                    Lihat Urun Dana
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Info Strip: Cara Kerja Lentera */}
        <div className="mt-10 rounded-2xl border border-neutral-200/80 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-orange-600 uppercase">
            <Users className="h-4 w-4" />
            Cara Kerja Lentera
          </div>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.num} className="flex gap-3.5">
                <span className="font-display text-xl font-extrabold text-orange-500">
                  {step.num}
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-neutral-950">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-100 pt-5">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              Semua proyek urun dana telah lolos ambang validasi petisi warga.
            </span>
            <div className="flex items-center gap-4 text-xs font-bold">
              <Link href="/petisi" className="text-neutral-950 hover:text-orange-600">
                Jelajahi Petisi &rarr;
              </Link>
              <Link href="/urun-dana" className="text-neutral-950 hover:text-orange-600">
                Jelajahi Urun Dana &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
