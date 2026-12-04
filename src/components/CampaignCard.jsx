import Link from "next/link";
import { CheckCircle2, Flame, Users } from "lucide-react";
import CreatorAvatar from "@/components/CreatorAvatar";
import {
  STAGE_META,
  formatRupiah,
  getProgressPercent,
} from "@/lib/format";

export default function CampaignCard({ campaign }) {
  const stageMeta = STAGE_META[campaign.stage] || STAGE_META.petisi;

  const isPetition = campaign.stage === "petisi";
  const isFunded = campaign.stage === "terdanai";
  const percent = isPetition
    ? getProgressPercent(campaign.signature_count, campaign.signature_target)
    : getProgressPercent(campaign.funding_raised, campaign.funding_target);

  return (
    <Link href={`/ide/${campaign.slug}`} className="group flex flex-col">
      <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl bg-neutral-100">
        <img
          src={
            campaign.image_url ||
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
          }
          alt={campaign.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-1 bg-black/20">
          <div
            className={`h-full transition-all duration-300 ${stageMeta.barClass}`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <div className="mt-3 flex items-start gap-3">
        <CreatorAvatar
          name={campaign.creator_name}
          avatarUrl={campaign.profiles?.avatar_url}
          size="lg"
          showName={false}
          className="mt-0.5"
        />

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 font-display text-[15px] font-bold leading-snug text-neutral-950 transition-colors group-hover:text-orange-600">
            {campaign.title}
          </h3>

          <p className="mt-1 truncate text-xs text-neutral-500">
            {campaign.creator_name} &bull; {campaign.location}
          </p>

          <div className="mt-1.5 flex items-center gap-1.5 text-xs text-neutral-500">
            {isPetition ? (
              <>
                <Users className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                <span className="font-semibold text-neutral-800">
                  {campaign.signature_count}/{campaign.signature_target} suara
                </span>
                <span>&bull;</span>
                <span>{percent}% tervalidasi</span>
              </>
            ) : isFunded ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-600" />
                <span className="font-semibold text-neutral-800">
                  {formatRupiah(campaign.funding_raised)}
                </span>
                <span>&bull;</span>
                <span className="font-medium text-green-700">
                  Terdanai {percent}%
                </span>
              </>
            ) : (
              <>
                <Flame className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                <span className="font-semibold text-neutral-800">
                  {formatRupiah(campaign.funding_raised)}
                </span>
                <span>&bull;</span>
                <span>{percent}% terdanai</span>
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
