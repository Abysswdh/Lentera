import { Plus } from "lucide-react";
import CatalogView from "@/components/CatalogView";
import CreateCampaignModal from "@/components/CreateCampaignModal";
import { getCampaigns, getCurrentUser } from "@/lib/campaigns";

export const dynamic = "force-dynamic";

export default async function PetisiPage({ searchParams }) {
  const resolved = await searchParams;
  const category = resolved?.category || "all";
  const q = resolved?.q || "";
  const ajukan = resolved?.ajukan === "1";

  const [{ campaigns }, { user }] = await Promise.all([
    getCampaigns({ stage: "petisi", category, query: q }),
    getCurrentUser(),
  ]);

  const sortedPetitions = [...campaigns].sort((a, b) => {
    const ratioA = (a.signature_count || 0) / (a.signature_target || 1);
    const ratioB = (b.signature_count || 0) / (b.signature_target || 1);
    return ratioB - ratioA;
  });

  return (
    <CatalogView
      basePath="/petisi"
      title="Petisi Inovasi"
      subtitle="Suarakan dukungan Anda untuk memvalidasi urgensi gagasan sebelum tahap urun dana dibuka."
      campaigns={sortedPetitions}
      activeCategory={category}
      activeQuery={q}
      actionSlot={
        <CreateCampaignModal
          isLoggedIn={Boolean(user)}
          defaultOpen={ajukan && Boolean(user)}
          trigger={
            <span className="inline-flex items-center gap-1.5">
              <Plus className="h-4 w-4" />
              Mulai Petisi
            </span>
          }
          triggerClassName="rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-600"
        />
      }
    />
  );
}
