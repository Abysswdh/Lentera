import CatalogView from "@/components/CatalogView";
import { getCampaigns } from "@/lib/campaigns";

export const dynamic = "force-dynamic";

const STATUS_TABS = [
  { key: "all", label: "Semua" },
  { key: "urun_dana", label: "Sedang Berjalan" },
  { key: "terdanai", label: "Terdanai" },
];

export default async function UrunDanaPage({ searchParams }) {
  const resolved = await searchParams;
  const category = resolved?.category || "all";
  const q = resolved?.q || "";
  const status = resolved?.status || "all";

  const stageQuery =
    status === "urun_dana" || status === "terdanai" ? status : "all";
  const { campaigns } = await getCampaigns({
    stage: stageQuery,
    category,
    query: q,
  });

  const filtered = campaigns.filter(
    (item) => item.stage === "urun_dana" || item.stage === "terdanai"
  );

  return (
    <CatalogView
      basePath="/urun-dana"
      title="Urun Dana Inovasi"
      subtitle="Dukung pendanaan proyek-proyek tervalidasi yang siap diwujudkan bersama komunitas."
      campaigns={filtered}
      activeCategory={category}
      activeQuery={q}
      statusTabs={STATUS_TABS}
      activeStatus={status}
    />
  );
}
