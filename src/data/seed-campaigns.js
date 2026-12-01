// Data fallback lokal agar aplikasi tetap berjalan mulus sebelum .env.local / Supabase terhubung.
// Isinya disamakan persis dengan supabase/seed.sql.
export const SEED_CAMPAIGNS = [
  {
    id: "seed-1",
    slug: "cold-storage-nelayan-lombok",
    creator_name: "Koperasi Pesisir Mandiri",
    title: "Cold Storage Tenaga Surya untuk Nelayan Pesisir Lombok",
    summary:
      "Mengurangi 40% hasil tangkapan terbuang dengan unit pendingin bertenaga surya yang terjangkau bagi kelompok nelayan kecil.",
    story:
      "Setiap hari, nelayan kecil di pesisir Lombok kehilangan hingga 40% nilai jual tangkapannya karena keterbatasan es dan pasokan listrik yang tidak stabil. Melalui prototipe kotak pendingin bertenaga panel surya berkapasitas 300 kg, ikan dapat bertahan segar hingga 72 jam tanpa bergantung pada genset solar yang mahal.\n\nDengan menandatangani petisi ini, Anda membuktikan adanya kebutuhan mendesak agar proyek ini dapat membuka tahap urun dana pengadaan 5 unit perdana bagi desa nelayan.",
    category: "ekonomi",
    location: "Lombok Tengah, NTB",
    image_url:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    stage: "petisi",
    signature_target: 10,
    signature_count: 9,
    funding_target: 35000000,
    funding_raised: 0,
    backer_count: 0,
    reward_tiers: [
      {
        name: "Pendukung",
        amount: 50000,
        perk: "Nama tercatat di papan kontributor desa & laporan dampak.",
      },
      {
        name: "Penggerak",
        amount: 250000,
        perk: "Paket olahan ikan asap UMKM pesisir + laporan dampak triwulan.",
      },
      {
        name: "Mitra Dampak",
        amount: 1000000,
        perk: "Sertifikat mitra & pelabelan khusus pada 1 unit pendingin surya.",
      },
    ],
    created_at: "2026-11-28T08:00:00.000Z",
  },
  {
    id: "seed-2",
    slug: "sensor-banjir-desa-berbasis-iot",
    creator_name: "Tim Siaga Lembah",
    title: "Sensor Peringatan Dini Banjir Berbasis IoT untuk Desa Rawan Luapan",
    summary:
      "Sistem pemantau tinggi muka air bertenaga baterai dan LoRa yang mengirim peringatan otomatis ke warga desa 45 menit lebih awal.",
    story:
      "Banjir bandang sering terjadi pada malam hari ketika warga desa sedang beristirahat. Tim Siaga Lembah merancang node sensor ultrasonik hemat daya dengan modul radio LoRa yang tetap berfungsi meski jaringan seluler terputus.\n\nDukungan petisi publik dibutuhkan untuk memvalidasi lokasi pemasangan di 3 titik hulu sungai sebelum penggalangan dana perakitan perangkat dibuka.",
    category: "iklim",
    location: "Garut, Jawa Barat",
    image_url:
      "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=80",
    stage: "petisi",
    signature_target: 100,
    signature_count: 64,
    funding_target: 24000000,
    funding_raised: 0,
    backer_count: 0,
    reward_tiers: [
      {
        name: "Pendukung",
        amount: 50000,
        perk: "Akses dasbor publik pemantauan tinggi muka air desa.",
      },
      {
        name: "Penggerak",
        amount: 250000,
        perk: "Dokumentasi skema open-hardware + laporan uji lapangan.",
      },
      {
        name: "Mitra Dampak",
        amount: 1000000,
        perk: "Mensponsori penuh 1 titik sensor hulu lengkap dengan sirine desa.",
      },
    ],
    created_at: "2026-11-27T08:00:00.000Z",
  },
  {
    id: "seed-3",
    slug: "verifikasi-umkm-anti-penipuan",
    creator_name: "Forum Aman Digital Nusantara",
    title: "Lencana Verifikasi Identitas UMKM Anti-Penipuan Transaksi Online",
    summary:
      "Portal verifikasi ringan berbasis tanda tangan digital untuk melindungi pembeli dan pedagang kecil dari akun toko palsu.",
    story:
      "Banyak pelaku UMKM lokal kehilangan kepercayaan pembeli karena maraknya akun tiruan yang mencatut nama toko mereka di media sosial dan aplikasi pesan instan.\n\nInisiatif ini membangun sistem verifikasi sederhana dengan QR unik yang terhubung pada identitas usaha tervalidasi komunitas, sehingga transaksi digital menjadi lebih aman dan akuntabel.",
    category: "digital",
    location: "Bandung, Jawa Barat",
    image_url:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    stage: "petisi",
    signature_target: 80,
    signature_count: 42,
    funding_target: 18000000,
    funding_raised: 0,
    backer_count: 0,
    reward_tiers: [
      {
        name: "Pendukung",
        amount: 50000,
        perk: "Akses awal direktori UMKM terverifikasi & laporan keamanan.",
      },
      {
        name: "Penggerak",
        amount: 250000,
        perk: "Slot pendampingan keamanan digital untuk 2 UMKM binaan.",
      },
      {
        name: "Mitra Dampak",
        amount: 1000000,
        perk: "Sponsor infrastruktur verifikasi gratis bagi 50 pedagang pasar.",
      },
    ],
    created_at: "2026-11-26T08:00:00.000Z",
  },
  {
    id: "seed-4",
    slug: "kemasan-rumput-laut-umkm-bali",
    creator_name: "Sagara BioPack",
    title: "Kemasan Ramah Lingkungan Berbasis Rumput Laut untuk UMKM Kuliner",
    summary:
      "Menggantikan plastik sekali pakai pada usaha kuliner lokal dengan film kemasan berbahan rumput laut petani Nusa Penida.",
    story:
      "Sampah plastik kemasan makanan masih menjadi beban utama di wilayah pariwisata dan pesisir. Sagara BioPack telah lolos tahap petisi publik dan kini menggalang dana untuk membeli mesin pengering skala UMKM.\n\nSetiap kontribusi langsung membantu petani rumput laut memperoleh nilai tambah ekonomi sekaligus menekan limbah plastik sekali pakai.",
    category: "iklim",
    location: "Klungkung, Bali",
    image_url:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
    stage: "urun_dana",
    signature_target: 50,
    signature_count: 58,
    funding_target: 25000000,
    funding_raised: 18500000,
    backer_count: 37,
    reward_tiers: [
      {
        name: "Pendukung",
        amount: 50000,
        perk: "Ucapan terima kasih digital + sampel kemasan bio-plastik.",
      },
      {
        name: "Penggerak",
        amount: 250000,
        perk: "100 lembar kemasan ramah lingkungan edisi perdana.",
      },
      {
        name: "Mitra Dampak",
        amount: 1000000,
        perk: "Suplai kemasan 1 bulan untuk 1 mitra UMKM pilihan.",
      },
    ],
    created_at: "2026-11-25T08:00:00.000Z",
  },
  {
    id: "seed-5",
    slug: "filter-air-bersih-desa-ntt",
    creator_name: "Mata Air Sabana",
    title: "Unit Filtrasi Air Bersih Berbasis Biosand untuk Sekolah Desa",
    summary:
      "Menyediakan air minum layak konsumsi bagi 420 siswa sekolah dasar di daerah kering dengan teknologi filtrasi pasir biologis.",
    story:
      "Di musim kemarau panjang, warga dan siswa harus berjalan jauh untuk memperoleh air bersih yang sering kali masih keruh. Filter biosand berbahan lokal mampu menyaring bakteri dan sedimen hingga 95% tanpa listrik maupun bahan kimia.\n\nSetelah melewati validasi petisi dengan dukungan luas, kami kini membuka urun dana untuk membangun 6 instalasi filter di tiga sekolah.",
    category: "iklim",
    location: "Sumba Timur, NTT",
    image_url:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    stage: "urun_dana",
    signature_target: 40,
    signature_count: 47,
    funding_target: 20000000,
    funding_raised: 12200000,
    backer_count: 29,
    reward_tiers: [
      {
        name: "Pendukung",
        amount: 50000,
        perk: "Laporan kualitas air berkala & foto instalasi sekolah.",
      },
      {
        name: "Penggerak",
        amount: 250000,
        perk: "Kaos kampanye air bersih + dokumentasi kegiatan desa.",
      },
      {
        name: "Mitra Dampak",
        amount: 1000000,
        perk: "Mensponsori pembangunan 1 unit filter untuk 1 ruang kelas.",
      },
    ],
    created_at: "2026-11-24T08:00:00.000Z",
  },
  {
    id: "seed-6",
    slug: "koperasi-digital-penenun-lokal",
    creator_name: "Tenun Lestari Kolektif",
    title: "Platform Pencatatan & Pemasaran Kolektif Penenun Tradisional",
    summary:
      "Membantu kelompok penenun perempuan mencatat stok, menentukan harga adil, dan menjangkau pembeli langsung tanpa tengkulak.",
    story:
      "Selama ini penenun tradisional sering menerima harga rendah karena rantai distribusi yang panjang serta minimnya pencatatan digital. Melalui Lentera, kampanye ini berhasil mengumpulkan validasi komunitas dan mencapai 100% target dana.\n\nSaat ini aplikasi kasir koperasi dan katalog digital telah mulai digunakan oleh 35 penenun aktif.",
    category: "ekonomi",
    location: "Sikka, Flores",
    image_url:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1200&q=80",
    stage: "terdanai",
    signature_target: 30,
    signature_count: 34,
    funding_target: 15000000,
    funding_raised: 15000000,
    backer_count: 54,
    reward_tiers: [
      {
        name: "Pendukung",
        amount: 50000,
        perk: "Kartu pos motif tenun ikat + laporan transparansi dana.",
      },
      {
        name: "Penggerak",
        amount: 250000,
        perk: "Syal tenun pewarna alam buatan anggota koperasi.",
      },
      {
        name: "Mitra Dampak",
        amount: 1000000,
        perk: "Kain tenun eksklusif + sesi cerita bersama pengrajin.",
      },
    ],
    created_at: "2026-11-23T08:00:00.000Z",
  },
];
