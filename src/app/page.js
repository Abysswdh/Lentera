import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Coins,
  FileSignature,
  Flame,
  Leaf,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Lentera | Petisi & Urun Dana Inovasi Ketahanan",
  description:
    "Platform validasi petisi publik dan urun dana kolaboratif untuk membangun ketahanan iklim, ekonomi inklusif, dan masyarakat digital aman di Indonesia.",
};

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    stageLabel: "Tahap Petisi",
    title: "Ajukan Petisi Solusi",
    description:
      "Inovator memaparkan masalah ketahanan yang nyata di masyarakat—mulai dari krisis air, rantai pasok UMKM, hingga keamanan digital—lengkap dengan target tanda tangan publik.",
    icon: FileSignature,
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    iconBoxClass: "bg-blue-50 text-blue-600",
    accentBarClass: "bg-blue-500",
  },
  {
    step: "02",
    stageLabel: "Validasi Publik",
    title: "Kumpulkan Suara Komunitas",
    description:
      "Warga meninjau rancangan solusi, berdiskusi secara terbuka, dan memberikan tanda tangan dukungan. Semakin banyak suara terkumpul, semakin kuat bukti urgensi dan kebutuhan di lapangan.",
    icon: Users,
    badgeClass: "bg-yellow-50 text-yellow-800 border-yellow-200",
    iconBoxClass: "bg-yellow-50 text-yellow-700",
    accentBarClass: "bg-yellow-500",
  },
  {
    step: "03",
    stageLabel: "Urun Dana → Terdanai",
    title: "Buka Urun Dana Otomatis",
    description:
      "Begitu target tanda tangan terpenuhi, inisiatif otomatis beralih dari Tahap Petisi ke Tahap Urun Dana. Publik dapat langsung berkontribusi mendanai hingga proyek berstatus Terdanai.",
    icon: Coins,
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
    iconBoxClass: "bg-orange-50 text-orange-600",
    accentBarClass: "bg-orange-500",
  },
];

const IMPACT_PILLARS = [
  {
    slug: "iklim",
    title: "Iklim & Sumber Daya",
    description:
      "Teknologi filtrasi air bersih, sensor peringatan dini bencana desa, dan kemasan ramah lingkungan berbasis sumber daya lokal.",
    href: "/jelajah?category=iklim",
    icon: Leaf,
    chipClass: "bg-green-50 text-green-700 border-green-200",
    iconClass: "bg-green-50 text-green-600",
    hoverBorderClass: "hover:border-green-200",
    linkTextClass: "text-green-700",
  },
  {
    slug: "ekonomi",
    title: "Ekonomi Inklusif",
    description:
      "Infrastruktur pendingin surya untuk nelayan pesisir, koperasi digital penenun tradisional, dan penguatan daya saing UMKM.",
    href: "/jelajah?category=ekonomi",
    icon: Store,
    chipClass: "bg-orange-50 text-orange-700 border-orange-200",
    iconClass: "bg-orange-50 text-orange-600",
    hoverBorderClass: "hover:border-orange-200",
    linkTextClass: "text-orange-600",
  },
  {
    slug: "digital",
    title: "Digital Aman",
    description:
      "Sistem verifikasi toko anti-penipuan, literasi keamanan siber warga, dan infrastruktur digital tepercaya bagi komunitas.",
    href: "/jelajah?category=digital",
    icon: ShieldCheck,
    chipClass: "bg-blue-50 text-blue-700 border-blue-200",
    iconClass: "bg-blue-50 text-blue-600",
    hoverBorderClass: "hover:border-blue-200",
    linkTextClass: "text-blue-700",
  },
];

