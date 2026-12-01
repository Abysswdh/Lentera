import Link from "next/link";
import { Coins, FileSignature, Lightbulb } from "lucide-react";

export default function ProfilPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-neutral-100 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-neutral-950 sm:text-3xl">
            Profil Kontributor
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Pantau ide yang Anda ajukan, petisi yang didukung, dan riwayat urun
            dana.
          </p>
        </div>
        <Link
          href="/masuk"
          className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
        >
          Masuk Akun
        </Link>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-neutral-100 bg-white p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
            <Lightbulb className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-lg font-bold text-neutral-950">
            Ide Saya
          </h2>
          <p className="mt-1 text-sm text-neutral-500">
            Daftar inovasi yang pernah Anda publikasikan di Lentera.
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-100 bg-white p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <FileSignature className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-lg font-bold text-neutral-950">
            Petisi Didukung
          </h2>
          <p className="mt-1 text-sm text-neutral-500">
            Petisi yang telah Anda tanda tangani untuk membuka urun dana.
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-100 bg-white p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
            <Coins className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-lg font-bold text-neutral-950">
            Riwayat Urun Dana
          </h2>
          <p className="mt-1 text-sm text-neutral-500">
            Kontribusi pendanaan yang telah Anda salurkan untuk proyek lokal.
          </p>
        </div>
      </div>
    </div>
  );
}
