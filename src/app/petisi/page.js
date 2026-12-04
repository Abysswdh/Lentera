import { Plus } from "lucide-react";
import CatalogView from "@/components/CatalogView";
import CreateCampaignModal from "@/components/CreateCampaignModal";
import EditorialCtaBanner from "@/components/EditorialCtaBanner";
import { getCampaigns, getCurrentUser } from "@/lib/campaigns";

export const dynamic = "force-dynamic";

const SORT_OPTIONS = [
  { key: "dekat", label: "Hampir Tercapai" },
  { key: "populer", label: "Suara Terbanyak" },
  { key: "target_kecil", label: "Target Suara Terkecil" },
  { key: "terbaru", label: "Terbaru" },
];

export default async function PetisiPage({ searchParams }) {
  const resolved = await searchParams;
  const category = resolved?.category || "all";
  const q = resolved?.q || "";
  const sort = SORT_OPTIONS.some((s) => s.key === resolved?.sort)
    ? resolved.sort
    : "dekat";

  const [{ campaigns: allPetitions }, { user }] = await Promise.all([
    getCampaigns({ stage: "petisi" }),
    getCurrentUser(),
  ]);

  const byCompletion = [...allPetitions].sort((a, b) => {
    const ratioA = (a.signature_count || 0) / (a.signature_target || 1);
    const ratioB = (b.signature_count || 0) / (b.signature_target || 1);
    return ratioB - ratioA;
  });
  const spotlightCampaign = byCompletion[0] || null;
  const recommendedCampaigns = byCompletion.slice(1, 4);

  const createModalButton = (label, className) => (
    <CreateCampaignModal
      isLoggedIn={Boolean(user)}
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
      campaigns={allPetitions}
      spotlightCampaign={spotlightCampaign}
      recommendedCampaigns={recommendedCampaigns}
      activeCategory={category}
      activeQuery={q}
      sortOptions={SORT_OPTIONS}
      activeSort={sort}
      bottomCta={
        <EditorialCtaBanner
          imageUrl="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=80"
          imageAlt="Komunitas berkumpul dan berkolaborasi"
          title="Punya gagasan inovasi untuk masyarakat sekitarmu?"
          description="Ajukan petisi terlebih dahulu untuk menguji kebutuhan publik. Begitu kuota tanda tangan tercapai, proyek Anda otomatis terbuka untuk urun dana."
          action={createModalButton(
            "Ajukan Petisi Baru",
            "cursor-pointer rounded-lg bg-white px-5 py-3 text-sm font-bold text-neutral-950 transition-colors hover:bg-orange-50"
          )}
        />
      }
    />
  );
}