export default function HomePage() {
  return (
    /* Navbar & Footer dirender di sini agar halaman utama langsung utuh pada root layout saat ini */
    <div className="flex min-h-screen flex-col bg-white text-neutral-950">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-lentera-hero relative overflow-hidden text-white">
          {/* Contrast scrim & subtle decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-neutral-950/30 via-orange-950/15 to-neutral-950/35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-yellow-200/25 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
            {/* Hero Storytelling Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/30 bg-neutral-950/25 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
                <Flame className="h-4 w-4 shrink-0 text-yellow-200" />
                <span className="truncate">
                  Building Resilience in an Uncertain World
                </span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                Validasi Kebutuhan Publik Dulu, Wujudkan Pendanaan Bersama.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/95 sm:text-lg">
                Lentera menghubungkan inovator lokal dengan dukungan warga dalam
                pipeline dua tahap yang akuntabel: kumpulkan tanda tangan di{" "}
                <strong className="font-bold text-white">Tahap Petisi</strong>{" "}
                untuk membuktikan urgensi komunitas, lalu buka{" "}
                <strong className="font-bold text-white">
                  Tahap Urun Dana
                </strong>{" "}
                secara otomatis saat target dukungan terpenuhi.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/jelajah"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-orange-600 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Jelajahi Inovasi</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/buat"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/50 bg-neutral-950/20 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-neutral-950/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Ajukan Ide Baru</span>
                </Link>
                <a
                  href="#cara-kerja"
                  className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-sm font-semibold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  <span>Pelajari Alur 2 Tahap</span>
                </a>
              </div>
            </div>

            {/* Hero Visual Card: 2-Stage Transition Pipeline */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/25 bg-neutral-950/40 p-5 shadow-2xl backdrop-blur-md sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
                  <img
                    src="/logos/lentera-wordmark-white.svg"
                    alt="Lentera"
                    className="h-8 w-auto sm:h-9"
                  />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-200/30 bg-yellow-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-yellow-100">
                    Pipeline 2 Tahap
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {/* Stage 1: Petisi */}
                  <div className="rounded-2xl border border-blue-200/25 bg-white/10 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500 px-2.5 py-0.5 text-[11px] font-bold text-white">
                        <FileSignature className="h-3 w-3" />
                        Tahap 1 • Petisi
                      </span>
                      <span className="text-xs font-bold text-blue-100">
                        Validasi Urgensi
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm font-medium leading-snug text-white">
                      Publik menandatangani petisi untuk membuktikan kebutuhan
                      nyata komunitas.
                    </p>
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-white/85">
                        <span>Target Tanda Tangan</span>
                        <span>100% Tervalidasi</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/20">
                        <div className="h-full w-full rounded-full bg-blue-500" />
                      </div>
                    </div>
                  </div>

                  {/* Automatic Transition Connector */}
                  <div className="flex items-center justify-center">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-neutral-950/50 px-3 py-1 text-[11px] font-semibold text-yellow-200">
                      <ArrowDown className="h-3.5 w-3.5 text-yellow-500" />
                      <span>Target Tercapai → Terbuka Otomatis</span>
                    </div>
                  </div>

                  {/* Stage 2: Urun Dana */}
                  <div className="rounded-2xl border border-orange-200/30 bg-white/10 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-2.5 py-0.5 text-[11px] font-bold text-white">
                        <Coins className="h-3 w-3" />
                        Tahap 2 • Urun Dana
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-green-200/30 bg-green-500/25 px-2 py-0.5 text-[11px] font-bold text-green-100">
                        <CheckCircle2 className="h-3 w-3" />
                        Terdanai
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm font-medium leading-snug text-white">
                      Penggalangan dana terbuka bagi publik hingga solusi siap
                      dijalankan.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pipeline Summary Strip */}
        <section
          aria-label="Ringkasan mekanisme Lentera"
          className="border-b border-neutral-100 bg-orange-50/40"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-neutral-100 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
            <div className="py-6 sm:pr-6">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Tahap 1 • Petisi Publik
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                Uji Urgensi Nyata
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                Setiap ide wajib memperoleh dukungan suara masyarakat sebelum
                menggalang dana.
              </p>
            </div>

            <div className="py-6 sm:px-6">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Tahap 2 • Urun Dana
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                Terbuka Otomatis
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                Status kampanye langsung naik ke pendanaan saat kuota petisi
                terpenuhi.
              </p>
            </div>

            <div className="py-6 sm:pl-6">
              <p className="text-xs font-bold uppercase tracking-wider text-green-600">
                Target Akhir • Terdanai
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                Dampak Terukur
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                Fokus pada ketahanan iklim, ekonomi inklusif, dan masyarakat
                digital yang aman.
              </p>
            </div>
          </div>
        </section>

        {/* How Lentera Works */}
        <section
          id="cara-kerja"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-200 bg-yellow-50 px-3 py-1 text-xs font-bold text-yellow-800">
              <Sparkles className="h-3.5 w-3.5" />
              Alur Validasi Dua Tahap
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
              Bagaimana Lentera Bekerja
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Kami merancang proses bertahap agar donatur hanya mendanai inovasi
              yang benar-benar telah tervalidasi kebutuhannya oleh komunitas.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.step}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-orange-200 hover:shadow-md sm:p-7"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${item.accentBarClass}`}
                  />

                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${item.iconBoxClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-2xl font-extrabold text-neutral-200 transition-colors group-hover:text-neutral-500">
                      {item.step}
                    </span>
                  </div>

                  <div className="mt-5">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${item.badgeClass}`}
                    >
                      {item.stageLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-neutral-950">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-neutral-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Impact Pillars / Category Explore */}
        <section className="border-t border-neutral-100 bg-neutral-50/70 py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
                  Tiga Pilar Ketahanan Komunitas
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  Telusuri petisi dan program urun dana berdasarkan bidang
                  dampak yang paling relevan bagi wilayah Anda.
                </p>
              </div>
              <Link
                href="/jelajah"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 transition-colors hover:text-orange-700"
              >
                <span>Jelajah semua kategori</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {IMPACT_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <Link
                    key={pillar.slug}
                    href={pillar.href}
                    className={`group flex flex-col rounded-2xl border border-neutral-100 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${pillar.hoverBorderClass}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${pillar.iconClass}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${pillar.chipClass}`}
                      >
                        {pillar.title}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-neutral-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                      {pillar.description}
                    </p>

                    <span
                      className={`mt-5 inline-flex items-center gap-1.5 text-sm font-bold ${pillar.linkTextClass}`}
                    >
                      <span>Lihat inisiatif</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing CTA Section */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="bg-lentera-gradient relative overflow-hidden rounded-3xl px-6 py-10 text-white shadow-xl sm:px-10 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-neutral-950/20"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur-xs">
                  <img
                    src="/logos/lentera-mark-white.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-3.5 w-auto"
                  />
                  <span>Mulai Gerakan Ketahanan Anda</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug sm:text-4xl">
                  Punya Solusi Lokal yang Butuh Dukungan Publik?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/95 sm:text-base">
                  Ajukan gagasan Anda melalui Tahap Petisi, ajak masyarakat
                  memvalidasi urgensinya, dan buka peluang pendanaan kolektif
                  bersama Lentera.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link
                  href="/buat"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-orange-600 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-50"
                >
                  <span>Ajukan Ide Sekarang</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/jelajah?stage=urun_dana"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/50 bg-neutral-950/20 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-neutral-950/35"
                >
                  <span>Danai Proyek Tervalidasi</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
