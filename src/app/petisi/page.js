import { Flame, Plus } from "lucide-react";
import CatalogView from "@/components/CatalogView";
import CreateCampaignModal from "@/components/CreateCampaignModal";
import { getCampaigns, getCurrentUser } from "@/lib/campaigns";

export const dynamic = "force-dynamic";

const SORT_OPTIONS = [
  { key: "dekat", label: "Hampir Tercapai" },
  { key: "populer", label: "Suara Terbanyak" },
  { key: "terbaru", label: "Terbaru" },
];

function sortPetitions(items, sortKey) {
  const list = [...items];
  if (sortKey === "populer") {
    return list.sort((a, b) => (b.signature_count || 0) - (a.signature_count || 0));
  }
  if (sortKey === "terbaru") {
    return list.sort(
      (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)
    );
  }
  return list.sort((a, b) => {
    const ratioA = (a.signature_count || 0) / (a.signature_target || 1);
    const ratioB = (b.signature_count || 0) / (b.signature_target || 1);
    return ratioB - ratioA;
  });
}

export default async function PetisiPage({ searchParams }) {
  const resolved = await searchParams;
  const category = resolved?.category || "all";
  const q = resolved?.q || "";
  const sort = SORT_OPTIONS.some((s) => s.key === resolved?.sort)
    ? resolved.sort
    : "dekat";
  const ajukan = resolved?.ajukan === "1";

  const [{ campaigns: filtered }, { campaigns: allPetitions }, { user }] =
    await Promise.all([
      getCampaigns({ stage: "petisi", category, query: q }),
      getCampaigns({ stage: "petisi" }),
      getCurrentUser(),
    ]);

  const byCompletion = sortPetitions(allPetitions, "dekat");
  const spotlightCampaign = byCompletion[0] || null;
  const recommendedCampaigns = byCompletion.slice(1, 4);

  const totalVotes = allPetitions.reduce(
    (sum, item) => sum + (item.signature_count || 0),
    0
  );
  const nearTargetCount = allPetitions.filter(
    (item) => (item.signature_count || 0) / (item.signature_target || 1) >= 0.7
  ).length;

  const sortedFiltered = sortPetitions(filtered, sort);

  const createModalButton = (label, className) => (
    <CreateCampaignModal
      isLoggedIn={Boolean(user)}
      defaultOpen={ajukan && Boolean(user)}
      trigger={
        <span className="inline-flex items-center gap-1.5">
          <Plus className="h-4 w-4" />
          {label}
        </span>
      }
      triggerClassName={className}
    />
  );

  return (
    <CatalogView
      mode="petisi"
      basePath="/petisi"
      title="Petisi Inovasi"
      subtitle="Suarakan dukungan Anda untuk memvalidasi urgensi gagasan sebelum tahap urun dana dibuka."
      campaigns={sortedFiltered}
      summaryStats={[
        { value: `${allPetitions.length}`, label: "Petisi sedang berjalan" },
        {
          value: totalVotes.toLocaleString("id-ID"),
          label: "Total suara warga tercatat",
        },
        {
          value: `${nearTargetCount}`,
          label: "Petisi di atas 70% target validasi",
        },
      ]}
      spotlightCampaign={spotlightCampaign}
      recommendedCampaigns={recommendedCampaigns}
      activeCategory={category}
      activeQuery={q}
      sortOptions={SORT_OPTIONS}
      activeSort={sort}
      actionSlot={createModalButton(
        "Mulai Petisi",
        "rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-600"
      )}
      bottomCta={
        <div className="relative overflow-hidden rounded-xl bg-neutral-950 p-8 text-white sm:p-10">
          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=80"
            alt="Komunitas berkumpul dan berkolaborasi"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/90 via-neutral-950/75 to-neutral-950/45" />
          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-500">
                <Flame className="h-4 w-4" />
                Langkah Awal di Lentera
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight text-white">
                Punya solusi untuk ketahanan iklim, ekonomi, atau digital?
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Ajukan petisi terlebih dahulu untuk menguji kebutuhan publik. Begitu kuota
                tanda tangan tercapai, proyek Anda otomatis terbuka untuk urun dana.
              </p>
            </div>
            {createModalButton(
              "Ajukan Petisi Baru",
              "shrink-0 rounded-lg bg-white px-5 py-3 text-sm font-bold text-neutral-950 transition-colors hover:bg-orange-50"
            )}
          </div>
        </div>
      }
    />
  );
}
