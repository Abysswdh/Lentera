import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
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
    <section className="mx-auto max-w-7xl px-6 pt-10 sm:px-10 lg:px-14">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Main Spotlight Card (7 cols) */}
        <FadeIn immediate y={14} className="lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-neutral-950">
              {isPetitionMode ? "Petisi Unggulan" : "Urun Dana Pilihan"}
            </h2>
            <span className="text-xs font-semibold text-orange-600">
              {isPetitionMode ? "Prioritas validasi" : "Siap didanai"}
            </span>
          </div>

          <div className="overflow-hidden rounded-xl border border-neutral-200/80 bg-white">
            <Link
              href={`/ide/${spotlightCampaign.slug}`}
              className="group block aspect-16/9 w-full overflow-hidden bg-neutral-100"
            >
              <img
                src={spotlightCampaign.image_url || DEFAULT_IMG}
                alt={spotlightCampaign.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>

            <div className="h-1.5 w-full bg-neutral-100">
              <div
                className={`h-full ${spotMeta.barClass}`}
                style={{ width: `${spotPercent}%` }}
              />
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
                <span className="font-semibold text-neutral-800">{spotCat.label}</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-orange-500" />
                  {spotlightCampaign.location}
                </span>
              </div>

              <Link href={`/ide/${spotlightCampaign.slug}`} className="group block">
                <h3 className="mt-2.5 font-display text-2xl font-extrabold leading-snug tracking-tight text-neutral-950 transition-colors group-hover:text-orange-600">
                  {spotlightCampaign.title}
                </h3>
              </Link>

              <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-neutral-600">
                {spotlightCampaign.summary}
              </p>

              <div className="mt-4">
                <CreatorAvatar
                  name={spotlightCampaign.creator_name}
                  avatarUrl={spotlightCampaign.profiles?.avatar_url}
                  verified
                  size="sm"
                />
              </div>

              {isPetitionMode ? (
                <div className="mt-5 rounded-xl border border-neutral-200/80 bg-neutral-50/50 p-4">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-2xl font-extrabold text-blue-700">
                        {spotlightCampaign.signature_count}
                        <span className="text-sm font-semibold text-neutral-500">
                          {" "}
                          / {spotlightCampaign.signature_target} suara
                        </span>
                      </p>
                      <p className="mt-0.5 text-xs text-neutral-600">
                        {remainingVotes === 0
                          ? "Target suara terpenuhi"
                          : `Butuh ${remainingVotes} suara lagi untuk membuka Urun Dana`}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-neutral-950">
                      {spotPercent}%
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                    <div
                      className="h-full rounded-full bg-blue-500"
                      style={{ width: `${spotPercent}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-neutral-200/80 bg-neutral-50/50 p-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-neutral-500">Dana Terkumpul</p>
                      <p className="mt-0.5 font-display text-base font-extrabold text-orange-600 sm:text-lg">
                        {formatRupiah(spotlightCampaign.funding_raised)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500">Pendukung</p>
                      <p className="mt-0.5 font-display text-base font-extrabold text-neutral-950 sm:text-lg">
                        {spotlightCampaign.backer_count || 0} orang
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500">Validasi Petisi</p>
                      <p className="mt-0.5 font-display text-base font-extrabold text-green-700 sm:text-lg">
                        {spotlightCampaign.signature_count} suara
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                    <div
                      className="h-full rounded-full bg-orange-500"
                      style={{ width: `${spotPercent}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-neutral-500">
                  Target dana {formatRupiah(spotlightCampaign.funding_target)}
                </span>
                <Link
                  href={`/ide/${spotlightCampaign.slug}`}
                  className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold text-white transition-colors ${
                    isPetitionMode
                      ? "bg-blue-500 hover:bg-blue-600"
                      : "bg-orange-500 hover:bg-orange-600"
                  }`}
                >
                  {isPetitionMode ? "Lihat & Tandatangani" : "Lihat Proyek & Danai"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Side Rail (5 cols) */}
        <FadeIn immediate delay={0.08} y={14} className="lg:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-neutral-950">
              {isPetitionMode ? "Petisi Sedang Naik" : "Rekomendasi untuk Anda"}
            </h2>
            <span className="text-xs text-neutral-500">
              {recommendedCampaigns.length} pilihan
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {recommendedCampaigns.map((item) => {
              const pct = isPetitionMode
                ? getProgressPercent(item.signature_count, item.signature_target)
                : getProgressPercent(item.funding_raised, item.funding_target);
              const meta = STAGE_META[item.stage] || STAGE_META.petisi;
              const cat = CATEGORY_META[item.category] || CATEGORY_META.ekonomi;

              return (
                <Link
                  key={item.slug}
                  href={`/ide/${item.slug}`}
                  className="group flex gap-4 overflow-hidden rounded-xl border border-neutral-200/80 bg-white p-3.5 transition-colors hover:border-neutral-400"
                >
                  <div className="h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-neutral-100 sm:h-32 sm:w-32">
                    <img
                      src={item.image_url || DEFAULT_IMG}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-neutral-500">
                        {cat.label} &bull; {item.location}
                      </p>
                      <h3 className="mt-1 line-clamp-2 font-display text-sm font-bold leading-snug text-neutral-950 transition-colors group-hover:text-orange-600 sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-600">
                        {item.summary}
                      </p>
                      <div className="mt-2">
                        <CreatorAvatar
                          name={item.creator_name}
                          avatarUrl={item.profiles?.avatar_url}
                          size="xs"
                        />
                      </div>
                    </div>

                    <div className="mt-2.5">
                      <div className="flex items-center justify-between text-xs font-bold">
                        {item.stage === "petisi" ? (
                          <span className="text-blue-700">
                            {item.signature_count} / {item.signature_target} suara
                          </span>
                        ) : (
                          <span className="text-orange-600">
                            {formatRupiah(item.funding_raised)}
                          </span>
                        )}
                        <span className="text-neutral-500">{pct}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                        <div
                          className={`h-full rounded-full ${meta.barClass}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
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
  title,
  subtitle,
  campaigns,
  spotlightCampaign = null,
  recommendedCampaigns = [],
  activeCategory = "all",
  activeQuery = "",
  statusTabs = null,
  activeStatus = "all",
  sortOptions = [],
  activeSort = "",
  actionSlot = null,
  bottomCta = null,
}) {
  const showSpotlight = Boolean(spotlightCampaign);

  return (
    <div>
      {/* Compact Purposeful Page Header (no vanity metrics) */}
      <section className="border-b border-neutral-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-7 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
                {title}
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-neutral-600">
                {subtitle}
              </p>
            </div>

            {actionSlot && (
              <div className="flex shrink-0 items-center">{actionSlot}</div>
            )}
          </div>
        </div>
      </section>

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
