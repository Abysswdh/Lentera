import Link from "next/link";
import { Search } from "lucide-react";
import CampaignCard from "@/components/CampaignCard";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/Motion";

const CATEGORY_TABS = [
  { key: "all", label: "Semua Kategori" },
  { key: "iklim", label: "Iklim & Sumber Daya" },
  { key: "ekonomi", label: "Ekonomi Inklusif" },
  { key: "digital", label: "Digital Aman" },
];

function buildHref(basePath, { category, status, q }) {
  const params = new URLSearchParams();
  if (category && category !== "all") params.set("category", category);
  if (status && status !== "all") params.set("status", status);
  if (q) params.set("q", q);
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export default function CatalogView({
  basePath,
  title,
  subtitle,
  campaigns,
  activeCategory = "all",
  activeQuery = "",
  statusTabs = null,
  activeStatus = "all",
  actionSlot = null,
}) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-14">
      {/* Header Row */}
      <FadeIn immediate y={12}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="bg-lentera-gradient mb-3 block h-0.5 w-10 rounded-full" />
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-neutral-600 sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <form action={basePath} method="GET" className="flex w-full gap-2 sm:w-auto">
            {activeCategory !== "all" && (
              <input type="hidden" name="category" value={activeCategory} />
            )}
            {statusTabs && activeStatus !== "all" && (
              <input type="hidden" name="status" value={activeStatus} />
            )}
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="search"
                name="q"
                defaultValue={activeQuery}
                placeholder="Cari judul atau lokasi..."
                className="w-full rounded-lg border border-neutral-200 bg-white py-2.5 pl-9 pr-3 text-sm text-neutral-950 outline-none focus:border-neutral-950"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
            >
              Cari
            </button>
          </form>

          {actionSlot}
        </div>
      </div>
      </FadeIn>

      {/* Kickstarter-Style Horizontal Underline Category Bar */}
      <div className="mt-8 flex flex-col justify-between gap-4 border-b border-neutral-200 sm:flex-row sm:items-center">
        <div className="-mb-px flex items-center gap-6 overflow-x-auto">
          {CATEGORY_TABS.map((item) => {
            const active = activeCategory === item.key;
            return (
              <Link
                key={item.key}
                href={buildHref(basePath, {
                  category: item.key,
                  status: activeStatus,
                  q: activeQuery,
                })}
                className={`shrink-0 border-b-2 pb-3 text-sm font-semibold transition-colors ${
                  active
                    ? "border-orange-500 text-neutral-950"
                    : "border-transparent text-neutral-500 hover:text-neutral-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {statusTabs && (
          <div className="-mb-px flex items-center gap-5">
            {statusTabs.map((item) => {
              const active = activeStatus === item.key;
              return (
                <Link
                  key={item.key}
                  href={buildHref(basePath, {
                    category: activeCategory,
                    status: item.key,
                    q: activeQuery,
                  })}
                  className={`shrink-0 border-b-2 pb-3 text-xs font-semibold transition-colors ${
                    active
                      ? "border-neutral-950 text-neutral-950"
                      : "border-transparent text-neutral-500 hover:text-neutral-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Result Summary Line */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
        <span>Menampilkan {campaigns.length} inovasi</span>
        {(activeQuery || activeCategory !== "all" || activeStatus !== "all") && (
          <Link
            href={basePath}
            className="font-semibold text-orange-600 hover:underline"
          >
            Reset filter
          </Link>
        )}
      </div>

      {/* Results Grid */}
      {campaigns.length === 0 ? (
        <div className="mt-8 rounded-xl border border-neutral-200/80 bg-neutral-50/50 p-12 text-center">
          <p className="font-display text-lg font-bold text-neutral-950">
            Belum ada inovasi yang sesuai
          </p>
          <p className="mt-1.5 text-sm text-neutral-500">
            Coba ubah kata kunci pencarian atau pilih kategori lain.
          </p>
          <Link
            href={basePath}
            className="mt-5 inline-block rounded-lg bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
          >
            Tampilkan Semua
          </Link>
        </div>
      ) : (
        <StaggerGrid className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign) => (
            <StaggerItem key={campaign.slug}>
              <CampaignCard campaign={campaign} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      )}
    </div>
  );
}
