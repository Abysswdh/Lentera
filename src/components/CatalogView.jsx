import Link from "next/link";
import { ArrowRight, BadgeCheck, CheckCircle2, Flame, MapPin, Users } from "lucide-react";
import CatalogExplorer from "@/components/CatalogExplorer";
import CreatorAvatar from "@/components/CreatorAvatar";
import { FadeIn } from "@/components/Motion";
import {
  CATEGORY_META,
  STAGE_META,
  formatRupiah,
  getProgressPercent,
} from "@/lib/format";

const DEFAULT_IMG =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80";

function SpotlightSection({ mode, spotlightCampaign, recommendedCampaigns }) {
  const isPetitionMode = mode === "petisi";
  const spotMeta = STAGE_META[spotlightCampaign.stage] || STAGE_META.petisi;
  const spotCat = CATEGORY_META[spotlightCampaign.category] || CATEGORY_META.ekonomi;
  const spotPercent = isPetitionMode
    ? getProgressPercent(
        spotlightCampaign.signature_count,
        spotlightCampaign.signature_target
      )
    : getProgressPercent(
        spotlightCampaign.funding_raised,
        spotlightCampaign.funding_target
      );
  const remainingVotes = Math.max(
    0,
    (spotlightCampaign.signature_target || 0) - (spotlightCampaign.signature_count || 0)
  );

  return (
    <section className="mx-auto max-w-7xl px-6 pt-8 sm:px-10 lg:px-14">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Main Borderless Spotlight (7 cols) */}
        <FadeIn immediate y={14} className="lg:col-span-7">
          <div className="mb-3.5 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-neutral-950">
              {isPetitionMode ? "Petisi Unggulan" : "Urun Dana Pilihan"}
            </h2>
            <span className="text-xs font-semibold text-orange-600">
              {isPetitionMode ? "Prioritas validasi" : "Siap didanai"}
            </span>
          </div>

          <Link href={`/ide/${spotlightCampaign.slug}`} className="group block">
            {/* Photo with single flush Lentera progress bar */}
            <div className="relative aspect-16/9 w-full overflow-hidden rounded-2xl bg-neutral-100">
              <img
                src={spotlightCampaign.image_url || DEFAULT_IMG}
                alt={spotlightCampaign.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1.5 bg-black/20">
                <div
                  className={`h-full transition-all duration-300 ${
                    isPetitionMode ? spotMeta.barClass : "bg-lentera-gradient"
                  }`}
                  style={{ width: `${spotPercent}%` }}
                />
              </div>
            </div>

            {/* Clean borderless editorial metadata */}
            <div className="mt-4 flex items-start gap-3.5">
              <CreatorAvatar
                name={spotlightCampaign.creator_name}
                avatarUrl={spotlightCampaign.profiles?.avatar_url}
                size="lg"
                showName={false}
                className="mt-0.5"
              />

              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl font-extrabold leading-snug tracking-tight text-neutral-950 transition-colors group-hover:text-orange-600 sm:text-2xl">
                  {spotlightCampaign.title}
                </h3>

                <div className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500">
                  <span className="font-medium text-neutral-700">
                    {spotlightCampaign.creator_name}
                  </span>
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-green-600" />
                </div>

                {/* Single clean Lentera metric line (no boxed stats) */}
                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500 sm:text-sm">
                  {isPetitionMode ? (
                    <>
                      <span className="inline-flex items-center gap-1.5 font-bold text-blue-700">
                        <Users className="h-4 w-4" />
                        {spotlightCampaign.signature_count}/{spotlightCampaign.signature_target} suara
                      </span>
                      <span>&bull;</span>
                      <span className="font-semibold text-neutral-800">
                        {spotPercent}% tervalidasi
                      </span>
                      <span>&bull;</span>
                      <span>
                        {remainingVotes === 0
                          ? "Target terpenuhi"
                          : `Sisa ${remainingVotes} suara lagi`}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="inline-flex items-center gap-1.5 font-bold text-orange-600">
                        <Flame className="h-4 w-4" />
                        {formatRupiah(spotlightCampaign.funding_raised)}
                      </span>
                      <span>&bull;</span>
                      <span className="font-semibold text-neutral-800">
                        {spotPercent}% terdanai
                      </span>
                      <span>&bull;</span>
                      <span>{spotlightCampaign.backer_count || 0} pendukung</span>
                    </>
                  )}
                </div>

                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-600">
                  {spotlightCampaign.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-700">
                      {spotCat.label}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-700">
                      <MapPin className="h-3 w-3 text-orange-500" />
                      {spotlightCampaign.location}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 transition-transform group-hover:translate-x-0.5 sm:text-sm">
                    {isPetitionMode ? "Tandatangani" : "Dukung Proyek"}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </FadeIn>

        {/* Borderless Editorial Side Rail (5 cols) */}
        <FadeIn immediate delay={0.08} y={14} className="lg:col-span-5">
          <div className="mb-3.5 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-neutral-950">
              {isPetitionMode ? "Petisi Sedang Naik" : "Rekomendasi untuk Anda"}
            </h2>
            <span className="text-xs text-neutral-500">
              {recommendedCampaigns.length} pilihan
            </span>
          </div>

          <div className="divide-y divide-neutral-200/70">
            {recommendedCampaigns.map((item) => {
              const pct = isPetitionMode
                ? getProgressPercent(item.signature_count, item.signature_target)
                : getProgressPercent(item.funding_raised, item.funding_target);
              const meta = STAGE_META[item.stage] || STAGE_META.petisi;
              const isFunded = item.stage === "terdanai";

              return (
                <Link
                  key={item.slug}
                  href={`/ide/${item.slug}`}
                  className="group flex gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                    <img
                      src={item.image_url || DEFAULT_IMG}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-black/20">
                      <div
                        className={`h-full ${meta.barClass}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <h3 className="line-clamp-2 font-display text-sm font-bold leading-snug text-neutral-950 transition-colors group-hover:text-orange-600 sm:text-[15px]">
                      {item.title}
                    </h3>

                    <p className="mt-1 truncate text-xs text-neutral-500">
                      {item.creator_name} &bull; {item.location}
                    </p>

                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-neutral-500">
                      {item.stage === "petisi" ? (
                        <>
                          <Users className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                          <span className="font-semibold text-neutral-800">
                            {item.signature_count}/{item.signature_target} suara
                          </span>
                          <span>&bull;</span>
                          <span>{pct}%</span>
                        </>
                      ) : isFunded ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-600" />
                          <span className="font-semibold text-neutral-800">
                            {formatRupiah(item.funding_raised)}
                          </span>
                          <span>&bull;</span>
                          <span className="font-medium text-green-700">Terdanai</span>
                        </>
                      ) : (
                        <>
                          <Flame className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                          <span className="font-semibold text-neutral-800">
                            {formatRupiah(item.funding_raised)}
                          </span>
                          <span>&bull;</span>
                          <span>{pct}% terdanai</span>
                        </>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default function CatalogView({
  mode = "petisi",
  campaigns,
  spotlightCampaign = null,
  recommendedCampaigns = [],
  activeCategory = "all",
  activeQuery = "",
  statusTabs = null,
  activeStatus = "all",
  sortOptions = [],
  activeSort = "",
  bottomCta = null,
}) {
  const showSpotlight = Boolean(spotlightCampaign);

  return (
    <div>
      {/* Curated Spotlight & Recommendations */}
      {showSpotlight && (
        <SpotlightSection
          mode={mode}
          spotlightCampaign={spotlightCampaign}
          recommendedCampaigns={recommendedCampaigns}
        />
      )}

      {/* Full Interactive Filterable Catalog */}
      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-14">
        <CatalogExplorer
          mode={mode}
          campaigns={campaigns}
          initialCategory={activeCategory}
          initialStatus={activeStatus}
          initialQuery={activeQuery}
          initialSort={activeSort}
          sortOptions={sortOptions}
          statusTabs={statusTabs}
        />

        {bottomCta && <div className="mt-14">{bottomCta}</div>}
      </section>
    </div>
  );
}
