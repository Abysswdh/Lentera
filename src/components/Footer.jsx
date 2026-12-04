"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const HIDE_FOOTER_ROUTES = ["/masuk", "/buat"];

export default function Footer() {
  const pathname = usePathname();
  if (HIDE_FOOTER_ROUTES.includes(pathname)) {
    return null;
  }

  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <img
              src="/logos/lentera-wordmark-white.svg"
              alt="Lentera"
              className="h-9 w-auto"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-200">
              Platform validasi petisi dan urun dana kolaboratif untuk membantu
              inovator lokal mewujudkan solusi ketahanan iklim, ekonomi inklusif,
              dan ekosistem digital yang aman.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-yellow-500">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-200">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/jelajah"
                  className="transition-colors hover:text-white"
                >
                  Jelajah
                </Link>
              </li>
              <li>
                <Link
                  href="/petisi"
                  className="transition-colors hover:text-white"
                >
                  Petisi Inovasi
                </Link>
              </li>
              <li>
                <Link
                  href="/urun-dana"
                  className="transition-colors hover:text-white"
                >
                  Urun Dana
                </Link>
              </li>
              <li>
                <Link
                  href="/profil"
                  className="transition-colors hover:text-white"
                >
                  Profil Saya
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-yellow-500">
              Fokus Dampak
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-200">
              <li>
                <Link
                  href="/petisi?category=iklim"
                  className="transition-colors hover:text-white"
                >
                  Iklim &amp; Sumber Daya
                </Link>
              </li>
              <li>
                <Link
                  href="/petisi?category=ekonomi"
                  className="transition-colors hover:text-white"
                >
                  Ekonomi Inklusif
                </Link>
              </li>
              <li>
                <Link
                  href="/petisi?category=digital"
                  className="transition-colors hover:text-white"
                >
                  Digital Aman
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-neutral-800 pt-6 text-xs text-neutral-200">
          <p>&copy; 2026 Lentera. Seluruh hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
