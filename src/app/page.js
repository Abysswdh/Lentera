import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Flame,
  MapPin,
  Users,
} from "lucide-react";
import AuthModal from "@/components/AuthModal";
import CampaignCard from "@/components/CampaignCard";
import CreateCampaignModal from "@/components/CreateCampaignModal";
import CreatorAvatar from "@/components/CreatorAvatar";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/Motion";
import {
  getCampaigns,
  getCurrentUser,
  getPlatformStats,
} from "@/lib/campaigns";
import {
  CATEGORY_META,
  STAGE_META,
  formatRupiah,
  getProgressPercent,
} from "@/lib/format";

export const dynamic = "force-dynamic";

const EDITORIAL_STEPS = [
  {
    number: "01",
    title: "Mulai dari petisi kebutuhan",
    description:
      "Inovator, UMKM, dan komunitas merumuskan gagasan yang relevan bagi warga sekitar lengkap dengan target suara awal.",
  },
  {
    number: "02",
    title: "Divalidasi langsung oleh warga",
    description:
      "Publik membaca rencana, berdiskusi di kolom komentar, dan membubuhkan tanda tangan untuk membuktikan urgensi.",
  },
  {
    number: "03",
    title: "Otomatis terbuka untuk urun dana",
    description:
      "Begitu target tanda tangan terpenuhi, proyek otomatis naik ke tahap urun dana agar masyarakat dapat ikut mendanai.",
  },
];

