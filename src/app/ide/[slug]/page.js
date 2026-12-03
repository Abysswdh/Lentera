import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, User } from "lucide-react";
import CampaignActions from "@/components/CampaignActions";
import CommentSection from "@/components/CommentSection";
import { FadeIn } from "@/components/Motion";
import {
  getCampaignBySlug,
  getCampaignComments,
  getCurrentUser,
  hasUserSignedCampaign,
} from "@/lib/campaigns";
import { CATEGORY_META, STAGE_META } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function CampaignDetailPage({ params }) {
  const { slug } = await params;
  const [{ campaign }, { user }] = await Promise.all([
    getCampaignBySlug(slug),
    getCurrentUser(),
  ]);

  if (!campaign) {
    notFound();
  }

  const [comments, hasSigned] = await Promise.all([
    getCampaignComments(campaign.id),
    user ? hasUserSignedCampaign(campaign.id, user.id) : Promise.resolve(false),
  ]);

  const stageMeta = STAGE_META[campaign.stage] || STAGE_META.petisi;
  const categoryMeta = CATEGORY_META[campaign.category] || CATEGORY_META.ekonomi;
  const isPetition = campaign.stage === "petisi";
  const backHref = isPetition ? "/petisi" : "/urun-dana";
  const backLabel = isPetition
    ? "Kembali ke Petisi"
    : "Kembali ke Urun Dana";

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-14">
      <Link
        href={backHref}
        className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 transition-colors hover:text-orange-600"
      >
        <ArrowLeft className="h-4 w-4" />
        {backLabel}
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        {/* Main Content */}
        <FadeIn immediate y={14} className="lg:col-span-8">
          <div className="overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-100">
            <img
              src={
                campaign.image_url ||
                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
              }
              alt={campaign.title}
              className="aspect-16/9 w-full object-cover"
            />
          </div>

          <p className="mt-6 text-xs font-semibold text-neutral-600">
            <span
              className={
                isPetition
                  ? "text-blue-700"
                  : campaign.stage === "terdanai"
                  ? "text-green-700"
                  : "text-orange-600"
              }
            >
              {stageMeta.label}
            </span>
            <span className="mx-2 text-neutral-300">&bull;</span>
            <span>{categoryMeta.label}</span>
          </p>

          <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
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

          <p className="mt-6 rounded-xl border border-orange-200/70 bg-orange-50/40 p-5 text-base font-medium leading-relaxed text-neutral-800">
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

          <CommentSection
            campaignId={campaign.id}
            slug={campaign.slug}
            comments={comments}
            isLoggedIn={Boolean(user)}
          />
        </FadeIn>

        {/* Action Sidebar */}
        <FadeIn immediate delay={0.1} y={14} className="lg:col-span-4">
          <CampaignActions
            campaign={campaign}
            isLoggedIn={Boolean(user)}
            initialSigned={hasSigned}
          />
        </FadeIn>
      </div>
    </div>
  );
}
