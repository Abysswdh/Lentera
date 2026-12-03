import Link from "next/link";
import { Plus } from "lucide-react";
import CreateCampaignModal from "@/components/CreateCampaignModal";
import { FadeIn } from "@/components/Motion";
import ProfileTabs from "@/components/ProfileTabs";
import { getCurrentUser, getUserActivity } from "@/lib/campaigns";
import { formatRupiah } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function ProfilPage({ searchParams }) {
  const resolved = await searchParams;
  const initialTab = resolved?.tab || "ide";

  const { user, profile } = await getCurrentUser();

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16">
        <div className="rounded-xl border border-neutral-200/80 bg-white p-8 text-center">
          <h1 className="font-display text-2xl font-extrabold text-neutral-950">
            Profil Kontributor
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Masuk terlebih dahulu untuk melihat ide yang Anda ajukan, petisi yang
            didukung, riwayat urun dana, dan pengaturan akun.
          </p>
          <Link
            href="/masuk?next=/profil"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-neutral-950 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-500"
          >
            Masuk Akun
          </Link>
        </div>
      </div>
    );
  }

  const { createdCampaigns, signedCampaigns, pledges } = await getUserActivity(
    user.id
  );
  const displayName =
    profile?.full_name ||
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email?.split("@")[0] ||
    "Kontributor";
  const avatarUrl =
    profile?.avatar_url || user.user_metadata?.avatar_url || null;
  const totalDonated = pledges.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );
  const initialLetter = displayName.charAt(0).toUpperCase();

  return (
    <div className="mx-auto max-w-5xl px-6 py-10 sm:px-10">
      {/* Header Card */}
      <FadeIn immediate y={14} className="bg-lentera-surface rounded-xl border border-neutral-200/80 p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={displayName}
                referrerPolicy="no-referrer"
                className="h-16 w-16 shrink-0 rounded-full border border-neutral-200 object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-neutral-950 font-display text-2xl font-extrabold text-white">
                {initialLetter}
              </div>
            )}

            <div>
              <h1 className="font-display text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                {displayName}
              </h1>
              <p className="text-sm text-neutral-500">{user.email}</p>
              {profile?.bio && (
                <p className="mt-2 max-w-xl text-sm text-neutral-700">
                  {profile.bio}
                </p>
              )}
            </div>
          </div>

          <CreateCampaignModal
            isLoggedIn
            trigger={
              <span className="inline-flex items-center gap-1.5">
                <Plus className="h-4 w-4" />
                Mulai Petisi
              </span>
            }
            triggerClassName="inline-flex shrink-0 items-center justify-center rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-600"
          />
        </div>

        {/* Hairline Impact Summary */}
        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-neutral-200/80 pt-6">
          <div>
            <p className="text-xs font-medium text-neutral-500">Ide Diajukan</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950">
              {createdCampaigns.length}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-neutral-500">
              Petisi Didukung
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold text-blue-600">
              {signedCampaigns.length}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-neutral-500">
              Dana Disalurkan
            </p>
            <p className="mt-1 font-display text-lg font-extrabold text-orange-600 sm:text-2xl">
              {formatRupiah(totalDonated)}
            </p>
          </div>
        </div>
      </FadeIn>

      <ProfileTabs
        initialTab={initialTab}
        userEmail={user.email}
        initialFullName={displayName}
        initialBio={profile?.bio || ""}
        createdCampaigns={createdCampaigns}
        signedCampaigns={signedCampaigns}
        pledges={pledges}
      />
    </div>
  );
}
