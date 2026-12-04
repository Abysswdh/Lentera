-- ============================================================================
-- Lentera — Seed Data (12 Kampanye Ketahanan Indonesia)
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
    E'Setiap hari, nelayan kecil di pesisir Lombok kehilangan hingga 40% nilai jual tangkapannya karena keterbatasan es dan pasokan listrik yang tidak stabil. Melalui prototipe kotak pendingin bertenaga panel surya berkapasitas 300 kg, ikan dapat bertahan segar hingga 72 jam tanpa bergantung pada genset solar yang mahal.\n\nDengan menandatangani petisi ini, Anda membuktikan adanya kebutuhan mendesak agar proyek ini dapat membuka tahap urun dana pengadaan 5 unit perdana bagi desa nelayan.',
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
    E'Banjir bandang sering terjadi pada malam hari ketika warga desa sedang beristirahat. Tim Siaga Lembah merancang node sensor ultrasonik hemat daya dengan modul radio LoRa yang tetap berfungsi meski jaringan seluler terputus.\n\nDukungan petisi publik dibutuhkan untuk memvalidasi lokasi pemasangan di 3 titik hulu sungai sebelum penggalangan dana perakitan perangkat dibuka.',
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
    E'Banyak pelaku UMKM lokal kehilangan kepercayaan pembeli karena maraknya akun tiruan yang mencatut nama toko mereka di media sosial dan aplikasi pesan instan.\n\nInisiatif ini membangun sistem verifikasi sederhana dengan QR unik yang terhubung pada identitas usaha tervalidasi komunitas, sehingga transaksi digital menjadi lebih aman dan akuntabel.',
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
    E'Sampah plastik kemasan makanan masih menjadi beban utama di wilayah pariwisata dan pesisir. Sagara BioPack telah lolos tahap petisi publik dan kini menggalang dana untuk membeli mesin pengering skala UMKM.\n\nSetiap kontribusi langsung membantu petani rumput laut memperoleh nilai tambah ekonomi sekaligus menekan limbah plastik sekali pakai.',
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
    E'Di musim kemarau panjang, warga dan siswa harus berjalan jauh untuk memperoleh air bersih yang sering kali masih keruh. Filter biosand berbahan lokal mampu menyaring bakteri dan sedimen hingga 95% tanpa listrik maupun bahan kimia.\n\nSetelah melewati validasi petisi dengan dukungan luas, kami kini membuka urun dana untuk membangun 6 instalasi filter di tiga sekolah.',
    'iklim',
    'Sumba Timur, NTT',
    'https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?auto=format&fit=crop&w=1200&q=80',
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
    E'Selama ini penenun tradisional sering menerima harga rendah karena rantai distribusi yang panjang serta minimnya pencatatan digital. Melalui Lentera, kampanye ini berhasil mengumpulkan validasi komunitas dan mencapai 100% target dana.\n\nSaat ini aplikasi kasir koperasi dan katalog digital telah mulai digunakan oleh 35 penenun aktif.',
    'ekonomi',
    'Sikka, Flores',
    'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=1200&q=80',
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
  ),
  (
    'bank-benih-padi-tahan-kering',
    'Paguyuban Tani Karst',
    'Lumbung Benih Komunitas Padi Gogo Tahan Kekeringan Gunungkidul',
    'Melestarikan 12 varietas padi lokal lahan kering melalui sistem pinjam-kembalikan benih bagi 140 petani tadah hujan.',
    E'Perubahan pola hujan yang makin tak menentu membuat petani lahan kering di Gunungkidul kesulitan menjaga stok benih unggul untuk musim tanam berikutnya. Ketergantungan pada benih toko yang tidak tahan kemarau sering berujung gagal panen.\n\nLumbung Benih Komunitas menghimpun wadah simpan kedap lembap di 3 dusun sehingga petani dapat meminjam benih warisan lokal yang terbukti tangguh menghadapi kemarau panjang.',
    'iklim',
    'Gunungkidul, DIY',
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    'petisi',
    100,
    78,
    22000000,
    0,
    0,
    '[
      {"name": "Pendukung", "amount": 50000, "perk": "Katalog digital 12 varietas benih lokal & laporan tanam."},
      {"name": "Penggerak", "amount": 250000, "perk": "Paket beras organik padi gogo panen perdana."},
      {"name": "Mitra Dampak", "amount": 1000000, "perk": "Sponsor 1 unit silo benih kedap lembap untuk 1 dusun."}
    ]'::jsonb
  ),
  (
    'dompet-kas-digital-pasar-rakyat',
    'Kolektif Niaga Terong',
    'Buku Kas Suara & Nota Digital untuk Pedagang Pasar Rakyat',
    'Membantu pedagang pasar tradisional mencatat arus kas harian lewat perintah suara agar terhindar dari jeratan rentenir.',
    E'Sebagian besar pedagang pasar rakyat tidak sempat menulis pembukuan di tengah ramainya transaksi harian, sehingga sulit membedakan modal dan keuntungan maupun mengakses pembiayaan bunga wajar.\n\nMelalui petisi ini, kami mengajak publik memvalidasi peluncuran buku kas berbasis suara berbahasa lokal dan nota WhatsApp otomatis bagi 200 lapak pedagang.',
    'ekonomi',
    'Makassar, Sulawesi Selatan',
    'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1200&q=80',
    'petisi',
    80,
    54,
    19000000,
    0,
    0,
    '[
      {"name": "Pendukung", "amount": 50000, "perk": "Laporan adopsi pencatatan digital pedagang pasar rakyat."},
      {"name": "Penggerak", "amount": 250000, "perk": "Sponsor papan QR & buku panduan untuk 5 lapak pasar."},
      {"name": "Mitra Dampak", "amount": 1000000, "perk": "Mendukung penuh pelatihan 1 blok pasar bersama duta muda."}
    ]'::jsonb
  ),
  (
    'deteksi-tautan-phishing-lansia',
    'Relawan Siber Keluarga',
    'Pemindai Tautan & Peringatan Suara Anti-Penipuan untuk Lansia',
    'Pelindung pesan instan satu klik dengan peringatan suara berbahasa sederhana agar orang tua terlindung dari file APK dan tautan palsu.',
    E'Modus penipuan undangan nikah palsu, resi kurir, dan pencurian OTP perbankan paling banyak memakan korban dari kelompok usia lanjut yang belum akrab dengan indikator domain berbahaya.\n\nDengan dukungan petisi warga, Relawan Siber Keluarga akan merilis pemindai tautan instan antarmuka huruf besar dengan peringatan suara otomatis sebelum tautan dibuka.',
    'digital',
    'Surabaya, Jawa Timur',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    'petisi',
    75,
    66,
    16000000,
    0,
    0,
    '[
      {"name": "Pendukung", "amount": 50000, "perk": "Akses awal bot pemeriksa tautan untuk seluruh keluarga."},
      {"name": "Penggerak", "amount": 250000, "perk": "10 buku saku literasi digital huruf besar untuk warga RT."},
      {"name": "Mitra Dampak", "amount": 1000000, "perk": "Sponsor penuh 1 kelas keamanan digital tingkat kelurahan."}
    ]'::jsonb
  ),
  (
    'biogas-komunal-peternak-susu',
    'Koperasi Energi Sapi Perah',
    'Reaktor Biogas Komunal dari Limbah Ternak Peternak Susu Boyolali',
    'Mengolah kotoran 32 ekor sapi perah menjadi gas memasak bersih bagi 18 rumah tangga serta pupuk organik cair siap jual.',
    E'Limbah kandang sapi perah yang menumpuk kerap mencemari saluran air desa, padahal kandungan metananya mampu menyalakan kompor bersih bagi seluruh dusun.\n\nSetelah lolos validasi petisi dengan 62 tanda tangan warga, kami kini menggalang urun dana pembangunan kubah biodigester 24 meter kubik dan jaringan pipa komunal.',
    'iklim',
    'Boyolali, Jawa Tengah',
    'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=80',
    'urun_dana',
    50,
    62,
    30000000,
    22400000,
    44,
    '[
      {"name": "Pendukung", "amount": 50000, "perk": "Laporan pengurangan emisi metana & foto pembangunan kubah."},
      {"name": "Penggerak", "amount": 250000, "perk": "2 liter pupuk organik cair bioslurry hasil olahan reaktor."},
      {"name": "Mitra Dampak", "amount": 1000000, "perk": "Mensponsori sambungan pipa gas bersih untuk 1 keluarga."}
    ]'::jsonb
  ),
  (
    'klinik-keamanan-siber-koperasi',
    'Lingkar Data Rakyat',
    'Klinik Audit Keamanan & Backup Terenkripsi bagi Koperasi Kecil',
    'Menyediakan paket pengamanan sistem, autentikasi dua faktor, dan cadangan data luring bagi 40 koperasi simpan pinjam.',
    E'Banyak koperasi rakyat mulai beralih ke pencatatan komputer namun belum memiliki protokol keamanan dasar, sehingga rentan terhadap ransomware dan hilangnya data simpanan anggota.\n\nLolos tahap petisi publik, program ini mendanai klinik audit teknis dan perangkat backup terenkripsi untuk 40 koperasi daerah.',
    'digital',
    'Yogyakarta, DIY',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    'urun_dana',
    50,
    55,
    20000000,
    14800000,
    31,
    '[
      {"name": "Pendukung", "amount": 50000, "perk": "Modul panduan terbuka keamanan data untuk pengurus koperasi."},
      {"name": "Penggerak", "amount": 250000, "perk": "Sponsor paket autentikasi dua faktor untuk 1 koperasi."},
      {"name": "Mitra Dampak", "amount": 1000000, "perk": "Mendanai audit penuh & perangkat backup untuk 2 koperasi."}
    ]'::jsonb
  ),
  (
    'mikrohidro-mandiri-desa-adat',
    'Lembaga Listrik Lembah',
    'Pembangkit Mikrohidro 12 kW untuk Listrik Bersih Desa Adat Toraja',
    'Memanfaatkan aliran irigasi pegunungan untuk mengalirkan listrik stabil ke 85 rumah warga dan ruang belajar malam tanpa genset.',
    E'Akses listrik desa adat yang jauh dari gardu utama membuat warga bergantung pada genset mahal dan sering padam pada malam hari.\n\nMelalui kolaborasi komunitas di Lentera, kampanye ini berhasil menuntaskan validasi petisi hingga pendanaan 100%, dan kini turbin mikrohidro 12 kW telah menerangi seluruh dusun.',
    'iklim',
    'Toraja Utara, Sulawesi Selatan',
    'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
    'terdanai',
    60,
    72,
    40000000,
    40000000,
    82,
    '[
      {"name": "Pendukung", "amount": 50000, "perk": "Laporan produksi energi bulanan & foto peresmian desa."},
      {"name": "Penggerak", "amount": 250000, "perk": "Kopi arabika Toraja hasil penggilingan bertenaga mikrohidro."},
      {"name": "Mitra Dampak", "amount": 1000000, "perk": "Nama terukir di prasasti rumah turbin desa."}
    ]'::jsonb
  )
on conflict (slug) do nothing;

update public.campaigns
set image_url = 'https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?auto=format&fit=crop&w=1200&q=80'
where slug = 'filter-air-bersih-desa-ntt';

update public.campaigns
set image_url = 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=1200&q=80'
where slug = 'koperasi-digital-penenun-lokal';
