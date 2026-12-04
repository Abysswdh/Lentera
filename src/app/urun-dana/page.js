import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import CatalogView from "@/components/CatalogView";
import { getCampaigns } from "@/lib/campaigns";
import { formatRupiah } from "@/lib/format";

export const dynamic = "force-dynamic";

const STATUS_TABS = [
  { key: "all", label: "Semua" },
  { key: "urun_dana", label: "Sedang Berjalan" },
  { key: "terdanai", label: "Terdanai" },
];

const SORT_OPTIONS = [
  { key: "dekat", label: "Hampir Tercapai" },
  { key: "dana", label: "Dana Terbanyak" },
  { key: "terbaru", label: "Terbaru" },
];

function sortFundingCampaigns(items, sortKey) {
  const list = [...items];
  if (sortKey === "dana") {
    return list.sort(
      (a, b) => Number(b.funding_raised || 0) - Number(a.funding_raised || 0)
    );
  }
  if (sortKey === "terbaru") {
    return list.sort(
      (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)
    );
  }
  return list.sort((a, b) => {
    const ratioA = Number(a.funding_raised || 0) / Number(a.funding_target || 1);
    const ratioB = Number(b.funding_raised || 0) / Number(b.funding_target || 1);
    return ratioB - ratioA;
  });
}

export default async function UrunDanaPage({ searchParams }) {
  const resolved = await searchParams;
  const category = resolved?.category || "all";
  const q = resolved?.q || "";
  const status = resolved?.status || "all";
  const sort = SORT_OPTIONS.some((s) => s.key === resolved?.sort)
    ? resolved.sort
    : "dekat";

  const stageQuery =
    status === "urun_dana" || status === "terdanai" ? status : "all";

  const [{ campaigns }, { campaigns: allCampaigns }] = await Promise.all([
    getCampaigns({ stage: stageQuery, category, query: q }),
    getCampaigns({ stage: "all" }),
  ]);

  const filtered = campaigns.filter(
    (item) => item.stage === "urun_dana" || item.stage === "terdanai"
  );
  const allFundingProjects = allCampaigns.filter(
    (item) => item.stage === "urun_dana" || item.stage === "terdanai"
  );

  const activeProjects = sortFundingCampaigns(
    allFundingProjects.filter((item) => item.stage === "urun_dana"),
    "dekat"
  );
  const spotlightCampaign = activeProjects[0] || allFundingProjects[0] || null;
  const recommendedCampaigns = allFundingProjects
    .filter((item) => item.slug !== spotlightCampaign?.slug)
    .slice(0, 3);

  const totalRaised = allFundingProjects.reduce(
    (sum, item) => sum + Number(item.funding_raised || 0),
    0
  );
  const totalBackers = allFundingProjects.reduce(
    (sum, item) => sum + (item.backer_count || 0),
    0
  );
  const fundedCount = allFundingProjects.filter(
    (item) => item.stage === "terdanai"
  ).length;

  const sortedFiltered = sortFundingCampaigns(filtered, sort);

  return (
    <CatalogView
      mode="urun_dana"
      basePath="/urun-dana"
      title="Urun Dana Inovasi"
      subtitle="Dukung pendanaan proyek-proyek tervalidasi petisi yang siap diwujudkan bersama komunitas."
      campaigns={sortedFiltered}
      summaryStats={[
        { value: formatRupiah(totalRaised), label: "Total dana tersalurkan bersama" },
        {
          value: `${totalBackers.toLocaleString("id-ID")} Orang`,
          label: "Kontributor proyek tervalidasi",
        },
        {
          value: `${fundedCount} Proyek`,
          label: "Sudah mencapai 100% target dana",
        },
      ]}
      spotlightCampaign={spotlightCampaign}
      recommendedCampaigns={recommendedCampaigns}
      activeCategory={category}
      activeQuery={q}
      statusTabs={STATUS_TABS}
      activeStatus={status}
      sortOptions={SORT_OPTIONS}
      activeSort={sort}
      bottomCta={
        <div className="relative overflow-hidden rounded-xl bg-neutral-950 p-8 text-white sm:p-10">
          <img
            src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=1400&q=80"
            alt="Tim komunitas berdiskusi mewujudkan proyek"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/90 via-neutral-950/75 to-neutral-950/45" />
          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-500">
                <Sparkles className="h-4 w-4" />
                Semua Proyek Lewat Validasi Publik
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight text-white">
                Bantu petisi lain mencapai ambang suara agar bisa didanai
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Setiap gagasan baru di Lentera dimulai dari tanda tangan warga. Satu suara
                Anda bisa membuka tahap penggalangan dana proyek berikutnya.
              </p>
            </div>
            <Link
              href="/petisi"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-neutral-950 transition-colors hover:bg-orange-50"
            >
              Lihat Petisi Aktif
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      }
    />
  );
}
