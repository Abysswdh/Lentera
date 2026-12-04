"use client";

import { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import * as Accordion from "@radix-ui/react-accordion";
import { AnimatePresence, motion } from "motion/react";
import {
  BadgeCheck,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  HeartHandshake,
  MapPin,
  Wallet,
} from "lucide-react";
import { BudgetDonutChart, ProjectGanttChart } from "@/components/CampaignCharts";
import CommentSection from "@/components/CommentSection";
import { stripCampaignMeta } from "@/lib/campaign-details";
import { formatRupiah } from "@/lib/format";

function formatShortDate(dateString) {
  if (!dateString) return "";
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(dateString));
  } catch {
    return "";
  }
}

function getInitials(name) {
  const parts = String(name || "L")
    .trim()
    .split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
}

export default function CampaignDetailTabs({
  campaign,
  details,
  creatorInfo,
  supporters,
  comments,
  isLoggedIn,
}) {
  const [activeTab, setActiveTab] = useState("cerita");
  const [hoveredTab, setHoveredTab] = useState(null);
  const indicatorTab = hoveredTab ?? activeTab;

  const { signatures = [], pledges = [] } = supporters || {};
  const totalSupporterNotes = signatures.length + pledges.length;
  const creatorAvatar = creatorInfo?.profile?.avatar_url;
  const creatorCount = Math.max(
    creatorInfo?.campaignCount || 1,
    details?.creator?.completedCount || 1
  );

  const tabItems = [
    { value: "cerita", label: "Cerita & Inovator" },
    { value: "rencana", label: "Alokasi & Linimasa" },
    { value: "faq", label: `FAQ (${details.faqs.length})` },
    {
      value: "dukungan",
      label: `Kabar & Dukungan${
        totalSupporterNotes > 0 ? ` (${totalSupporterNotes})` : ""
      }`,
    },
    { value: "diskusi", label: `Diskusi (${comments.length})` },
  ];

  return (
    <Tabs.Root value={activeTab} onValueChange={setActiveTab} className="mt-8">
      <Tabs.List
        aria-label="Detail kampanye"
        onMouseLeave={() => setHoveredTab(null)}
        className="relative flex gap-6 overflow-x-auto overflow-y-hidden border-b border-neutral-200 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {tabItems.map((tab) => {
          const isCurrent = indicatorTab === tab.value;
          const isActive = activeTab === tab.value;

          return (
            <Tabs.Trigger
              key={tab.value}
              value={tab.value}
              onMouseEnter={() => setHoveredTab(tab.value)}
              onFocus={() => setHoveredTab(tab.value)}
              onBlur={() => setHoveredTab(null)}
              className={`relative shrink-0 cursor-pointer pb-3.5 text-sm font-semibold transition-colors focus:outline-none ${
                isActive || isCurrent
                  ? "text-neutral-950"
                  : "text-neutral-500 hover:text-neutral-950"
              }`}
            >
              {tab.label}
              {isCurrent && (
                <motion.span
                  layoutId="campaign-detail-tab-underline"
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  className="bg-lentera-gradient pointer-events-none absolute inset-x-0 bottom-0 h-0.5 rounded-full"
                />
              )}
            </Tabs.Trigger>
          );
        })}
      </Tabs.List>

      <AnimatePresence mode="wait" initial={false}>
        <Tabs.Content key={activeTab} value={activeTab} forceMount asChild>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pt-7 focus:outline-none"
          >
            {activeTab === "cerita" && (
              <>
                <div className="space-y-4 text-base leading-relaxed text-neutral-700">
                  <h2 className="font-display text-xl font-bold text-neutral-950">
                    Latar Belakang &amp; Solusi
                  </h2>
                  {stripCampaignMeta(campaign.story)
                    .replace(/\\n/g, "\n")
                    .split(/\n{2,}/)
                    .map((p) => p.trim())
                    .filter(Boolean)
                    .map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                </div>

                {/* Mengenal Inovator */}
                <div className="mt-10 rounded-xl border border-neutral-200/80 bg-neutral-50/40 p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    {creatorAvatar ? (
                      <img
                        src={creatorAvatar}
                        alt={campaign.creator_name}
                        className="h-14 w-14 shrink-0 rounded-full border border-neutral-200 object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-neutral-950 font-display text-base font-bold text-white">
                        {getInitials(campaign.creator_name)}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-bold text-neutral-950">
                          {campaign.creator_name}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700">
                          <BadgeCheck className="h-4 w-4" />
                          Terverifikasi
                        </span>
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-neutral-500">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-orange-500" />
                          {campaign.location}
                        </span>
                        <span>{details.creator.joinedLabel}</span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                        {details.creator.bio}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-6 border-t border-neutral-200/70 pt-4 text-xs">
                        <div>
                          <span className="block font-display text-base font-extrabold text-neutral-950">
                            {creatorCount}
                          </span>
                          <span className="text-neutral-500">
                            Inisiatif diajukan
                          </span>
                        </div>
                        <div>
                          <span className="block font-display text-base font-extrabold text-neutral-950">
                            {campaign.signature_count || 0}
                          </span>
                          <span className="text-neutral-500">
                            Validasi suara
                          </span>
                        </div>
                        <div>
                          <span className="block font-display text-base font-extrabold text-neutral-950">
                            {campaign.backer_count || 0}
                          </span>
                          <span className="text-neutral-500">
                            Pendukung dana
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === "rencana" && (
              <div className="space-y-10">
                <div>
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                    <div>
                      <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold text-neutral-950">
                        <Wallet className="h-5 w-5 text-orange-500" />
                        Rencana Alokasi Dana
                      </h2>
                      <p className="mt-1 text-sm text-neutral-600">
                        Distribusi transparan anggaran dari target{" "}
                        <strong className="text-neutral-950">
                          {formatRupiah(campaign.funding_target)}
                        </strong>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <BudgetDonutChart
                      allocation={details.allocation}
                      totalTarget={campaign.funding_target}
                    />
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {details.allocation.map((item) => {
                      const estAmount = Math.round(
                        (Number(campaign.funding_target || 0) * item.percent) /
                          100
                      );
                      return (
                        <div
                          key={item.label}
                          className="rounded-xl border border-neutral-200/80 bg-white p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-2">
                              <span
                                className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.barClass}`}
                              />
                              <h3 className="text-sm font-bold text-neutral-950">
                                {item.label}
                              </h3>
                            </div>
                            <span className="shrink-0 font-display text-sm font-extrabold text-orange-600">
                              {item.percent}%
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs font-semibold text-neutral-500">
                            Estimasi {formatRupiah(estAmount)}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                            {item.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Linimasa Pengembangan */}
                <div className="border-t border-neutral-100 pt-8">
                  <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold text-neutral-950">
                    <Calendar className="h-5 w-5 text-orange-500" />
                    Linimasa Pengembangan
                  </h2>

                  <div className="mt-5">
                    <ProjectGanttChart roadmap={details.roadmap} />
                  </div>

                  <ol className="mt-6 space-y-5 border-l-2 border-neutral-200 pl-6">
                    {details.roadmap.map((step, idx) => {
                      const isDone = step.status === "selesai";
                      const isCurrent = step.status === "berjalan";

                      return (
                        <li key={idx} className="relative">
                          <span
                            className={`absolute -left-[31px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-white ${
                              isDone
                                ? "border-green-600 text-green-600"
                                : isCurrent
                                ? "border-orange-500 text-orange-500"
                                : "border-neutral-300 text-neutral-300"
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="h-3 w-3" />
                            ) : (
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isCurrent ? "bg-orange-500" : "bg-neutral-300"
                                }`}
                              />
                            )}
                          </span>

                          <p
                            className={`text-xs font-semibold ${
                              isDone
                                ? "text-green-700"
                                : isCurrent
                                ? "text-orange-600"
                                : "text-neutral-500"
                            }`}
                          >
                            {step.period}
                          </p>
                          <h3 className="mt-1 font-display text-base font-bold text-neutral-950">
                            {step.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                            {step.description}
                          </p>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>
            )}

            {activeTab === "faq" && (
              <>
                <h2 className="font-display text-xl font-bold text-neutral-950">
                  Pertanyaan yang Sering Diajukan
                </h2>
                <p className="mt-1 text-sm text-neutral-600">
                  Informasi penting mengenai cara kerja, keamanan, dan realisasi
                  inisiatif ini.
                </p>

                <Accordion.Root
                  type="single"
                  collapsible
                  defaultValue="faq-0"
                  className="mt-6 space-y-3"
                >
                  {details.faqs.map((faq, idx) => (
                    <Accordion.Item
                      key={idx}
                      value={`faq-${idx}`}
                      className="overflow-hidden rounded-xl border border-neutral-200/80 bg-white"
                    >
                      <Accordion.Header>
                        <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-neutral-950 transition-colors hover:bg-neutral-50/60 sm:text-base">
                          <span>{faq.q}</span>
                          <ChevronDown className="h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                        </Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Content className="border-t border-neutral-100 px-5 py-4 text-sm leading-relaxed text-neutral-600">
                        {faq.a}
                      </Accordion.Content>
                    </Accordion.Item>
                  ))}
                </Accordion.Root>
              </>
            )}

            {activeTab === "dukungan" && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-xl font-bold text-neutral-950">
                    Kabar Terbaru Kreator
                  </h2>
                  <div className="mt-4 space-y-3">
                    {details.updates.map((upd, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-neutral-200/80 bg-white p-5"
                      >
                        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600">
                          <Clock className="h-3.5 w-3.5" />
                          {upd.date}
                        </p>
                        <h3 className="mt-1.5 font-display text-base font-bold text-neutral-950">
                          {upd.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                          {upd.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dukungan Live dari Supabase */}
                <div className="border-t border-neutral-100 pt-7">
                  <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold text-neutral-950">
                    <HeartHandshake className="h-5 w-5 text-orange-500" />
                    Jejak Dukungan Komunitas
                  </h2>

                  {totalSupporterNotes === 0 ? (
                    <p className="mt-3 text-sm text-neutral-500">
                      Belum ada catatan dukungan yang masuk setelah inisiatif
                      ini dipublikasikan. Tanda tangan atau dukungan dana Anda
                      akan tampil di sini.
                    </p>
                  ) : (
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {signatures.map((sig) => (
                        <div
                          key={sig.id}
                          className="rounded-xl border border-neutral-200/80 bg-white p-4"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-neutral-950">
                              {sig.profiles?.full_name || "Warga Pendukung"}
                            </span>
                            <span className="font-semibold text-blue-700">
                              Tanda Tangan Petisi
                            </span>
                          </div>
                          {sig.reason && (
                            <p className="mt-2 text-sm italic text-neutral-700">
                              &ldquo;{sig.reason}&rdquo;
                            </p>
                          )}
                          <p className="mt-2 text-xs text-neutral-400">
                            {formatShortDate(sig.created_at)}
                          </p>
                        </div>
                      ))}

                      {pledges.map((pledge) => (
                        <div
                          key={pledge.id}
                          className="rounded-xl border border-neutral-200/80 bg-white p-4"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-neutral-950">
                              {pledge.profiles?.full_name || "Kontributor"}
                            </span>
                            <span className="font-bold text-orange-600">
                              {formatRupiah(pledge.amount)}
                            </span>
                          </div>
                          {pledge.tier_name && (
                            <p className="mt-0.5 text-xs text-neutral-500">
                              Paket {pledge.tier_name}
                            </p>
                          )}
                          {pledge.message && (
                            <p className="mt-2 text-sm italic text-neutral-700">
                              &ldquo;{pledge.message}&rdquo;
                            </p>
                          )}
                          <p className="mt-2 text-xs text-neutral-400">
                            {formatShortDate(pledge.created_at)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "diskusi" && (
              <CommentSection
                campaignId={campaign.id}
                slug={campaign.slug}
                comments={comments}
                isLoggedIn={isLoggedIn}
                embedded
              />
            )}
          </motion.div>
        </Tabs.Content>
      </AnimatePresence>
    </Tabs.Root>
  );
}
