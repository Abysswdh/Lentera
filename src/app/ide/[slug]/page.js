import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import CampaignActions from "@/components/CampaignActions";
import CampaignCard from "@/components/CampaignCard";
import CampaignDetailTabs from "@/components/CampaignDetailTabs";
import CreatorAvatar from "@/components/CreatorAvatar";
import RewardTiersSection from "@/components/RewardTiersSection";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/Motion";
import { getCampaignDetails } from "@/lib/campaign-details";
import {
  getCampaignBySlug,
  getCampaignComments,
  getCampaignSupporters,
  getCreatorInfo,
  getCurrentUser,
  getRelatedCampaigns,
  hasUserSignedCampaign,
} from "@/lib/campaigns";
import { CATEGORY_META } from "@/lib/format";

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

  const [comments, hasSigned, supporters, creatorInfo, relatedCampaigns] =
    await Promise.all([
      getCampaignComments(campaign.id),
      user ? hasUserSignedCampaign(campaign.id, user.id) : Promise.resolve(false),
      getCampaignSupporters(campaign.id),
      getCreatorInfo(campaign.creator_id, campaign.creator_name),
      getRelatedCampaigns({
        slug: campaign.slug,
        stage: campaign.stage,
        limit: 3,
      }),
    ]);

  const details = getCampaignDetails(campaign, creatorInfo?.profile);
  const categoryMeta = CATEGORY_META[campaign.category] || CATEGORY_META.ekonomi;
  const isPetition = campaign.stage === "petisi";
  const backHref = isPetition ? "/petisi" : "/urun-dana";

  return (
    <div
      data-nav-section={backHref}
      className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-14"
    >
      {/* Top Campaign Header */}
      <FadeIn immediate y={12}>
        <p className="text-xs font-semibold text-neutral-600">
          {categoryMeta.label}
        </p>

        <h1 className="mt-2.5 max-w-4xl font-display text-3xl font-extrabold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
          {campaign.title}
        </h1>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-600 sm:text-lg">
          {campaign.summary}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-neutral-600">
          <CreatorAvatar
            name={campaign.creator_name}
            avatarUrl={
              creatorInfo?.profile?.avatar_url || campaign.profiles?.avatar_url
            }
            verified
            size="sm"
          />
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm">
            <MapPin className="h-4 w-4 text-orange-500" />
            {campaign.location}
          </span>
        </div>
      </FadeIn>

      {/* 12-Column Detail Body */}
      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        {/* Main Column */}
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

          {/* 3-Column Impact Highlights Strip */}
          {details.highlights.length > 0 && (
            <div className="mt-5 grid gap-4 rounded-xl border border-neutral-200/80 bg-neutral-50/40 p-5 sm:grid-cols-3">
              {details.highlights.map((item) => (
                <div key={item.label}>
                  <p className="font-display text-lg font-extrabold text-neutral-950 sm:text-xl">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-500">{item.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Radix Tabs: Cerita, Alokasi & Linimasa, FAQ, Kabar & Dukungan, Diskusi */}
          <CampaignDetailTabs
            campaign={campaign}
            details={details}
            creatorInfo={creatorInfo}
            supporters={supporters}
            comments={comments}
            isLoggedIn={Boolean(user)}
          />

          {/* Full Reward Tiers Grid */}
          <RewardTiersSection
            rewardTiers={campaign.reward_tiers}
            stage={campaign.stage}
            isLoggedIn={Boolean(user)}
            slug={campaign.slug}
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

      {/* Related Campaigns */}
      {relatedCampaigns.length > 0 && (
        <section className="mt-16 border-t border-neutral-100 pt-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-neutral-950">
                {isPetition ? "Petisi Lainnya" : "Urun Dana Lainnya"}
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                {isPetition
                  ? "Berikan suara Anda untuk inovasi lain yang menanti validasi komunitas."
                  : "Jelajahi proyek tervalidasi lain yang siap didukung bersama."}
              </p>
            </div>
            <Link
              href={backHref}
              className="text-sm font-semibold text-orange-600 hover:underline"
            >
              Lihat semua
            </Link>
          </div>

          <StaggerGrid className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCampaigns.map((item) => (
              <StaggerItem key={item.slug}>
                <CampaignCard campaign={item} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      )}
    </div>
  );
}
