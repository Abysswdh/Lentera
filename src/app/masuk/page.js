import Link from "next/link";

export default function MasukPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-neutral-100 bg-white p-8 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <img
            src="/logos/lentera-short-dark.svg"
            alt="Lentera"
            className="h-12 w-auto"
          />
          <h1 className="mt-4 font-display text-2xl font-extrabold text-neutral-950">
            Masuk ke Lentera
          </h1>
          <p className="mt-1.5 text-sm text-neutral-500">
            Tanda tangani petisi, dukung pendanaan, dan ajukan inovasi Anda.
          </p>
        </div>

        <button
          type="button"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-800 transition-colors hover:bg-neutral-50"
        >
          Masuk dengan Google
        </button>

        <div className="my-6 flex items-center gap-3 text-xs text-neutral-500">
          <span className="h-px flex-1 bg-neutral-100" />
          <span>atau gunakan email</span>
          <span className="h-px flex-1 bg-neutral-100" />
        </div>

        <form className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-neutral-700"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="nama@contoh.id"
              className="mt-1.5 w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none focus:border-orange-500"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold text-neutral-700"
            >
              Kata Sandi
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none focus:border-orange-500"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600"
          >
            Masuk
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-neutral-500">
          <Link href="/" className="font-semibold text-orange-600 hover:underline">
            Kembali ke Beranda
          </Link>
        </p>
      </div>
    </div>
  );
}
