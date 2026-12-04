import JelajahHub from "@/components/JelajahHub";
import { getCampaignDetails } from "@/lib/campaign-details";
import { getCampaigns, getCurrentUser } from "@/lib/campaigns";

export const dynamic = "force-dynamic";

function cleanEmDash(text) {
  return String(text || "").replace(/\s*—\s*/g, ", ");
}

export default async function JelajahPage() {
  const [{ user, profile }, { campaigns }] = await Promise.all([
    getCurrentUser(),
    getCampaigns(),
  ]);

  const displayName = user
    ? profile?.full_name ||
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email?.split("@")[0] ||
      "Kontributor"
    : "";

  const newsItems = campaigns
    .map((campaign) => {
      const details = getCampaignDetails(campaign);
      const latest = details?.updates?.[0];
      if (!latest) return null;
      return {
        slug: campaign.slug,
        campaignTitle: campaign.title,
        location: campaign.location,
        stage: campaign.stage,
        image_url: campaign.image_url,
        date: latest.date,
        title: cleanEmDash(latest.title),
        body: cleanEmDash(latest.body),
      };
    })
    .filter(Boolean)
    .slice(0, 4);

  return (
    <JelajahHub
      campaigns={campaigns}
      newsItems={newsItems}
      isLoggedIn={Boolean(user)}
      displayName={displayName}
    />
  );
}
