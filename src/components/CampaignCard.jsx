import Link from "next/link";
import { MapPin, Users, Flame } from "lucide-react";
import {
  CATEGORY_META,
  STAGE_META,
  formatRupiah,
  getProgressPercent,
} from "@/lib/format";

export default function CampaignCard({ campaign }) {
  const stageMeta = STAGE_META[campaign.stage] || STAGE_META.petisi;
  const categoryMeta = CATEGORY_META[campaign.category] || CATEGORY_META.ekonomi;

  const isPetition = campaign.stage === "petisi";
  const percent = isPetition
    ? getProgressPercent(campaign.signature_count, campaign.signature_target)
    : getProgressPercent(campaign.funding_raised, campaign.funding_target);

  return (
    <Link
      href={`/ide/${campaign.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-orange-200 hover:shadow-md"
    >
      <div className="relative aspect-16/10 w-full overflow-hidden bg-neutral-50">
        <img
          src={
            campaign.image_url ||
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
          }
          alt={campaign.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-xs ${stageMeta.badgeClass}`}
        >
          {stageMeta.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span
            className={`rounded-full px-2.5 py-0.5 font-semibold ${categoryMeta.chipClass}`}
          >
            {categoryMeta.label}
          </span>
          <span className="inline-flex items-center gap-1 text-neutral-500">
            <MapPin className="h-3.5 w-3.5" />
            {campaign.location}
          </span>
        </div>

        <h3 className="mt-3 line-clamp-2 font-display text-lg font-bold leading-snug text-neutral-950 transition-colors group-hover:text-orange-600">
          {campaign.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-500">
          {campaign.summary}
        </p>

        <div className="mt-auto pt-5">
          <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-50">
            <div
              className={`h-full rounded-full transition-all duration-300 ${stageMeta.barClass}`}
              style={{ width: `${percent}%` }}
            />
          </div>

          {isPetition ? (
            <div className="mt-2.5 flex items-center justify-between text-xs font-semibold">
              <span className="inline-flex items-center gap-1 text-blue-700">
                <Users className="h-3.5 w-3.5" />
                {campaign.signature_count} / {campaign.signature_target} suara
              </span>
              <span className="text-neutral-500">{percent}% tervalidasi</span>
            </div>
          ) : (
            <div className="mt-2.5 flex items-center justify-between text-xs font-semibold">
              <span className="inline-flex items-center gap-1 text-orange-600">
                <Flame className="h-3.5 w-3.5" />
                {formatRupiah(campaign.funding_raised)}
              </span>
              <span className="text-neutral-500">
                {percent}% dari {formatRupiah(campaign.funding_target)}
              </span>
            </div>
          )}

          <p className="mt-2 text-xs text-neutral-500">
            Oleh{" "}
            <span className="font-medium text-neutral-800">
              {campaign.creator_name}
            </span>
          </p>
        </div>
      </div>
    </Link>
  );
}
