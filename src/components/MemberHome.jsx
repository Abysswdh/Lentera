import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import CampaignCard from "@/components/CampaignCard";
import CreateCampaignModal from "@/components/CreateCampaignModal";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/Motion";
import { formatRupiah } from "@/lib/format";

export default function MemberHome({ displayName, campaigns, activity }) {
  const totalDonated = (activity.pledges || []).reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const almostValidatedPetitions = campaigns
    .filter((item) => item.stage === "petisi")
    .sort((a, b) => {
      const ratioA = (a.signature_count || 0) / (a.signature_target || 1);
      const ratioB = (b.signature_count || 0) / (b.signature_target || 1);
      return ratioB - ratioA;
    })
    .slice(0, 3);

  const activeFunding = campaigns
    .filter((item) => item.stage === "urun_dana" || item.stage === "terdanai")
    .slice(0, 3);

  return (
    <div>
      {/* Calm Editorial Member Header */}
      <section className="bg-lentera-surface border-b border-neutral-200/80">
        <FadeIn immediate y={14} className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="bg-lentera-gradient mb-3 block h-0.5 w-10 rounded-full" />
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
                Halo, {displayName}
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                Temukan petisi yang hampir lolos validasi atau bantu danai
                proyek inovasi yang siap diwujudkan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CreateCampaignModal
                isLoggedIn
                trigger={
                  <span className="inline-flex items-center gap-1.5">
                    <Plus className="h-4 w-4" />
                    Mulai Petisi
                  </span>
                }
                triggerClassName="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-600"
              />
              <Link
                href="/petisi"
                className="rounded-lg border border-neutral-200 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-800 transition-colors hover:border-neutral-950"
              >
                Semua Petisi
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-4 border-t border-neutral-200/80 pt-6 sm:grid-cols-3">
            <Link
              href="/profil"
              className="group flex items-baseline gap-2.5"
            >
              <span className="font-display text-2xl font-extrabold text-neutral-950 group-hover:text-orange-600">
                {activity.createdCampaigns.length}
              </span>
              <span className="text-sm text-neutral-600">ide diajukan</span>
            </Link>
            <Link
              href="/profil"
              className="group flex items-baseline gap-2.5"
            >
              <span className="font-display text-2xl font-extrabold text-blue-600">
                {activity.signedCampaigns.length}
              </span>
              <span className="text-sm text-neutral-600">petisi didukung</span>
            </Link>
            <Link
              href="/profil"
              className="group flex items-baseline gap-2.5"
            >
              <span className="font-display text-2xl font-extrabold text-orange-600">
                {formatRupiah(totalDonated)}
              </span>
              <span className="text-sm text-neutral-600">dana disalurkan</span>
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* Almost Validated Petitions */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-neutral-950">
                Hampir Lolos Petisi
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                Satu tanda tangan Anda membantu inovasi ini membuka tahap urun
                dana.
              </p>
            </div>
            <Link
              href="/petisi"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Semua petisi
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerGrid className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {almostValidatedPetitions.map((campaign) => (
              <StaggerItem key={campaign.slug}>
                <CampaignCard campaign={campaign} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Active Crowdfunding */}
      <section className="border-t border-neutral-200/80 bg-[#FAF8F5] py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-neutral-950">
                Sedang Urun Dana
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                Proyek tervalidasi komunitas yang siap menerima dukungan dana.
              </p>
            </div>
            <Link
              href="/urun-dana"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:text-orange-700"
            >
              Semua urun dana
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerGrid className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeFunding.map((campaign) => (
              <StaggerItem key={campaign.slug}>
                <CampaignCard campaign={campaign} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
