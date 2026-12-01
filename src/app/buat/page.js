export default function BuatIdePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
        Tahap 1 • Pengajuan Petisi
      </span>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-neutral-950">
        Ajukan Ide Inovasi
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-neutral-500 sm:text-base">
        Paparkan solusi Anda dan tetapkan target suara petisi untuk membuktikan
        kebutuhan publik sebelum membuka urun dana.
      </p>

      <form className="mt-8 space-y-6 rounded-3xl border border-neutral-100 bg-white p-6 shadow-xs sm:p-8">
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-semibold text-neutral-900"
          >
            Judul Inovasi
          </label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Contoh: Cold Storage Tenaga Surya untuk Nelayan Pesisir"
            className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="category"
              className="block text-sm font-semibold text-neutral-900"
            >
              Kategori Fokus
            </label>
            <select
              id="category"
              name="category"
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-500"
            >
              <option value="iklim">Iklim &amp; Sumber Daya</option>
              <option value="ekonomi">Ekonomi Inklusif</option>
              <option value="digital">Digital Aman</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="location"
              className="block text-sm font-semibold text-neutral-900"
            >
              Lokasi Dampak
            </label>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="Contoh: Lombok Tengah, NTB"
              className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="summary"
            className="block text-sm font-semibold text-neutral-900"
          >
            Ringkasan Singkat
          </label>
          <textarea
            id="summary"
            name="summary"
            rows={2}
            placeholder="Jelaskan masalah dan manfaat utama dalam 1-2 kalimat."
            className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label
            htmlFor="story"
            className="block text-sm font-semibold text-neutral-900"
          >
            Cerita &amp; Rencana Implementasi
          </label>
          <textarea
            id="story"
            name="story"
            rows={5}
            placeholder="Jelaskan siapa yang terdampak, cara kerja solusi, dan penggunaan dana..."
            className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="signature_target"
              className="block text-sm font-semibold text-neutral-900"
            >
              Target Suara Petisi
            </label>
            <input
              id="signature_target"
              name="signature_target"
              type="number"
              defaultValue={50}
              min={5}
              className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label
              htmlFor="funding_target"
              className="block text-sm font-semibold text-neutral-900"
            >
              Target Urun Dana (Rp)
            </label>
            <input
              id="funding_target"
              name="funding_target"
              type="number"
              defaultValue={15000000}
              min={1000000}
              step={500000}
              className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-orange-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-orange-600"
        >
          Publikasikan Petisi Inovasi
        </button>
      </form>
    </div>
  );
}
