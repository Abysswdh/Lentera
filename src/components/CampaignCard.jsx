import Link from "next/link";
import { MapPin } from "lucide-react";
import CreatorAvatar from "@/components/CreatorAvatar";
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
      className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200/80 bg-white transition-colors duration-200 hover:border-neutral-400"
    >
      <div className="aspect-16/10 w-full overflow-hidden bg-neutral-100">
        <img
          src={
            campaign.image_url ||
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
          }
          alt={campaign.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Kickstarter-style Progress Hairline right under image */}
      <div className="h-1 w-full bg-neutral-100">
        <div
          className={`h-full transition-all duration-300 ${stageMeta.barClass}`}
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
          <span className="font-semibold text-neutral-700">
            {categoryMeta.label}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {campaign.location}
          </span>
        </div>

        <h3 className="mt-2.5 line-clamp-2 font-display text-lg font-bold leading-snug text-neutral-950 transition-colors group-hover:text-orange-600">
          {campaign.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600">
          {campaign.summary}
        </p>

        <div className="mt-auto border-t border-neutral-100 pt-4">
          {isPetition ? (
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-blue-700">
                {campaign.signature_count} / {campaign.signature_target} suara
              </span>
              <span className="text-neutral-500">
                {Math.max(0, (campaign.signature_target || 0) - (campaign.signature_count || 0)) === 0
                  ? "Siap Urun Dana"
                  : `Sisa ${Math.max(0, (campaign.signature_target || 0) - (campaign.signature_count || 0))} suara`}
              </span>
            </div>
          ) : (
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-orange-600">
                {formatRupiah(campaign.funding_raised)}
              </span>
              <span className="text-neutral-500">
                {percent}% &bull; {campaign.backer_count || 0} pendukung
              </span>
            </div>
          )}

          <div className="mt-2.5">
            <CreatorAvatar
              name={campaign.creator_name}
              avatarUrl={campaign.profiles?.avatar_url}
              size="xs"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
