import { redirect } from "next/navigation";
import CampaignStudio from "@/components/CampaignStudio";
import { getCurrentUser } from "@/lib/campaigns";

export const dynamic = "force-dynamic";

export default async function BuatPage() {
  const { user, profile } = await getCurrentUser();

  if (!user) {
    redirect("/masuk?next=/buat");
  }

  const displayName =
    profile?.full_name ||
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email?.split("@")[0] ||
    "Inovator Lentera";

  return (
    <CampaignStudio
      creatorName={displayName}
      creatorAvatar={profile?.avatar_url || user.user_metadata?.avatar_url || null}
    />
  );
}
