import { getProgressPercent } from "@/lib/format";

const META_REGEX = /\n*<!--LENTERA_META:([\s\S]*?)-->\s*$/;

const ALLOCATION_PALETTE = [
  { barClass: "bg-orange-500", colorHex: "#FF5E00" },
  { barClass: "bg-neutral-900", colorHex: "#1D1D1D" },
  { barClass: "bg-yellow-500", colorHex: "#FFBB05" },
  { barClass: "bg-green-500", colorHex: "#16A34A" },
  { barClass: "bg-blue-500", colorHex: "#2563EB" },
];

export function stripCampaignMeta(story) {
  return String(story || "").replace(META_REGEX, "").trim();
}

function parseCampaignMeta(story) {
  const match = String(story || "").match(META_REGEX);
  if (!match) return null;
  try {
    return JSON.parse(match[1]);
  } catch {
    return null;
  }
}

const CAMPAIGN_DETAILS_MAP = {
  "cold-storage-nelayan-lombok": {
    highlights: [
      { value: "300 kg", label: "Kapasitas pendingin" },
      { value: "72 Jam", label: "Daya tahan kesegaran" },
      { value: "5 Unit", label: "Target desa pesisir" },
    ],
    roadmap: [
      {
        period: "Tahap 1 • Selesai",
        title: "Uji Prototipe Panel Surya Pesisir",
        description:
          "Pengujian boks pendingin DC berdaya 180W bersama 12 nelayan lokal di Tanjung Luar.",
        status: "selesai",
      },
      {
        period: "Tahap 2 • Berjalan",
        title: "Validasi Kebutuhan Lewat Petisi Warga",
        description:
          "Mengumpulkan dukungan komunitas dan pemetaan titik dermaga prioritas untuk unit perdana.",
        status: "berjalan",
      },
      {
        period: "Tahap 3 • Rencana",
        title: "Perakitan & Pelatihan Operator Koperasi",
        description:
          "Produksi 5 unit cold storage bersama bengkel teknik lokal dan pelatihan perawatan berkala.",
        status: "rencana",
      },
      {
        period: "Tahap 4 • Rencana",
        title: "Operasional Penuh & Laporan Dampak",
        description:
          "Monitoring suhu otomatis dan publikasi kenaikan pendapatan bersih nelayan tiap triwulan.",
        status: "rencana",
      },
    ],
    allocation: [
      {
        label: "Panel Surya, Baterai & Kompresor DC",
        percent: 45,
        description: "Komponen inti pendingin hemat daya dan baterai LiFePO4 tahan lembap.",
        barClass: "bg-orange-500",
      },
      {
        label: "Insulasi Kotak & Rangka Anti-Karat",
        percent: 25,
        description: "Material poliuretan food-grade dan pengelasan rangka aluminium pesisir.",
        barClass: "bg-neutral-900",
      },
      {
        label: "Instalasi Dermaga & Pelatihan Nelayan",
        percent: 20,
        description: "Pemasangan di 5 kelompok nelayan serta panduan perawatan harian.",
        barClass: "bg-yellow-500",
      },
      {
        label: "Cadangan Perawatan & Audit Dampak",
        percent: 10,
        description: "Suku cadang darurat dan pelaporan transparan bagi pendukung.",
        barClass: "bg-green-500",
      },
    ],
    faqs: [
      {
        q: "Mengapa tidak memakai es balok pabrik saja?",
        a: "Di banyak desa pesisir, es balok harus diangkut dari kota kabupaten dengan ongkos tinggi dan cepat mencair sebelum perahu merapat.",
      },
      {
        q: "Berapa lama cold storage bertahan saat cuaca mendung?",
        a: "Baterai LiFePO4 200Ah menjaga suhu stabil 2–4°C hingga 48 jam tanpa paparan matahari penuh.",
      },
      {
        q: "Siapa yang mengelola unit setelah terpasang?",
        a: "Unit dikelola bersama koperasi nelayan dengan iuran perawatan ringan berbasis volume hasil tangkapan.",
      },
      {
        q: "Kapan dana mulai dikumpulkan?",
        a: "Begitu target petisi tercapai (10 suara), kampanye otomatis naik ke tahap Urun Dana di Lentera.",
      },
    ],
    updates: [
      {
        date: "Pembaruan Terbaru",
        title: "9 dari 10 suara validasi sudah terkumpul",
        body: "Hanya butuh 1 tanda tangan lagi untuk membuka tahap penggalangan dana resmi bagi 5 unit perdana.",
      },
      {
        date: "Uji Lapangan",
        title: "Efisiensi pendinginan meningkat 28%",
        body: "Revisi ketebalan insulasi poliuretan menjaga suhu tetap di angka 3°C sepanjang siang hari.",
      },
    ],
    creator: {
      bio: "Kolektif teknisi energi terbarukan dan pendamping nelayan di Lombok Tengah yang berfokus mengurangi susut hasil tangkap pascapanen.",
      joinedLabel: "Inovator Terverifikasi • Lombok",
      verified: true,
      badgeLabel: "Inovator Pesisir",
      completedCount: 2,
    },
  },
  "sensor-banjir-desa-berbasis-iot": {
    highlights: [
      { value: "45 Menit", label: "Peringatan lebih awal" },
      { value: "3 Titik", label: "Node sensor hulu sungai" },
      { value: "LoRa", label: "Berjalan tanpa sinyal seluler" },
    ],
    roadmap: [
      {
        period: "Tahap 1 • Selesai",
        title: "Kalibrasi Sensor Ultrasonik",
        description:
          "Pengujian pembacaan tinggi muka air jarak dekat dengan ketahanan hujan deras.",
        status: "selesai",
      },
      {
        period: "Tahap 2 • Berjalan",
        title: "Penggalangan Dukungan Desa & Publik",
        description:
          "Memvalidasi titik hulu paling rawan bersama relawan karang taruna dan BPBD setempat.",
        status: "berjalan",
      },
      {
        period: "Tahap 3 • Rencana",
        title: "Perakitan Node & Sirine Peringatan",
        description:
          "Pemasangan panel surya mini, modul radio LoRa jarak jauh, dan sirine pos ronda.",
        status: "rencana",
      },
      {
        period: "Tahap 4 • Rencana",
        title: "Dasbor Terbuka & Simulasi Evakuasi",
        description:
          "Latihan respons cepat warga setiap perubahan level siaga 1 hingga siaga 3.",
        status: "rencana",
      },
    ],
    allocation: [
      {
        label: "Perangkat Sensor, LoRa & Mikrokontroler",
        percent: 40,
        description: "Sensor tahan air IP67, radio LoRa jarak 8 km, dan panel surya mikro.",
        barClass: "bg-orange-500",
      },
      {
        label: "Sirine Warga & Gateway Penerima",
        percent: 25,
        description: "Perangkat penerima di balai desa lengkap dengan sirine otomatis.",
        barClass: "bg-neutral-900",
      },
      {
        label: "Pemasangan Tiang & Uji Lapangan",
        percent: 20,
        description: "Instalasi fisik di 3 titik hulu sungai dan pelatihan operator desa.",
        barClass: "bg-yellow-500",
      },
      {
        label: "Perawatan Tahunan & Dokumentasi Terbuka",
        percent: 15,
        description: "Publikasi skema open-hardware agar bisa direplikasi desa lain.",
        barClass: "bg-green-500",
      },
    ],
    faqs: [
      {
        q: "Apakah sistem tetap bekerja saat listrik padam dan sinyal hilang?",
        a: "Ya, setiap node memakai baterai isi ulang surya dan berkomunikasi langsung via gelombang radio LoRa ke pos desa.",
      },
      {
        q: "Apakah kode dan skemanya bersifat terbuka?",
        a: "Seluruh desain PCB dan firmware akan dipublikasikan terbuka untuk komunitas kesiapsiagaan bencana.",
      },
      {
        q: "Seberapa sering sensor mengirim data?",
        a: "Setiap 2 menit pada kondisi normal, dan setiap 15 detik saat permukaan air naik melewati ambang waspada.",
      },
      {
        q: "Bagaimana jika target petisi belum terpenuhi?",
        a: "Inisiatif tetap terbuka hingga warga memvalidasi urgensi pemasangannya sebelum dana masyarakat digalang.",
      },
    ],
    updates: [
      {
        date: "Survei Hulu",
        title: "Tiga titik jembatan hulu telah dipetakan",
        body: "Koordinasi dengan relawan desa menentukan lokasi dengan jangkauan radio paling bersih ke pos ronda.",
      },
      {
        date: "Uji Coba",
        title: "Sirine merespons dalam 4 detik",
        body: "Simulasi kenaikan air di bak uji memicu alarm dan notifikasi grup relawan tanpa kendala.",
      },
    ],
    creator: {
      bio: "Kelompok insinyur muda dan relawan kebencanaan Garut yang merancang instrumen deteksi dini berbiaya rendah untuk desa rawan banjir.",
      joinedLabel: "Inovator Terverifikasi • Garut",
      verified: true,
      badgeLabel: "Siaga Iklim",
      completedCount: 1,
    },
  },
  "verifikasi-umkm-anti-penipuan": {
    highlights: [
      { value: "QR Unik", label: "Verifikasi instan pembeli" },
      { value: "0 Biaya", label: "Gratis bagi pedagang kecil" },
      { value: "50 Pasar", label: "Target adopsi awal" },
    ],
    roadmap: [
      {
        period: "Tahap 1 • Selesai",
        title: "Riset Modus Toko Palsu UMKM",
        description:
          "Wawancara terhadap 45 pelaku usaha kecil yang pernah menjadi korban pencatutan akun.",
        status: "selesai",
      },
      {
        period: "Tahap 2 • Berjalan",
        title: "Validasi Publik & Asosiasi Pedagang",
        description:
          "Menghimpun dukungan warga agar standar lencana verifikasi dipercaya pembeli.",
        status: "berjalan",
      },
      {
        period: "Tahap 3 • Rencana",
        title: "Peluncuran Portal QR & Kanal Aduan",
        description:
          "Penerbitan lencana digital bertanda tangan kriptografis dan pengecekan nomor rekening resmi.",
        status: "rencana",
      },
      {
        period: "Tahap 4 • Rencana",
        title: "Klinik Literasi Aman Transaksi",
        description:
          "Pendampingan langsung pembuatan identitas digital aman bagi 250 UMKM binaan.",
        status: "rencana",
      },
    ],
    allocation: [
      {
        label: "Pengembangan Portal & Infrastruktur QR",
        percent: 45,
        description: "Pembuatan sistem verifikasi cepat, tahan spoofing, dan ringan diakses.",
        barClass: "bg-orange-500",
      },
      {
        label: "Tim Verifikasi Komunitas & Moderasi",
        percent: 25,
        description: "Validasi lapak asli bersama pengurus paguyuban pasar.",
        barClass: "bg-neutral-900",
      },
      {
        label: "Pendampingan Lapangan UMKM",
        percent: 20,
        description: "Pencetakan kartu QR fisik dan edukasi pencegahan penipuan.",
        barClass: "bg-yellow-500",
      },
      {
        label: "Audit Keamanan & Operasional",
        percent: 10,
        description: "Pengujian penetrasi dan pemeliharaan server selama 1 tahun.",
        barClass: "bg-green-500",
      },
    ],
    faqs: [
      {
        q: "Bagaimana cara pembeli memastikan toko benar-benar asli?",
        a: "Pembeli cukup memindai QR atau memasukkan tautan toko; portal menampilkan status aktif, lokasi pasar, dan kanal pembayaran sah.",
      },
      {
        q: "Apakah UMKM harus mengunggah data sensitif publik?",
        a: "Tidak. Hanya identitas publik usaha dan kode verifikasi terenkripsi yang tampil ke pembeli.",
      },
      {
        q: "Bagaimana jika ditemukan akun palsu?",
        a: "Warga dapat melaporkan akun tiruan langsung di halaman verifikasi untuk ditandai dan diblokir.",
      },
      {
        q: "Apakah layanan ini berbayar untuk UMKM mikro?",
        a: "Gratis bagi UMKM tervalidasi komunitas berkat dukungan urun dana publik.",
      },
    ],
    updates: [
      {
        date: "Kemitraan",
        title: "2 paguyuban pasar di Bandung siap uji coba",
        body: "Lebih dari 60 pedagang kuliner dan fesyen mendaftar untuk menguji lencana verifikasi tahap awal.",
      },
      {
        date: "Prototipe",
        title: "Alur cek keaslian selesai dalam 3 detik",
        body: "Halaman verifikasi kini dioptimalkan untuk koneksi seluler ringan tanpa perlu mengunduh aplikasi.",
      },
    ],
    creator: {
      bio: "Komunitas praktisi keamanan digital dan pendamping UMKM di Bandung yang membangun ekosistem transaksi lokal bebas penipuan.",
      joinedLabel: "Inovator Terverifikasi • Bandung",
      verified: true,
      badgeLabel: "Keamanan Digital",
      completedCount: 2,
    },
  },
  "kemasan-rumput-laut-umkm-bali": {
    highlights: [
      { value: "74%", label: "Target dana tercapai" },
      { value: "100%", label: "Larut & aman dikonsumsi" },
      { value: "37 Orang", label: "Pendukung aktif" },
    ],
    roadmap: [
      {
        period: "Tahap 1 • Selesai",
        title: "Formulasi Bio-Film Rumput Laut",
        description:
          "Uji ketahanan lembap dan tarik pada lembaran rumput laut Eucheuma dari Nusa Penida.",
        status: "selesai",
      },
      {
        period: "Tahap 2 • Selesai",
        title: "Lolos Validasi Petisi Publik (58 Suara)",
        description:
          "Melewati target 50 tanda tangan warga untuk membuktikan permintaan pasar kuliner bebas plastik.",
        status: "selesai",
      },
      {
        period: "Tahap 3 • Berjalan",
        title: "Pengadaan Mesin Pengering Skala UMKM",
        description:
          "Penggalangan dana untuk membeli 2 unit pengering bersuhu presisi agar produksi harian stabil.",
        status: "berjalan",
      },
      {
        period: "Tahap 4 • Rencana",
        title: "Distribusi Perdana ke 30 Warung & Kafe",
        description:
          "Penyaluran paket kemasan perdana serta pengiriman imbalan bagi para pendukung.",
        status: "rencana",
      },
    ],
    allocation: [
      {
        label: "Mesin Pengering & Pemotong Presisi",
        percent: 45,
        description: "Peralatan inti untuk meningkatkan kapasitas dari 200 menjadi 1.500 lembar/hari.",
        barClass: "bg-orange-500",
      },
      {
        label: "Pembelian Bahan Baku Petani Lokal",
        percent: 25,
        description: "Serapan langsung rumput laut kering kualitas pangan dari Nusa Penida.",
        barClass: "bg-neutral-900",
      },
      {
        label: "Uji Pangan & Kemasan Higienis",
        percent: 20,
        description: "Sertifikasi aman pangan dan kotak distribusi bebas plastik.",
        barClass: "bg-yellow-500",
      },
      {
        label: "Pengiriman Paket Dukungan & Riset",
        percent: 10,
        description: "Distribusi imbalan pendukung serta perbaikan formulasi tahan minyak.",
        barClass: "bg-green-500",
      },
    ],
    faqs: [
      {
        q: "Apakah kemasan ini aman untuk makanan berkuah atau panas?",
        a: "Cocok untuk bungkus makanan kering, bumbu, camilan, dan roti. Untuk cairan panas masih dikembangkan versi berlapis lilin alami.",
      },
      {
        q: "Berapa lama terurai di alam?",
        a: "Lembaran kemasan terurai alami di tanah atau kompos rumah tangga dalam waktu 4 hingga 6 minggu.",
      },
      {
        q: "Bagaimana petani Nusa Penida diuntungkan?",
        a: "Kami membeli langsung dari kelompok tani rumput laut dengan harga beli 20% lebih stabil dibanding tengkulak.",
      },
      {
        q: "Kapan paket reward dikirim kepada pendukung?",
        a: "Estimasi pengiriman batch perdana dilakukan 4 minggu setelah pendanaan ditutup.",
      },
    ],
    updates: [
      {
        date: "Progres Produksi",
        title: "Dana menembus Rp 18,5 juta dari target Rp 25 juta",
        body: "Tinggal Rp 6,5 juta lagi untuk mengunci pemesanan mesin pengering batch pertama di Klungkung.",
      },
      {
        date: "Lolos Petisi",
        title: "Resmi naik dari Petisi ke Urun Dana",
        body: "58 pendukung petisi telah memvalidasi minat UMKM kuliner Bali beralih dari sachet plastik.",
      },
    ],
    creator: {
      bio: "Usaha rintisan material hijau asal Klungkung yang mengolah rumput laut pesisir Bali menjadi kemasan pengganti plastik sekali pakai.",
      joinedLabel: "Inovator Terverifikasi • Klungkung",
      verified: true,
      badgeLabel: "Lolos Petisi",
      completedCount: 3,
    },
  },
  "filter-air-bersih-desa-ntt": {
    highlights: [
      { value: "420 Siswa", label: "Penerima manfaat air bersih" },
      { value: "95%", label: "Reduksi bakteri & kekeruhan" },
      { value: "6 Unit", label: "Instalasi di 3 SD desa" },
    ],
    roadmap: [
      {
        period: "Tahap 1 • Selesai",
        title: "Survei Sumber Air 3 Sekolah Dasar",
        description:
          "Pengambilan sampel air sumur musiman dan kesepakatan lahan pemasangan bersama komite sekolah.",
        status: "selesai",
      },
      {
        period: "Tahap 2 • Selesai",
        title: "Validasi Petisi Publik (47 Suara)",
        description:
          "Melewati ambang 40 tanda tangan sehingga proyek sah melangkah ke pendanaan komunitas.",
        status: "selesai",
      },
      {
        period: "Tahap 3 • Berjalan",
        title: "Penggalangan Dana Pembangunan 6 Unit",
        description:
          "Menghimpun dana pengadaan bak beton, pasir kuarsa terayak, kerikil, dan kran distribusi.",
        status: "berjalan",
      },
      {
        period: "Tahap 4 • Rencana",
        title: "Pemasangan & Uji Laboratorium Berkala",
        description:
          "Pelatihan guru dan penjaga sekolah untuk membersihkan lapisan atas pasir secara mandiri.",
        status: "rencana",
      },
    ],
    allocation: [
      {
        label: "Konstruksi Bak Biosand & Media Pasir",
        percent: 50,
        description: "Pembuatan 6 bak beton, pasir berlapis, kerikil saring, dan pipa distribusi.",
        barClass: "bg-orange-500",
      },
      {
        label: "Uji Kualitas Air & Alat Tes Mandiri",
        percent: 20,
        description: "Pengujian laboratorium lokal sebelum dan sesudah filtrasi.",
        barClass: "bg-neutral-900",
      },
      {
        label: "Pelatihan Perawatan Komite Sekolah",
        percent: 20,
        description: "Pendampingan teknis warga dan penyediaan buku panduan bergambar.",
        barClass: "bg-yellow-500",
      },
      {
        label: "Logistik Lapangan Sumba Timur",
        percent: 10,
        description: "Pengiriman material ke tiga sekolah dasar di wilayah pelosok.",
        barClass: "bg-green-500",
      },
    ],
    faqs: [
      {
        q: "Apakah filter biosand butuh listrik atau penggantian katrid mahal?",
        a: "Tidak sama sekali. Lapisan biologis alami bekerja secara gravitasi dan perawatannya cukup mencuci lapisan pasir atas.",
      },
      {
        q: "Berapa banyak air bersih yang dihasilkan per hari?",
        a: "Satu unit menghasilkan 120–160 liter air layak saring per hari, cukup untuk kebutuhan minum dan cuci tangan siswa.",
      },
      {
        q: "Bagaimana jika target dana tercapai sebelum batas waktu?",
        a: "Pembangunan batch pertama di dua sekolah langsung dimulai sambil menyelesaikan unit sisanya.",
      },
      {
        q: "Apakah pendukung mendapatkan laporan perkembangan?",
        a: "Ya, laporan foto pemasangan dan hasil tes kejernihan air dikirimkan kepada seluruh kontributor.",
      },
    ],
    updates: [
      {
        date: "Progres Dana",
        title: "61% dana terkumpul, 3 unit pertama siap dibangun",
        body: "Berkat dukungan 29 kontributor, material pasir saring dan semen untuk sekolah pertama mulai disiapkan.",
      },
      {
        date: "Dukungan Komunitas",
        title: "Lolos validasi petisi dalam 10 hari",
        body: "Antusiasme publik mendorong proyek ini cepat beralih ke tahap penggalangan dana.",
      },
    ],
    creator: {
      bio: "Inisiatif sanitasi dan air bersih berbasis masyarakat di Sumba Timur yang bermitra dengan sekolah dasar desa rawan kekeringan.",
      joinedLabel: "Inovator Terverifikasi • Sumba Timur",
      verified: true,
      badgeLabel: "Akses Air Bersih",
      completedCount: 2,
    },
  },
  "koperasi-digital-penenun-lokal": {
    highlights: [
      { value: "100%", label: "Target pendanaan tuntas" },
      { value: "35 Penenun", label: "Anggota aktif terdaftar" },
      { value: "+28%", label: "Rata-rata margin pengrajin" },
    ],
    roadmap: [
      {
        period: "Tahap 1 • Selesai",
        title: "Pemetaan Motif & Pencatatan Harga Adil",
        description:
          "Dokumentasi teknik pewarnaan alam, lama tenun, dan struktur biaya benang di Sikka.",
        status: "selesai",
      },
      {
        period: "Tahap 2 • Selesai",
        title: "Validasi Petisi Komunitas (34 Suara)",
        description:
          "Dukungan penuh pecinta wastra nusantara membuka jalan menuju penggalangan dana.",
        status: "selesai",
      },
      {
        period: "Tahap 3 • Selesai",
        title: "Pendanaan Terpenuhi 100% (54 Pendukung)",
        description:
          "Seluruh target Rp 15 juta terkumpul untuk pengembangan aplikasi kasir koperasi dan katalog.",
        status: "selesai",
      },
      {
        period: "Tahap 4 • Berjalan",
        title: "Operasional Katalog & Pengiriman",
        description:
          "35 penenun aktif mencatat stok dan menerima pesanan langsung tanpa rantai tengkulak panjang.",
        status: "berjalan",
      },
    ],
    allocation: [
      {
        label: "Aplikasi Kasir Koperasi & Katalog Web",
        percent: 40,
        description: "Sistem pencatatan stok offline-first dan halaman cerita tiap kain tenun.",
        barClass: "bg-orange-500",
      },
      {
        label: "Studio Foto Motif & Pengarsipan Digital",
        percent: 25,
        description: "Pemotretan detail motif ikat beserta nama penenun pembuatnya.",
        barClass: "bg-neutral-900",
      },
      {
        label: "Pelatihan Pencatatan Digital Penenun",
        percent: 25,
        description: "Pendampingan ibu-ibu penenun menginput kode motif dan pembayaran.",
        barClass: "bg-yellow-500",
      },
      {
        label: "Pengiriman Apresiasi Pendukung",
        percent: 10,
        description: "Produksi dan pengiriman syal serta kartu pos motif tenun ikat.",
        barClass: "bg-green-500",
      },
    ],
    faqs: [
      {
        q: "Apakah masih bisa membeli produk koperasi setelah terdanai?",
        a: "Ya, target kampanye sudah tercapai 100% dan katalog koperasi kini beroperasi penuh.",
      },
      {
        q: "Bagaimana pembagian hasil penjualan kepada penenun?",
        a: "85% harga jual diterima langsung oleh penenun, 15% dialokasikan untuk kas koperasi dan pengadaan benang pewarna alam.",
      },
      {
        q: "Mengapa aplikasi dibuat bisa dipakai tanpa internet stabil?",
        a: "Banyak dusun di perbukitan Sikka memiliki sinyal terbatas, sehingga transaksi dicatat lokal lalu sinkron otomatis.",
      },
    ],
    updates: [
      {
        date: "Realisasi Dampak",
        title: "100% Terdanai, aplikasi koperasi resmi berjalan",
        body: "Sebanyak 112 lembar kain dan syal tenun ikat telah tercatat dalam sistem inventaris digital koperasi.",
      },
      {
        date: "Pengiriman Reward",
        title: "Batch perdana kartu pos & syal dikirim ke 54 pendukung",
        body: "Terima kasih atas solidaritas seluruh kontributor yang mewujudkan kemandirian ekonomi penenun Flores.",
      },
    ],
    creator: {
      bio: "Koperasi kolektif perempuan penenun di Kabupaten Sikka yang menjaga kelestarian tenun pewarna alam sekaligus memastikan harga jual yang adil.",
      joinedLabel: "Inovator Terverifikasi • Flores",
      verified: true,
      badgeLabel: "Terdanai 100%",
      completedCount: 4,
    },
  },
  "bank-benih-padi-tahan-kering": {
    highlights: [
      { value: "12 Varietas", label: "Benih padi gogo lokal" },
      { value: "140 Petani", label: "Penerima pinjaman benih" },
      { value: "3 Lumbung", label: "Titik simpan komunitas" },
    ],
    roadmap: [
      {
        period: "Tahap 1 • Selesai",
        title: "Inventarisasi Varietas Padi Tahan Kering",
        description:
          "Pengumpulan benih warisan petani lahan tadah hujan di wilayah karst Gunungkidul.",
        status: "selesai",
      },
      {
        period: "Tahap 2 • Berjalan",
        title: "Penggalangan Suara Petisi Petani",
        description:
          "Validasi kebutuhan lumbung benih otonom sebelum musim tanam berikutnya dimulai.",
        status: "berjalan",
      },
      {
        period: "Tahap 3 • Rencana",
        title: "Pembangunan Wadah Kedap Lembap",
        description:
          "Pengadaan silo simpan berpenyerap kelembapan dan pencatatan daya tumbuh benih.",
        status: "rencana",
      },
      {
        period: "Tahap 4 • Rencana",
        title: "Skema Pinjam-Kembalikan Pascapanen",
        description:
          "Petani meminjam 5 kg benih saat tanam dan mengembalikan 6 kg benih terbaik usai panen.",
        status: "rencana",
      },
    ],
    allocation: [
      {
        label: "Wadah Simpan Kedap Udara & Higrometer",
        percent: 40,
        description: "Menjaga daya kecambah benih di atas 85% hingga musim tanam berikutnya.",
        barClass: "bg-orange-500",
      },
      {
        label: "Perbanyakan Benih Induk Petani",
        percent: 30,
        description: "Pembelian gabah benih awal dari petani penangkar lokal.",
        barClass: "bg-neutral-900",
      },
      {
        label: "Buku Katalog & Pelatihan Seleksi Benih",
        percent: 20,
        description: "Dokumentasi umur tanam, kebutuhan air, dan ketahanan hama tiap varietas.",
        barClass: "bg-yellow-500",
      },
      {
        label: "Pengawasan Mutu Lumbung",
        percent: 10,
        description: "Uji daya tumbuh berkala setiap 2 bulan bersama penyuluh.",
        barClass: "bg-green-500",
      },
    ],
    faqs: [
      {
        q: "Apa bedanya bank benih komunitas dengan beli benih toko?",
        a: "Benih toko umumnya butuh pengairan intensif dan tidak bisa ditanam ulang, sedangkan benih lokal beradaptasi baik di tanah kering karst.",
      },
      {
        q: "Apakah petani harus membayar sewa lumbung?",
        a: "Tidak. Sistemnya berbasis solidaritas pinjam-kembalikan benih pascapanen sehingga persediaan terus bertumbuh.",
      },
      {
        q: "Kapan target petisi ini terpenuhi?",
        a: "Saat ini 78 dari 100 suara sudah tercapai. Tinggal 22 dukungan lagi untuk membuka penggalangan dana.",
      },
    ],
    updates: [
      {
        date: "Kemajuan Petisi",
        title: "78% suara validasi sudah terkumpul",
        body: "Dua kelompok tani di Tepus dan Girisubo resmi bergabung dalam daftar pengelola lumbung pertama.",
      },
    ],
    creator: {
      bio: "Paguyuban petani muda dan peneliti agronomi Gunungkidul yang menjaga kedaulatan benih tahan kekeringan.",
      joinedLabel: "Inovator Terverifikasi • DIY",
      verified: true,
      badgeLabel: "Ketahanan Pangan",
      completedCount: 1,
    },
  },
  "dompet-kas-digital-pasar-rakyat": {
    highlights: [
      { value: "QRIS 0%", label: "Rekap transaksi otomatis" },
      { value: "200 Lapak", label: "Target pedagang pasar" },
      { value: "Harian", label: "Laporan arus kas mudah" },
    ],
    roadmap: [
      {
        period: "Tahap 1 • Selesai",
        title: "Wawancara Pedagang Pasar Tradisional",
        description:
          "Memetakan kendala pedagang kecil mencatat utang-piutang pelanggan dan omzet harian.",
        status: "selesai",
      },
      {
        period: "Tahap 2 • Berjalan",
        title: "Petisi Dukungan Digitalisasi Pasar",
        description:
          "Mengumpulkan 80 dukungan publik agar koperasi pasar siap mengadopsi pembukuan sederhana.",
        status: "berjalan",
      },
      {
        period: "Tahap 3 • Rencana",
        title: "Pengembangan Aplikasi Suara & Nota WhatsApp",
        description:
          "Input pemasukan lewat perintah suara Bahasa Indonesia & daerah serta kirim struk instan.",
        status: "rencana",
      },
      {
        period: "Tahap 4 • Rencana",
        title: "Akses Kredit Mikro Berbasis Riwayat Kas",
        description:
          "Menyediakan laporan arus kas rapi agar pedagang terhindar dari pinjaman berbunga mencekik.",
        status: "rencana",
      },
    ],
    allocation: [
      {
        label: "Pengembangan Aplikasi Ringan Android",
        percent: 45,
        description: "Pencatatan suara-ke-angka dan mode hemat kuota untuk ponsel spesifikasi rendah.",
        barClass: "bg-orange-500",
      },
      {
        label: "Pendampingan Lapak Pasar",
        percent: 30,
        description: "Duta muda pasar membantu pedagang memakai pencatatan selama 30 hari pertama.",
        barClass: "bg-neutral-900",
      },
      {
        label: "Materi Edukasi & Papan QR Lapak",
        percent: 15,
        description: "Pencetakan papan akrilik dan panduan visual tanpa istilah teknis rumit.",
        barClass: "bg-yellow-500",
      },
      {
        label: "Server & Cadangan Data Terenkripsi",
        percent: 10,
        description: "Sinkronisasi aman agar catatan kas tidak hilang saat ganti ponsel.",
        barClass: "bg-green-500",
      },
    ],
    faqs: [
      {
        q: "Apakah pedagang lansia tetap mudah menggunakannya?",
        a: "Aplikasi memiliki tombol besar, kontras tinggi, serta input suara sehingga tidak wajib mengetik cepat di tengah ramainya pasar.",
      },
      {
        q: "Apakah menggantikan uang tunai?",
        a: "Tidak. Transaksi tunai maupun non-tunai tetap tercatat rapi dalam satu buku kas harian.",
      },
    ],
    updates: [
      {
        date: "Survei Lapangan",
        title: "54 dari 80 dukungan petisi telah masuk",
        body: "Pengurus Pasar Terong di Makassar menyatakan minat memfasilitasi pelatihan pedagang blok sayur dan ikan.",
      },
    ],
    creator: {
      bio: "Tim pengembang teknologi inklusif dari Makassar yang merancang alat bantu keuangan mikro ramah pedagang pasar rakyat.",
      joinedLabel: "Inovator Terverifikasi • Makassar",
      verified: true,
      badgeLabel: "Ekonomi Rakyat",
      completedCount: 1,
    },
  },
  "deteksi-tautan-phishing-lansia": {
    highlights: [
      { value: "1 Klik", label: "Periksa tautan & file APK" },
      { value: "Otomatis", label: "Peringatan suara bahasa awam" },
      { value: "5.000+", label: "Basis pola penipuan lokal" },
    ],
    roadmap: [
      {
        period: "Tahap 1 • Selesai",
        title: "Klasifikasi Modus Penipuan Pesan Instan",
        description:
          "Pengumpulan pola tautan undangan palsu, kurir paket, dan berkas APK berbahaya di Indonesia.",
        status: "selesai",
      },
      {
        period: "Tahap 2 • Berjalan",
        title: "Pengumpulan Suara Validasi Warga",
        description:
          "Membuktikan kebutuhan pelindung digital khusus orang tua dan lansia pengguna ponsel.",
        status: "berjalan",
      },
      {
        period: "Tahap 3 • Rencana",
        title: "Rilis Bot Periksa Tautan & Mode Lansia",
        description:
          "Layanan periksa pesan mencurigakan lengkap dengan peringatan suara lantang sebelum klik.",
        status: "rencana",
      },
      {
        period: "Tahap 4 • Rencana",
        title: "Lokakarya Keamanan Digital Komunitas RT",
        description:
          "Kelas praktik langsung bersama keluarga dan karang taruna di 15 kelurahan.",
        status: "rencana",
      },
    ],
    allocation: [
      {
        label: "Mesin Pemindai Tautan & Basis Data Penipuan",
        percent: 45,
        description: "Pembaruan harian domain palsu dan tanda tangan file berbahaya.",
        barClass: "bg-orange-500",
      },
      {
        label: "Antarmuka Ramah Lansia & Peringatan Suara",
        percent: 25,
        description: "Uji kegunaan bersama warga usia 55+ tahun untuk memastikan teks terbaca jelas.",
        barClass: "bg-neutral-900",
      },
      {
        label: "Workshop Kelurahan & Panduan Cetak",
        percent: 20,
        description: "Buku saku huruf besar untuk keluarga dan kelompok pengajian/PKK.",
        barClass: "bg-yellow-500",
      },
      {
        label: "Infrastruktur Server & Moderasi Laporan",
        percent: 10,
        description: "Pemeliharaan layanan gratis selama 12 bulan.",
        barClass: "bg-green-500",
      },
    ],
    faqs: [
      {
        q: "Apakah aplikasi ini membaca pesan pribadi pengguna?",
        a: "Tidak. Pengguna cukup menempel tautan atau meneruskan pesan mencurigakan untuk diperiksa secara terpisah.",
      },
      {
        q: "Mengapa difokuskan untuk lansia?",
        a: "Banyak modus penipuan kurir dan perbankan menargetkan orang tua yang jarang mendapat peringatan dalam bahasa sederhana.",
      },
    ],
    updates: [
      {
        date: "Progres Petisi",
        title: "66 dari 75 suara tervalidasi, tinggal 9 lagi",
        body: "Banyak keluarga membagikan kembali kisah orang tua mereka yang nyaris tertipu file APK undangan.",
      },
    ],
    creator: {
      bio: "Komunitas relawan literasi siber keluarga di Surabaya yang fokus melindungi kelompok rentan dari penipuan perbankan daring.",
      joinedLabel: "Inovator Terverifikasi • Surabaya",
      verified: true,
      badgeLabel: "Ruang Digital Aman",
      completedCount: 2,
    },
  },
  "biogas-komunal-peternak-susu": {
    highlights: [
      { value: "75%", label: "Target dana terkumpul" },
      { value: "18 KK", label: "Rumah menerima gas bersih" },
      { value: "44 Orang", label: "Pendukung aktif" },
    ],
    roadmap: [
      {
        period: "Tahap 1 • Selesai",
        title: "Desain Biodigester & Pemetaan Kandang",
        description:
          "Pengukuran debit kotoran sapi dari 32 ekor sapi perah di Boyolali.",
        status: "selesai",
      },
      {
        period: "Tahap 2 • Selesai",
        title: "Lolos Petisi Publik (62 Suara)",
        description:
          "Melewati target 50 tanda tangan warga untuk mengubah limbah ternak menjadi energi bersih.",
        status: "selesai",
      },
      {
        period: "Tahap 3 • Berjalan",
        title: "Penggalangan Dana Konstruksi Reaktor",
        description:
          "Terkumpul Rp 22,4 juta dari target Rp 30 juta untuk kubah digester dan jaringan pipa kompor.",
        status: "berjalan",
      },
      {
        period: "Tahap 4 • Rencana",
        title: "Distribusi Gas & Pupuk Organik Padat",
        description:
          "Penyaluran gas memasak ke 18 rumah peternak serta pengolahan ampas menjadi pupuk kebun.",
        status: "rencana",
      },
    ],
    allocation: [
      {
        label: "Kubah Biodigester Kapasitas 24 m³",
        percent: 50,
        description: "Pembangunan bak penampung kedap gas dan pengaduk harian.",
        barClass: "bg-orange-500",
      },
      {
        label: "Jaringan Pipa & Kompor Biogas 18 KK",
        percent: 25,
        description: "Pemasangan jalur pipa aman beserta pengukur tekanan gas.",
        barClass: "bg-neutral-900",
      },
      {
        label: "Unit Pengolah Pupuk Organik Cair",
        percent: 15,
        description: "Pengemasan bioslurry menjadi pupuk bernilai jual bagi koperasi.",
        barClass: "bg-yellow-500",
      },
      {
        label: "Pelatihan Keselamatan & Maintenance",
        percent: 10,
        description: "Pelatihan inspeksi kebocoran berkala bagi kader desa.",
        barClass: "bg-green-500",
      },
    ],
    faqs: [
      {
        q: "Apakah gas dari kotoran sapi berbau saat dipakai memasak?",
        a: "Tidak. Setelah melewati filter desulfurisasi sederhana, nyala api biogas berwarna biru bersih dan tidak berbau.",
      },
      {
        q: "Berapa penghematan keluarga peternak setiap bulan?",
        a: "Setiap keluarga menghemat sekitar Rp 120.000–Rp 160.000 per bulan dari pengurangan belanja tabung gas.",
      },
    ],
    updates: [
      {
        date: "Progres Pendanaan",
        title: "Tembus 75% target, penggalian titik digester dijadwalkan",
        body: "Material bata dan pipa saluran utama siap dipesan begitu 25% sisa dana terpenuhi.",
      },
    ],
    creator: {
      bio: "Kelompok peternak sapi perah dan teknisi energi desa di Boyolali yang mengubah limbah kandang menjadi energi terbarukan.",
      joinedLabel: "Inovator Terverifikasi • Boyolali",
      verified: true,
      badgeLabel: "Lolos Petisi",
      completedCount: 2,
    },
  },
  "klinik-keamanan-siber-koperasi": {
    highlights: [
      { value: "74%", label: "Target dana tercapai" },
      { value: "40 Koperasi", label: "Target audit & pemulihan" },
      { value: "31 Orang", label: "Pendukung aktif" },
    ],
    roadmap: [
      {
        period: "Tahap 1 • Selesai",
        title: "Audit Kebutuhan 12 Koperasi Simpan Pinjam",
        description:
          "Identifikasi celah kata sandi berulang dan pencadangan data akuntansi lokal.",
        status: "selesai",
      },
      {
        period: "Tahap 2 • Selesai",
        title: "Lolos Petisi Komunitas (55 Suara)",
        description:
          "Memvalidasi urgensi perlindungan data simpanan ribuan anggota koperasi.",
        status: "selesai",
      },
      {
        period: "Tahap 3 • Berjalan",
        title: "Pendanaan Klinik Audit & Backup Terenkripsi",
        description:
          "Menyediakan paket pengamanan sistem, autentikasi dua faktor, dan pelatihan operator.",
        status: "berjalan",
      },
      {
        period: "Tahap 4 • Rencana",
        title: "Sertifikasi Dasar Kesiapan Data Koperasi",
        description:
          "Pendampingan berkelanjutan serta simulasi pemulihan data apabila terjadi gangguan.",
        status: "rencana",
      },
    ],
    allocation: [
      {
        label: "Audit Sistem & Penerapan Autentikasi 2FA",
        percent: 40,
        description: "Pemeriksaan perangkat keras, jaringan lokal, dan kunci pengaman pengurus.",
        barClass: "bg-orange-500",
      },
      {
        label: "Perangkat Pencadangan Offline Terenkripsi",
        percent: 30,
        description: "Penyimpanan cadangan data otomatis harian bagi 40 koperasi kecil.",
        barClass: "bg-neutral-900",
      },
      {
        label: "Pelatihan Pengurus & Simulasi Insiden",
        percent: 20,
        description: "Latihan penanganan pembobolan akun dan pemulihan pembukuan.",
        barClass: "bg-yellow-500",
      },
      {
        label: "Buku Panduan Standar Keamanan Koperasi",
        percent: 10,
        description: "Modul terbuka berbahasa Indonesia yang mudah diterapkan.",
        barClass: "bg-green-500",
      },
    ],
    faqs: [
      {
        q: "Apakah klinik ini mengakses data saldo nasabah koperasi?",
        a: "Tidak. Pendampingan hanya memeriksa konfigurasi pengamanan dan melatih pengurus mengelola cadangan terenkripsi.",
      },
      {
        q: "Koperasi mana saja yang diprioritaskan?",
        a: "Koperasi simpan pinjam dan koperasi produksi di bawah 500 anggota yang belum memiliki staf TI khusus.",
      },
    ],
    updates: [
      {
        date: "Progres Dana",
        title: "Rp 14,8 juta terkumpul, 15 paket backup siap dikirim",
        body: "Koperasi pertama di Sleman dan Bantul telah menjadwalkan sesi audit minggu depan.",
      },
    ],
    creator: {
      bio: "Konsorsium pengembang perangkat lunak bebas dan pemerhati koperasi di Yogyakarta yang membangun standar perlindungan data rakyat.",
      joinedLabel: "Inovator Terverifikasi • Yogyakarta",
      verified: true,
      badgeLabel: "Lolos Petisi",
      completedCount: 2,
    },
  },
  "mikrohidro-mandiri-desa-adat": {
    highlights: [
      { value: "100%", label: "Target dana tercapai" },
      { value: "85 Rumah", label: "Terang listrik bersih 24 jam" },
      { value: "82 Orang", label: "Pendukung komunitas" },
    ],
    roadmap: [
      {
        period: "Tahap 1 • Selesai",
        title: "Pengukuran Debit Sungai & Desain Turbin",
        description:
          "Survei elevasi saluran irigasi desa untuk menghasilkan daya stabil 12 kW.",
        status: "selesai",
      },
      {
        period: "Tahap 2 • Selesai",
        title: "Lolos Petisi Publik (72 Suara)",
        description:
          "Dukungan warga membuka kampanye pengadaan turbin dan jaringan kabel dusun.",
        status: "selesai",
      },
      {
        period: "Tahap 3 • Selesai",
        title: "Terdanai Penuh Rp 40 Juta",
        description:
          "82 kontributor bersama warga bergotong royong menyelesaikan seluruh target dana.",
        status: "selesai",
      },
      {
        period: "Tahap 4 • Berjalan",
        title: "Pemasangan Turbin & Penerangan Rumah Adat",
        description:
          "Listrik bersih kini mengaliri 85 rumah warga, ruang belajar malam, dan penggilingan kopi desa.",
        status: "berjalan",
      },
    ],
    allocation: [
      {
        label: "Turbin Crossflow, Generator & Panel Kontrol",
        percent: 50,
        description: "Komponen pembangkit listrik tenaga air skala mikro dengan kontrol beban otomatis.",
        barClass: "bg-orange-500",
      },
      {
        label: "Jaringan Kabel & Tiang Distribusi Dusun",
        percent: 25,
        description: "Kabel standar keselamatan menjangkau 85 rumah warga.",
        barClass: "bg-neutral-900",
      },
      {
        label: "Konstruksi Bak Penenang & Pipa Pesat",
        percent: 15,
        description: "Pekerjaan sipil bergotong royong bersama warga setempat.",
        barClass: "bg-yellow-500",
      },
      {
        label: "Pelatihan Operator Desa & Suku Cadang",
        percent: 10,
        description: "Pemuda desa terlatih merawat turbin sehingga berkelanjutan.",
        barClass: "bg-green-500",
      },
    ],
    faqs: [
      {
        q: "Apakah pembangkit ini merusak aliran irigasi sawah?",
        a: "Tidak. Air yang memutar turbin dikembalikan seluruhnya ke saluran irigasi persawahan warga.",
      },
      {
        q: "Bagaimana biaya perawatannya dikelola?",
        a: "Warga menyepakati iuran listrik mikro yang jauh lebih murah daripada membeli bahan bakar genset.",
      },
    ],
    updates: [
      {
        date: "Operasional",
        title: "85 rumah dan balai belajar desa resmi menyala!",
        body: "Pengujian beban penuh berjalan stabil dan dua pemuda lokal telah tersertifikasi sebagai operator tetap.",
      },
    ],
    creator: {
      bio: "Perkumpulan insinyur desa dan tokoh masyarakat Toraja Utara yang membangun kemandirian energi listrik bersih berbasis sungai lokal.",
      joinedLabel: "Inovator Terverifikasi • Toraja",
      verified: true,
      badgeLabel: "Terdanai 100%",
      completedCount: 3,
    },
  },
};

