import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const PLATFORM_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/jelajah", label: "Jelajah Inovasi" },
  { href: "/buat", label: "Ajukan Ide" },
  { href: "/profil", label: "Profil Saya" },
  { href: "/masuk", label: "Masuk" },
];

const CATEGORY_LINKS = [
  {
    href: "/jelajah?category=iklim",
    label: "Iklim & Sumber Daya",
    dotClass: "bg-green-500",
  },
  {
    href: "/jelajah?category=ekonomi",
    label: "Ekonomi Inklusif",
    dotClass: "bg-orange-500",
  },
  {
    href: "/jelajah?category=digital",
    label: "Digital Aman",
    dotClass: "bg-blue-500",
  },
];

const STAGE_LINKS = [
  { href: "/jelajah?stage=petisi", label: "Tahap 1: Petisi" },
  { href: "/jelajah?stage=urun_dana", label: "Tahap 2: Urun Dana" },
  { href: "/jelajah?stage=terdanai", label: "Inovasi Terdanai" },
];

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="Lentera Beranda"
              className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-500"
            >
              <img
                src="/logos/lentera-wordmark-white.svg"
                alt="Lentera"
                className="h-9 w-auto sm:h-10"
              />
            </Link>

            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-xs font-semibold text-yellow-500">
              Building Resilience in an Uncertain World
            </p>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-200">
              Platform validasi petisi publik dan urun dana kolaboratif untuk
              membantu inovator lokal mewujudkan solusi ketahanan iklim, ekonomi
              inklusif, dan ekosistem digital yang aman bagi komunitas Indonesia.
            </p>
          </div>

          {/* Link Columns: Balanced 2-col on small mobile, 3-col on sm+ */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-yellow-500">
                Platform
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-200">
                {PLATFORM_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-yellow-500">
                Fokus Dampak
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-200">
                {CATEGORY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 transition-colors hover:text-white"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 rounded-full ${item.dotClass}`}
                      />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-yellow-500">
                Pipeline 2 Tahap
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-200">
                {STAGE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 transition-colors hover:text-white"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-neutral-800 pt-6 text-xs text-neutral-200 sm:flex-row sm:items-center">
          <p>&copy; 2026 Lentera. Seluruh hak cipta dilindungi.</p>
          <p className="text-neutral-200">
            Menyalakan Terang untuk Inovasi Ketahanan Indonesia.
          </p>
        </div>
      </div>
    </footer>
  );
}
