import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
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
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-yellow-500">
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
                  Jelajah Inovasi
                </Link>
              </li>
              <li>
                <Link
                  href="/buat"
                  className="transition-colors hover:text-white"
                >
                  Ajukan Ide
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
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-yellow-500">
              Fokus Dampak
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-200">
              <li>
                <Link
                  href="/jelajah?category=iklim"
                  className="transition-colors hover:text-white"
                >
                  Iklim &amp; Sumber Daya
                </Link>
              </li>
              <li>
                <Link
                  href="/jelajah?category=ekonomi"
                  className="transition-colors hover:text-white"
                >
                  Ekonomi Inklusif
                </Link>
              </li>
              <li>
                <Link
                  href="/jelajah?category=digital"
                  className="transition-colors hover:text-white"
                >
                  Digital Aman
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-neutral-800 pt-6 text-xs text-neutral-200 sm:flex-row">
          <p>&copy; 2026 Lentera. Seluruh hak cipta dilindungi.</p>
          <p>Menyalakan Terang untuk Inovasi Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}