export function getCampaignDetails(campaign, creatorProfile = null) {
  const mapped = CAMPAIGN_DETAILS_MAP[campaign?.slug];
  if (mapped) {
    const fundingPercent = getProgressPercent(
      campaign?.funding_raised,
      campaign?.funding_target
    );
    const dynamicHighlights = (mapped.highlights || []).map((item) => {
      const lbl = String(item.label || "").toLowerCase();
      if (lbl.includes("pendukung")) {
        return { ...item, value: `${campaign?.backer_count || 0} Orang` };
      }
      if (lbl.includes("target dana") && campaign?.stage !== "terdanai") {
        return { ...item, value: `${fundingPercent}%` };
      }
      return item;
    });

    return {
      ...mapped,
      highlights: dynamicHighlights,
      creator: {
        ...mapped.creator,
        bio: creatorProfile?.bio || mapped.creator.bio,
      },
    };
  }

  const meta = parseCampaignMeta(campaign?.story);
  const isPetition = campaign?.stage === "petisi";
  const isFunded = campaign?.stage === "terdanai";

  const customAllocation =
    Array.isArray(meta?.allocation) && meta.allocation.length > 0
      ? meta.allocation.map((item, idx) => {
          const palette = ALLOCATION_PALETTE[idx % ALLOCATION_PALETTE.length];
          return {
            label: item.label || `Pos Anggaran ${idx + 1}`,
            percent: Number(item.percent) || 0,
            description: item.description || "Alokasi kebutuhan proyek.",
            barClass: palette.barClass,
            colorHex: palette.colorHex,
          };
        })
      : null;

  const customRoadmap =
    Array.isArray(meta?.roadmap) && meta.roadmap.length > 0
      ? meta.roadmap.map((step, idx) => ({
          period:
            step.period ||
            `Bulan ${step.startMonth || idx + 1}${
              Number(step.durationMonths) > 1
                ? `–${Number(step.startMonth || idx + 1) + Number(step.durationMonths) - 1}`
                : ""
            }`,
          title: step.title || `Tahap ${idx + 1}`,
          description: step.description || "",
          startMonth: Number(step.startMonth) || idx + 1,
          durationMonths: Number(step.durationMonths) || 1,
          status:
            isFunded
              ? "selesai"
              : idx === 0
              ? "selesai"
              : !isPetition && idx === 1
              ? "berjalan"
              : isPetition && idx === 0
              ? "berjalan"
              : "rencana",
        }))
      : null;

  return {
    subCategoryLabel: meta?.subCategoryLabel || null,
    beneficiary: meta?.beneficiary || null,
    highlights: isPetition
      ? [
          {
            value: `${campaign?.signature_count || 0}/${campaign?.signature_target || 10}`,
            label: "Suara validasi petisi",
          },
          { value: campaign?.location || "Indonesia", label: "Lokasi dampak" },
          {
            value: meta?.subCategoryLabel || "Tahap 1",
            label: meta?.subCategoryLabel ? "Bidang inovasi" : "Menuju Urun Dana",
          },
        ]
      : [
          {
            value: `${campaign?.backer_count || 0} Orang`,
            label: "Pendukung aktif",
          },
          { value: campaign?.location || "Indonesia", label: "Lokasi dampak" },
          {
            value: isFunded ? "Terdanai" : "Aktif",
            label: "Status pendanaan",
          },
        ],
    roadmap: customRoadmap || [
      {
        period: "Bulan 1 • Selesai",
        title: "Perumusan Gagasan & Pemetaan Kebutuhan",
        description:
          "Identifikasi masalah komunitas dan penyusunan rencana implementasi di lapangan.",
        startMonth: 1,
        durationMonths: 1,
        status: "selesai",
      },
      {
        period: isPetition ? "Bulan 2 • Berjalan" : "Bulan 2 • Selesai",
        title: "Validasi Kebutuhan Publik (Petisi)",
        description: `Mengumpulkan ${campaign?.signature_target || 10} tanda tangan dukungan publik sebagai bukti urgensi proyek.`,
        startMonth: 2,
        durationMonths: 1,
        status: isPetition ? "berjalan" : "selesai",
      },
      {
        period: isFunded
          ? "Bulan 3–4 • Selesai"
          : isPetition
          ? "Bulan 3–4 • Rencana"
          : "Bulan 3–4 • Berjalan",
        title: "Penggalangan Urun Dana Komunitas",
        description:
          "Menghimpun dana gotong royong serta keterlibatan kontributor untuk realisasi solusi.",
        startMonth: 3,
        durationMonths: 2,
        status: isFunded ? "selesai" : isPetition ? "rencana" : "berjalan",
      },
      {
        period: isFunded ? "Bulan 5–6 • Berjalan" : "Bulan 5–6 • Rencana",
        title: "Implementasi & Laporan Dampak Terbuka",
        description:
          "Penyaluran solusi ke lokasi sasaran lengkap dengan dokumentasi dan laporan transparansi.",
        startMonth: 5,
        durationMonths: 2,
        status: isFunded ? "berjalan" : "rencana",
      },
    ],
    allocation: customAllocation || [
      {
        label: "Pengadaan Alat & Implementasi Inti",
        percent: 45,
        description: "Pembuatan prototipe, perangkat utama, dan instalasi langsung di lokasi dampak.",
        barClass: "bg-orange-500",
        colorHex: "#FF5E00",
      },
      {
        label: "Pendampingan Komunitas & Pelatihan",
        percent: 25,
        description: "Pelatihan warga penerima manfaat agar solusi dapat dirawat berkelanjutan.",
        barClass: "bg-neutral-900",
        colorHex: "#1D1D1D",
      },
      {
        label: "Distribusi, Logistik & Uji Lapangan",
        percent: 20,
        description: "Pengiriman material ke lapangan dan evaluasi kelayakan fungsi.",
        barClass: "bg-yellow-500",
        colorHex: "#FFBB05",
      },
      {
        label: "Pelaporan Dampak & Cadangan Operasional",
        percent: 10,
        description: "Dokumentasi publik dan dana cadangan pemeliharaan.",
        barClass: "bg-green-500",
        colorHex: "#16A34A",
      },
    ],
    faqs: [
      {
        q: "Bagaimana alur dukungan di Lentera bekerja?",
        a: "Setiap inisiatif melewati dua tahap berurutan: validasi publik lewat petisi terlebih dahulu, lalu otomatis terbuka ke tahap urun dana setelah kuota suara tercapai.",
      },
      {
        q: "Apakah progres kampanye tercatat secara real-time?",
        a: "Ya, setiap tanda tangan petisi dan kontribusi simulasi dana langsung tersimpan dan memperbarui status kampanye.",
      },
      {
        q: "Bagaimana cara membantu selain menyumbang dana?",
        a: "Anda dapat menandatangani petisi, membagikan tautan inovasi ini, atau memberi masukan konstruktif di tab Diskusi.",
      },
    ],
    updates: [
      {
        date: "Publikasi Inisiatif",
        title: "Kampanye aktif menerima dukungan komunitas",
        body: "Silakan tinjau rencana implementasi, beri masukan di tab Diskusi, atau bagikan inovasi ini ke jaringan Anda.",
      },
    ],
    creator: {
      bio:
        creatorProfile?.bio ||
        `Inovator penggerak solusi lokal di ${campaign?.location || "Indonesia"} yang berkolaborasi bersama komunitas melalui platform Lentera.`,
      joinedLabel: `Inovator Terverifikasi • ${campaign?.location || "Indonesia"}`,
      verified: true,
      badgeLabel: isFunded
        ? "Terdanai"
        : isPetition
        ? "Penggerak Petisi"
        : "Lolos Petisi",
      completedCount: 1,
    },
  };
}
