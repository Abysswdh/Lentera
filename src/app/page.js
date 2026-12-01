import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Coins,
  FileSignature,
  Flame,
  Sparkles,
} from "lucide-react";
import CampaignCard from "@/components/CampaignCard";
import { getCampaigns, getPlatformStats } from "@/lib/campaigns";
import { formatRupiah } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ campaigns }, stats] = await Promise.all([
    getCampaigns(),
    getPlatformStats(),
  ]);

  const featuredCampaigns = campaigns.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-lentera-hero relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-sm">
              <Flame className="h-4 w-4 text-yellow-100" />
              <span>Validasi Petisi Terlebih Dahulu, Danai Kemudian</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Nyalakan Terang bagi Inovasi yang Dibutuhkan Komunitas.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-orange-50 sm:text-lg">
              Lentera menghubungkan inovator lokal dengan dukungan publik dalam
              dua tahap nyata: kumpulkan suara petisi untuk membuktikan urgensi,
              lalu buka urun dana untuk mewujudkannya bersama.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/jelajah"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-orange-600 shadow-md transition-transform hover:-translate-y-0.5"
              >
                Jelajahi Inovasi
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/buat"
                className="inline-flex items-center gap-2 rounded-xl border border-white/50 bg-white/15 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/25"
              >
                Ajukan Ide Baru
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-3xl border border-white/25 bg-white/15 p-6 backdrop-blur-md">
              <img
                src="/logos/lentera-wordmark-tagline-white.svg"
                alt="Lentera — Menyalakan Terang"
                className="h-20 w-auto"
              />
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between rounded-xl bg-white/15 px-4 py-3">
                  <span className="text-orange-50">Tahap 1 • Petisi</span>
                  <span className="font-bold">Bukti Kebutuhan Publik</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white/15 px-4 py-3">
                  <span className="text-orange-50">Tahap 2 • Urun Dana</span>
                  <span className="font-bold">Terbuka Otomatis</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Stats Strip */}
      <section className="border-b border-neutral-100 bg-orange-50/40">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-neutral-100 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
          <div className="py-6 sm:pr-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Inisiatif Aktif
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
              {stats.totalCampaigns} Inovasi
            </p>
          </div>
          <div className="py-6 sm:px-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Total Suara Petisi
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold text-blue-600">
              {stats.totalSignatures.toLocaleString("id-ID")} Tanda Tangan
            </p>
          </div>
          <div className="py-6 sm:pl-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Dana Terhimpun
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold text-orange-600">
              {formatRupiah(stats.totalFunding)}
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-50 px-3 py-1 text-xs font-bold text-yellow-800">
            <Sparkles className="h-3.5 w-3.5" />
            Alur Validasi Dua Tahap
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-neutral-950">
            Bagaimana Lentera Bekerja
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-500 sm:text-base">
            Setiap ide diuji relevansinya bersama masyarakat terlebih dahulu
            sebelum memasuki tahap penggalangan dana.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-neutral-100 bg-white p-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FileSignature className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-neutral-950">
              1. Ajukan Petisi Solusi
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Inovator memaparkan masalah nyata di bidang iklim, ekonomi lokal,
              atau keamanan digital beserta target dukungan suara awal.
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-100 bg-white p-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-neutral-950">
              2. Validasi Suara Publik
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Masyarakat membaca rancangan ide, berdiskusi, dan memberi tanda
              tangan. Target suara tercapai menandakan kebutuhan nyata.
            </p>
          </div>

          <div className="rounded-2xl border border-neutral-100 bg-white p-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <Coins className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-neutral-950">
              3. Buka Urun Dana Otomatis
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Saat target tanda tangan terpenuhi, status kampanye otomatis
              berubah menjadi Urun Dana agar publik dapat ikut mendanai.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Campaigns */}
      <section className="border-t border-neutral-100 bg-neutral-50/60 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold text-neutral-950">
                Inovasi Pilihan Komunitas
              </h2>
              <p className="mt-2 text-sm text-neutral-500 sm:text-base">
                Dukung petisi yang sedang berjalan atau bantu danai proyek yang
                sudah tervalidasi.
              </p>
            </div>
            <Link
              href="/jelajah"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 hover:text-orange-700"
            >
              Lihat semua kampanye
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCampaigns.map((campaign) => (
              <CampaignCard key={campaign.slug} campaign={campaign} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
