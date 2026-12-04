import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CatalogView from "@/components/CatalogView";
import EditorialCtaBanner from "@/components/EditorialCtaBanner";
import { getCampaigns } from "@/lib/campaigns";

export const dynamic = "force-dynamic";

const STATUS_TABS = [
  { key: "all", label: "Semua Status" },
  { key: "urun_dana", label: "Sedang Berjalan" },
  { key: "terdanai", label: "Terdanai" },
];

const SORT_OPTIONS = [
  { key: "dekat", label: "Hampir Tercapai" },
  { key: "dana", label: "Dana Terbanyak" },
  { key: "pendukung", label: "Pendukung Terbanyak" },
  { key: "terbaru", label: "Terbaru" },
];

export default async function UrunDanaPage({ searchParams }) {
  const resolved = await searchParams;
  const category = resolved?.category || "all";
  const q = resolved?.q || "";
  const status = resolved?.status || "all";
  const sort = SORT_OPTIONS.some((s) => s.key === resolved?.sort)
    ? resolved.sort
    : "dekat";

  const { campaigns: allCampaigns } = await getCampaigns({ stage: "all" });

  const allFundingProjects = allCampaigns.filter(
    (item) => item.stage === "urun_dana" || item.stage === "terdanai"
  );

  const activeProjects = allFundingProjects
    .filter((item) => item.stage === "urun_dana")
    .sort((a, b) => {
      const ratioA = Number(a.funding_raised || 0) / Number(a.funding_target || 1);
      const ratioB = Number(b.funding_raised || 0) / Number(b.funding_target || 1);
      return ratioB - ratioA;
    });
  const spotlightCampaign = activeProjects[0] || allFundingProjects[0] || null;
  const recommendedCampaigns = allFundingProjects
    .filter((item) => item.slug !== spotlightCampaign?.slug)
    .slice(0, 3);

  return (
    <CatalogView
      mode="urun_dana"
      campaigns={allFundingProjects}
      spotlightCampaign={spotlightCampaign}
      recommendedCampaigns={recommendedCampaigns}
      activeCategory={category}
      activeQuery={q}
      statusTabs={STATUS_TABS}
      activeStatus={status}
      sortOptions={SORT_OPTIONS}
      activeSort={sort}
      bottomCta={
        <EditorialCtaBanner
          imageUrl="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=1400&q=80"
          imageAlt="Tim komunitas berdiskusi mewujudkan proyek"
          title="Bantu petisi lain mencapai ambang suara agar bisa didanai"
          description="Setiap gagasan baru di Lentera dimulai dari tanda tangan warga. Satu suara Anda bisa membuka tahap penggalangan dana proyek berikutnya."
          action={
            <Link
              href="/petisi"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-neutral-950 transition-colors hover:bg-orange-50"
            >
              Lihat Petisi Aktif
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
      }
    />
  );
}
