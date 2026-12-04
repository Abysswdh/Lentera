import MemberHome from "@/components/MemberHome";
import {
  getCampaigns,
  getCurrentUser,
  getPlatformStats,
  getUserActivity,
} from "@/lib/campaigns";

export const dynamic = "force-dynamic";

export default async function JelajahPage() {
  const [{ user, profile }, { campaigns }, stats] = await Promise.all([
    getCurrentUser(),
    getCampaigns(),
    getPlatformStats(),
  ]);

  if (user) {
    const activity = await getUserActivity(user.id);
    const displayName =
      profile?.full_name ||
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email?.split("@")[0] ||
      "Kontributor";

    return (
      <MemberHome
        isLoggedIn
        displayName={displayName}
        campaigns={campaigns}
        activity={activity}
        stats={stats}
      />
    );
  }

  return <MemberHome campaigns={campaigns} stats={stats} />;
}
