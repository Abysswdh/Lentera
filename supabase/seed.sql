-- ============================================================================
-- Lentera — Seed Data (6 Kampanye Ketahanan Indonesia)
-- Jalankan setelah supabase/schema.sql selesai dijalankan.
-- Kampanye #1 sengaja dibuat 9/10 tanda tangan untuk demo transisi otomatis!
-- ============================================================================

insert into public.campaigns (
  slug,
  creator_name,
  title,
  summary,
  story,
  category,
  location,
  image_url,
  stage,
  signature_target,
  signature_count,
  funding_target,
  funding_raised,
  backer_count,
  reward_tiers
)
values
  (
    'cold-storage-nelayan-lombok',
    'Koperasi Pesisir Mandiri',
    'Cold Storage Tenaga Surya untuk Nelayan Pesisir Lombok',
    'Mengurangi 40% hasil tangkapan terbuang dengan unit pendingin bertenaga surya yang terjangkau bagi kelompok nelayan kecil.',
    'Setiap hari, nelayan kecil di pesisir Lombok kehilangan hingga 40% nilai jual tangkapannya karena keterbatasan es dan pasokan listrik yang tidak stabil. Melalui prototipe kotak pendingin bertenaga panel surya berkapasitas 300 kg, ikan dapat bertahan segar hingga 72 jam tanpa bergantung pada genset solar yang mahal.\n\nDengan menandatangani petisi ini, Anda membuktikan adanya kebutuhan mendesak agar proyek ini dapat membuka tahap urun dana pengadaan 5 unit perdana bagi desa nelayan.',
    'ekonomi',
    'Lombok Tengah, NTB',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    'petisi',
    10,
    9,
    35000000,
    0,
    0,
    '[
      {"name": "Pendukung", "amount": 50000, "perk": "Nama tercatat di papan kontributor desa & laporan dampak."},
      {"name": "Penggerak", "amount": 250000, "perk": "Paket olahan ikan asap UMKM pesisir + laporan dampak triwulan."},
      {"name": "Mitra Dampak", "amount": 1000000, "perk": "Sertifikat mitra & pelabelan khusus pada 1 unit pendingin surya."}
    ]'::jsonb
  ),
  (
    'sensor-banjir-desa-berbasis-iot',
    'Tim Siaga Lembah',
    'Sensor Peringatan Dini Banjir Berbasis IoT untuk Desa Rawan Luapan',
    'Sistem pemantau tinggi muka air bertenaga baterai dan LoRa yang mengirim peringatan otomatis ke warga desa 45 menit lebih awal.',
    'Banjir bandang sering terjadi pada malam hari ketika warga desa sedang beristirahat. Tim Siaga Lembah merancang node sensor ultrasonik hemat daya dengan modul radio LoRa yang tetap berfungsi meski jaringan seluler terputus.\n\nDukungan petisi publik dibutuhkan untuk memvalidasi lokasi pemasangan di 3 titik hulu sungai sebelum penggalangan dana perakitan perangkat dibuka.',
    'iklim',
    'Garut, Jawa Barat',
    'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=80',
    'petisi',
    100,
    64,
    24000000,
    0,
    0,
    '[
      {"name": "Pendukung", "amount": 50000, "perk": "Akses dasbor publik pemantauan tinggi muka air desa."},
      {"name": "Penggerak", "amount": 250000, "perk": "Dokumentasi skema open-hardware + laporan uji lapangan."},
      {"name": "Mitra Dampak", "amount": 1000000, "perk": "Mensponsori penuh 1 titik sensor hulu lengkap dengan sirine desa."}
    ]'::jsonb
  ),
  (
    'verifikasi-umkm-anti-penipuan',
    'Forum Aman Digital Nusantara',
    'Lencana Verifikasi Identitas UMKM Anti-Penipuan Transaksi Online',
    'Portal verifikasi ringan berbasis tanda tangan digital untuk melindungi pembeli dan pedagang kecil dari akun toko palsu.',
    'Banyak pelaku UMKM lokal kehilangan kepercayaan pembeli karena maraknya akun tiruan yang mencatut nama toko mereka di media sosial dan aplikasi pesan instan.\n\nInisiatif ini membangun sistem verifikasi sederhana dengan QR unik yang terhubung pada identitas usaha tervalidasi komunitas, sehingga transaksi digital menjadi lebih aman dan akuntabel.',
    'digital',
    'Bandung, Jawa Barat',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
    'petisi',
    80,
    42,
    18000000,
    0,
    0,
    '[
      {"name": "Pendukung", "amount": 50000, "perk": "Akses awal direktori UMKM terverifikasi & laporan keamanan."},
      {"name": "Penggerak", "amount": 250000, "perk": "Slot pendampingan keamanan digital untuk 2 UMKM binaan."},
      {"name": "Mitra Dampak", "amount": 1000000, "perk": "Sponsor infrastruktur verifikasi gratis bagi 50 pedagang pasar."}
    ]'::jsonb
  ),
  (
    'kemasan-rumput-laut-umkm-bali',
    'Sagara BioPack',
    'Kemasan Ramah Lingkungan Berbasis Rumput Laut untuk UMKM Kuliner',
    'Menggantikan plastik sekali pakai pada usaha kuliner lokal dengan film kemasan berbahan rumput laut petani Nusa Penida.',
    'Sampah plastik kemasan makanan masih menjadi beban utama di wilayah pariwisata dan pesisir. Sagara BioPack telah lolos tahap petisi publik dan kini menggalang dana untuk membeli mesin pengering skala UMKM.\n\nSetiap kontribusi langsung membantu petani rumput laut memperoleh nilai tambah ekonomi sekaligus menekan limbah plastik sekali pakai.',
    'iklim',
    'Klungkung, Bali',
    'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    'urun_dana',
    50,
    58,
    25000000,
    18500000,
    37,
    '[
      {"name": "Pendukung", "amount": 50000, "perk": "Ucapan terima kasih digital + sampel kemasan bio-plastik."},
      {"name": "Penggerak", "amount": 250000, "perk": "100 lembar kemasan ramah lingkungan edisi perdana."},
      {"name": "Mitra Dampak", "amount": 1000000, "perk": "Suplai kemasan 1 bulan untuk 1 mitra UMKM pilihan."}
    ]'::jsonb
  ),
  (
    'filter-air-bersih-desa-ntt',
    'Mata Air Sabana',
    'Unit Filtrasi Air Bersih Berbasis Biosand untuk Sekolah Desa',
    'Menyediakan air minum layak konsumsi bagi 420 siswa sekolah dasar di daerah kering dengan teknologi filtrasi pasir biologis.',
    'Di musim kemarau panjang, warga dan siswa harus berjalan jauh untuk memperoleh air bersih yang sering kali masih keruh. Filter biosand berbahan lokal mampu menyaring bakteri dan sedimen hingga 95% tanpa listrik maupun bahan kimia.\n\nSetelah melewati validasi petisi dengan dukungan luas, kami kini membuka urun dana untuk membangun 6 instalasi filter di tiga sekolah.',
    'iklim',
    'Sumba Timur, NTT',
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    'urun_dana',
    40,
    47,
    20000000,
    12200000,
    29,
    '[
      {"name": "Pendukung", "amount": 50000, "perk": "Laporan kualitas air berkala & foto instalasi sekolah."},
      {"name": "Penggerak", "amount": 250000, "perk": "Kaos kampanye air bersih + dokumentasi kegiatan desa."},
      {"name": "Mitra Dampak", "amount": 1000000, "perk": "Mensponsori pembangunan 1 unit filter untuk 1 ruang kelas."}
    ]'::jsonb
  ),
  (
    'koperasi-digital-penenun-lokal',
    'Tenun Lestari Kolektif',
    'Platform Pencatatan & Pemasaran Kolektif Penenun Tradisional',
    'Membantu kelompok penenun perempuan mencatat stok, menentukan harga adil, dan menjangkau pembeli langsung tanpa tengkulak.',
    'Selama ini penenun tradisional sering menerima harga rendah karena rantai distribusi yang panjang serta minimnya pencatatan digital. Melalui Lentera, kampanye ini berhasil mengumpulkan validasi komunitas dan mencapai 100% target dana.\n\nSaat ini aplikasi kasir koperasi dan katalog digital telah mulai digunakan oleh 35 penenun aktif.',
    'ekonomi',
    'Sikka, Flores',
    'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1200&q=80',
    'terdanai',
    30,
    34,
    15000000,
    15000000,
    54,
    '[
      {"name": "Pendukung", "amount": 50000, "perk": "Kartu pos motif tenun ikat + laporan transparansi dana."},
      {"name": "Penggerak", "amount": 250000, "perk": "Syal tenun pewarna alam buatan anggota koperasi."},
      {"name": "Mitra Dampak", "amount": 1000000, "perk": "Kain tenun eksklusif + sesi cerita bersama pengrajin."}
    ]'::jsonb
  )
on conflict (slug) do nothing;
