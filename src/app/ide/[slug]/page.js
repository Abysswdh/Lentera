import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MapPin, User, Users, Flame } from "lucide-react";
import { getCampaignBySlug } from "@/lib/campaigns";
import {
  CATEGORY_META,
  STAGE_META,
  formatRupiah,
  getProgressPercent,
} from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function CampaignDetailPage({ params }) {
  const { slug } = await params;
  const { campaign } = await getCampaignBySlug(slug);

  if (!campaign) {
    notFound();
  }

  const stageMeta = STAGE_META[campaign.stage] || STAGE_META.petisi;
  const categoryMeta = CATEGORY_META[campaign.category] || CATEGORY_META.ekonomi;
  const isPetition = campaign.stage === "petisi";
  const signaturePercent = getProgressPercent(
    campaign.signature_count,
    campaign.signature_target
  );
  const fundingPercent = getProgressPercent(
    campaign.funding_raised,
    campaign.funding_target
  );
  const rewardTiers = Array.isArray(campaign.reward_tiers)
    ? campaign.reward_tiers
    : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        href="/jelajah"
        className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-orange-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Jelajah
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        {/* Main Content */}
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-3xl border border-neutral-100 bg-neutral-50">
            <img
              src={
                campaign.image_url ||
                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
              }
              alt={campaign.title}
              className="aspect-16/9 w-full object-cover"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${stageMeta.badgeClass}`}
            >
              {stageMeta.label}
            </span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${categoryMeta.chipClass}`}
            >
              {categoryMeta.label}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-neutral-950 sm:text-4xl">
            {campaign.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-neutral-500">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-orange-500" />
              {campaign.creator_name}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-orange-500" />
              {campaign.location}
            </span>
          </div>

          <p className="mt-6 rounded-2xl border border-orange-100 bg-orange-50/50 p-5 text-base font-medium leading-relaxed text-neutral-800">
            {campaign.summary}
          </p>

          <div className="mt-8 space-y-4 text-base leading-relaxed text-neutral-700">
            <h2 className="font-display text-xl font-bold text-neutral-950">
              Latar Belakang &amp; Solusi
            </h2>
            {String(campaign.story || "")
              .split("\n\n")
              .map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
          </div>
        </div>

        {/* Action Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-3xl border border-neutral-100 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Status Saat Ini
              </p>
              <p className="mt-1 text-sm text-neutral-600">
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
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-neutral-50">
                  <div
                    className="h-full rounded-full bg-blue-500"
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
                  Target {formatRupiah(campaign.funding_target)} •{" "}
                  {campaign.backer_count} pendukung
                </p>
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-neutral-50">
                  <div
                    className="h-full rounded-full bg-orange-500"
                    style={{ width: `${fundingPercent}%` }}
                  />
                </div>
              </div>

              <div className="mt-6">
                {isPetition ? (
                  <button
                    type="button"
                    className="w-full rounded-xl bg-blue-500 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-600"
                  >
                    Tanda Tangani Petisi
                  </button>
                ) : campaign.stage === "urun_dana" ? (
                  <button
                    type="button"
                    className="w-full rounded-xl bg-orange-500 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-orange-600"
                  >
                    Dukung Pendanaan
                  </button>
                ) : (
                  <div className="flex items-center justify-center gap-2 rounded-xl bg-green-50 px-5 py-3.5 text-sm font-bold text-green-700">
                    <CheckCircle2 className="h-4 w-4" />
                    Target Pendanaan Tercapai
                  </div>
                )}
              </div>
            </div>

            {rewardTiers.length > 0 && (
              <div className="rounded-3xl border border-neutral-100 bg-white p-6">
                <h3 className="font-display text-base font-bold text-neutral-950">
                  Paket Dukungan
                </h3>
                <div className="mt-4 space-y-3">
                  {rewardTiers.map((tier, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-neutral-100 bg-neutral-50/50 p-4"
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
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
