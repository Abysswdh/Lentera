import JelajahDiscover from "@/components/JelajahDiscover";
import { getCampaigns, getCurrentUser } from "@/lib/campaigns";

export const dynamic = "force-dynamic";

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

  return (
    <JelajahDiscover
      campaigns={campaigns}
      isLoggedIn={Boolean(user)}
      displayName={displayName}
    />
  );
}
