import Link from "next/link";
import { Search } from "lucide-react";
import CampaignCard from "@/components/CampaignCard";
import { getCampaigns } from "@/lib/campaigns";

export const dynamic = "force-dynamic";

const STAGE_FILTERS = [
  { key: "all", label: "Semua Tahap" },
  { key: "petisi", label: "Tahap Petisi" },
  { key: "urun_dana", label: "Urun Dana" },
  { key: "terdanai", label: "Terdanai" },
];

const CATEGORY_FILTERS = [
  { key: "all", label: "Semua Kategori" },
  { key: "iklim", label: "Iklim & Sumber Daya" },
  { key: "ekonomi", label: "Ekonomi Inklusif" },
  { key: "digital", label: "Digital Aman" },
];

function buildFilterHref({ stage, category, q }) {
  const params = new URLSearchParams();
  if (stage && stage !== "all") params.set("stage", stage);
  if (category && category !== "all") params.set("category", category);
  if (q) params.set("q", q);
  const qs = params.toString();
  return qs ? `/jelajah?${qs}` : "/jelajah";
}

export default async function JelajahPage({ searchParams }) {
  const resolvedParams = await searchParams;
  const stage = resolvedParams?.stage || "all";
  const category = resolvedParams?.category || "all";
  const q = resolvedParams?.q || "";

  const { campaigns } = await getCampaigns({ stage, category, query: q });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-neutral-950">
            Jelajah Inovasi
          </h1>
          <p className="mt-2 text-sm text-neutral-500 sm:text-base">
            Temukan petisi yang membutuhkan validasi suara atau proyek siap
            didanai.
          </p>
        </div>

        <form action="/jelajah" method="GET" className="flex w-full gap-2 md:w-80">
          {stage !== "all" && <input type="hidden" name="stage" value={stage} />}
          {category !== "all" && (
            <input type="hidden" name="category" value={category} />
          )}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              name="q"
              defaultValue={q}
              placeholder="Cari judul atau lokasi..."
              className="w-full rounded-xl border border-neutral-200 bg-white py-2.5 pl-9 pr-3 text-sm text-neutral-950 outline-none focus:border-orange-500"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
          >
            Cari
          </button>
        </form>
      </div>

      {/* Stage & Category Filters */}
      <div className="mt-8 flex flex-col gap-3 border-b border-neutral-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {STAGE_FILTERS.map((item) => {
            const active = stage === item.key;
            return (
              <Link
                key={item.key}
                href={buildFilterHref({ stage: item.key, category, q })}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-orange-500 text-white"
                    : "bg-neutral-50 text-neutral-700 hover:bg-orange-50 hover:text-orange-600"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORY_FILTERS.map((item) => {
            const active = category === item.key;
            return (
              <Link
                key={item.key}
                href={buildFilterHref({ stage, category: item.key, q })}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-neutral-950 text-white"
                    : "border border-neutral-100 bg-white text-neutral-600 hover:border-neutral-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {campaigns.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-neutral-100 bg-neutral-50/50 p-10 text-center">
          <p className="font-display text-lg font-bold text-neutral-950">
            Belum ada inovasi yang sesuai filter
          </p>
          <p className="mt-2 text-sm text-neutral-500">
            Coba ubah kata kunci pencarian atau reset filter tahap dan kategori.
          </p>
          <Link
            href="/jelajah"
            className="mt-5 inline-block rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
          >
            Tampilkan Semua
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.slug} campaign={campaign} />
          ))}
        </div>
      )}
    </div>
  );
}