export default async function HomePage() {
  const [{ user }, { campaigns }, stats] = await Promise.all([
    getCurrentUser(),
    getCampaigns(),
    getPlatformStats(),
  ]);

  const petitionCampaigns = campaigns
    .filter((item) => item.stage === "petisi")
    .sort((a, b) => {
      const ratioA = (a.signature_count || 0) / (a.signature_target || 1);
      const ratioB = (b.signature_count || 0) / (b.signature_target || 1);
      return ratioB - ratioA;
    });

  const fundingCampaigns = campaigns.filter(
    (item) => item.stage === "urun_dana" || item.stage === "terdanai"
  );

  const spotlightCampaign = petitionCampaigns[0] || campaigns[0] || null;
  const displayPetitions = petitionCampaigns
    .filter((item) => item.slug !== spotlightCampaign?.slug)
    .slice(0, 3);
  const spotlightStage = spotlightCampaign
    ? STAGE_META[spotlightCampaign.stage] || STAGE_META.petisi
    : null;
  const spotlightCategory = spotlightCampaign
    ? CATEGORY_META[spotlightCampaign.category] || CATEGORY_META.ekonomi
    : null;
  const spotlightIsPetition = spotlightCampaign?.stage === "petisi";
  const spotlightPercent = spotlightCampaign
    ? spotlightIsPetition
      ? getProgressPercent(
          spotlightCampaign.signature_count,
          spotlightCampaign.signature_target
        )
      : getProgressPercent(
          spotlightCampaign.funding_raised,
          spotlightCampaign.funding_target
        )
    : 0;

  return (
    <div>
      {/* 1-Screen Cinematic Hero */}
      <section
        id="guest-hero"
        className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-neutral-950 text-white"
      >
        <img
          src="/images/lentera-hero.jpeg"
          alt="Komunitas menyalakan lentera bersama"
          className="absolute inset-0 h-full w-full object-cover object-[76%_center] md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/92 via-neutral-950/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-transparent to-neutral-950/35" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1680px] flex-1 items-center px-6 pb-16 pt-24 sm:px-10 lg:px-14 xl:px-20">
          <FadeIn immediate y={20} className="max-w-lg">
            <h1 className="font-display text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[68px]">
              Sinari <span className="text-lentera-gradient">Inovasi.</span>
              <br />
              Wujudkan Bersama.
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
              Ruang kolaborasi bagi inovator lokal dan masyarakat &mdash;
              validasi kebutuhan lewat petisi, lalu danai solusi nyata bersama.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                href="/jelajah"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-neutral-950 shadow-md transition-transform hover:-translate-y-0.5 hover:bg-orange-50"
              >
                Jelajahi Inovasi
                <ArrowRight className="h-4 w-4" />
              </Link>
              {user ? (
                <Link
                  href="/profil"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  Profil Saya
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <AuthModal
                  nextPath="/"
                  trigger={
                    <span className="inline-flex items-center gap-1.5">
                      Masuk atau Daftar
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  }
                  triggerClassName="text-sm font-semibold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
                />
              )}
            </div>
          </FadeIn>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1680px] px-6 pb-8 sm:px-10 lg:px-14 xl:px-20">
          <FadeIn immediate delay={0.2} y={8}>
            <Link
              href="#temukan-inovasi"
              className="inline-flex items-center gap-2 text-xs font-medium text-white/75 transition-colors hover:text-white"
            >
              <span>Gulir untuk menjelajah</span>
              <ChevronDown className="h-4 w-4 animate-bounce" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Editorial Impact Strip + Spotlight + Discovery */}
      <section id="temukan-inovasi" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          {/* Clean Hairline Impact Figures */}
          <FadeIn>
            <div className="grid gap-6 border-y border-neutral-100 py-7 sm:grid-cols-3">
              <div>
                <p className="font-display text-2xl font-extrabold text-neutral-950 sm:text-3xl">
                  {stats.totalCampaigns}
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  inovasi komunitas berjalan
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-blue-600 sm:text-3xl">
                  {stats.totalSignatures.toLocaleString("id-ID")}
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  dukungan suara publik
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-orange-600 sm:text-3xl">
                  {formatRupiah(stats.totalFunding)}
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  dana terkumpul bersama
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Kickstarter-style Asymmetric Spotlight */}
          {spotlightCampaign && (
            <FadeIn className="mt-16 border-b border-neutral-100 pb-16">
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-display text-2xl font-bold text-neutral-950 sm:text-3xl">
                  Pilihan Hari Ini
                </h2>
                <Link
                  href="/petisi"
                  className="text-sm font-semibold text-neutral-600 transition-colors hover:text-orange-600"
                >
                  Semua kampanye &rarr;
                </Link>
              </div>

              <div className="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <Link
                  href={`/ide/${spotlightCampaign.slug}`}
                  className="group block aspect-16/10 overflow-hidden rounded-xl bg-neutral-100 lg:col-span-7"
                >
                  <img
                    src={
                      spotlightCampaign.image_url ||
                      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
                    }
                    alt={spotlightCampaign.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                <div className="lg:col-span-5">
                  <p className="text-xs font-semibold text-neutral-600">
                    <span className={spotlightIsPetition ? "text-blue-700" : "text-orange-600"}>
                      {spotlightStage.label}
                    </span>
                    <span className="mx-2 text-neutral-300">&bull;</span>
                    <span>{spotlightCategory.label}</span>
                  </p>

                  <h3 className="mt-4 font-display text-2xl font-extrabold leading-snug text-neutral-950 sm:text-3xl">
                    <Link
                      href={`/ide/${spotlightCampaign.slug}`}
                      className="transition-colors hover:text-orange-600"
                    >
                      {spotlightCampaign.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                    {spotlightCampaign.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium text-neutral-500">
                    <CreatorAvatar
                      name={spotlightCampaign.creator_name}
                      avatarUrl={spotlightCampaign.profiles?.avatar_url}
                      verified
                      size="xs"
                    />
                    <span>&bull;</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-orange-500" />
                      {spotlightCampaign.location}
                    </span>
                  </div>

                  <div className="mt-6">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                      <div
                        className={`h-full rounded-full ${spotlightStage.barClass}`}
                        style={{ width: `${spotlightPercent}%` }}
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-xs font-bold">
                      {spotlightIsPetition ? (
                        <>
                          <span className="inline-flex items-center gap-1.5 text-blue-700">
                            <Users className="h-3.5 w-3.5" />
                            {spotlightCampaign.signature_count} /{" "}
                            {spotlightCampaign.signature_target} suara
                          </span>
                          <span className="text-neutral-500">
                            {spotlightPercent}% tervalidasi
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="inline-flex items-center gap-1.5 text-orange-600">
                            <Flame className="h-3.5 w-3.5" />
                            {formatRupiah(spotlightCampaign.funding_raised)}
                          </span>
                          <span className="text-neutral-500">
                            {spotlightPercent}% tercapai
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <Link
                    href={`/ide/${spotlightCampaign.slug}`}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-500"
                  >
                    Dukung Inovasi Ini
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </FadeIn>
          )}

          {/* Petition Stage Row */}
          {displayPetitions.length > 0 && (
            <div className="mt-16">
              <FadeIn>
                <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-neutral-950">
                      Menunggu Suara Publik
                    </h2>
                    <p className="mt-1 text-sm text-neutral-500">
                      Petisi gagasan lokal yang sedang mengumpulkan validasi warga.
                    </p>
                  </div>
                  <Link
                    href="/petisi"
                    className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Lihat semua petisi &rarr;
                  </Link>
                </div>
              </FadeIn>

              <StaggerGrid className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {displayPetitions.map((campaign) => (
                  <StaggerItem key={campaign.slug}>
                    <CampaignCard campaign={campaign} />
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          )}

          {/* Funding Stage Row */}
          {fundingCampaigns.length > 0 && (
            <div className="mt-16">
              <FadeIn>
                <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-neutral-950">
                      Terbuka untuk Urun Dana
                    </h2>
                    <p className="mt-1 text-sm text-neutral-500">
                      Inovasi tervalidasi yang siap diwujudkan bersama komunitas.
                    </p>
                  </div>
                  <Link
                    href="/urun-dana"
                    className="text-sm font-semibold text-orange-600 hover:text-orange-700"
                  >
                    Lihat semua urun dana &rarr;
                  </Link>
                </div>
              </FadeIn>

              <StaggerGrid className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {fundingCampaigns.slice(0, 3).map((campaign) => (
                  <StaggerItem key={campaign.slug}>
                    <CampaignCard campaign={campaign} />
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          )}
        </div>
      </section>

      {/* Asymmetric Human Editorial Story */}
      <section className="bg-lentera-surface border-t border-neutral-100 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          {/* Photo Collage Left */}
          <FadeIn className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-neutral-200">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Tim kolaborasi berdiskusi menyusun gagasan bersama"
                className="h-full min-h-72 w-full object-cover"
              />
            </div>
            <div className="grid gap-4 pt-6">
              <div className="aspect-4/3 overflow-hidden rounded-2xl bg-neutral-200">
                <img
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80"
                  alt="Sekelompok anak muda merayakan kebersamaan"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-4/3 overflow-hidden rounded-2xl bg-neutral-200">
                <img
                  src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=1200&q=80"
                  alt="Komunitas bekerja sama membangun proyek nyata"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </FadeIn>

          {/* Editorial Narrative Right */}
          <FadeIn delay={0.1} className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold leading-tight text-neutral-950 sm:text-4xl">
              Bagaimana ide lokal tumbuh di Lentera
            </h2>

            <div className="mt-8 divide-y divide-neutral-200/80">
              {EDITORIAL_STEPS.map((item) => (
                <div key={item.number} className="flex gap-5 py-5 first:pt-0 last:pb-0">
                  <span className="font-display text-lg font-extrabold text-orange-500">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-neutral-950">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Editorial Photo Closing Band */}
      <section className="bg-white py-20">
        <FadeIn className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="relative overflow-hidden rounded-xl bg-neutral-950 px-8 py-14 text-white sm:px-14">
            <img
              src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80"
              alt="Komunitas berkumpul dan berkolaborasi"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-xl">
                <img
                  src="/logos/lentera-monogram-white.svg"
                  alt="Lentera"
                  className="h-9 w-auto"
                />
                <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                  Punya gagasan untuk sekitarmu?{" "}
                  <span className="text-lentera-gradient">
                    Nyalakan sekarang.
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                  Mulai dari satu petisi sederhana, kumpulkan dukungan warga,
                  dan ajak publik berkolaborasi mewujudkannya.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <CreateCampaignModal
                  isLoggedIn={Boolean(user)}
                  trigger={
                    <span className="inline-flex items-center gap-2">
                      Mulai Petisi
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  }
                  triggerClassName="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-neutral-950 transition-colors hover:bg-orange-50"
                />
                {user ? (
                  <Link
                    href="/jelajah"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    Jelajahi Inovasi
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <AuthModal
                    nextPath="/"
                    triggerLabel="Masuk akun"
                    triggerClassName="text-sm font-semibold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
                  />
                )}
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
