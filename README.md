<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/logos/lentera-wordmark-tagline-white.svg" />
    <source media="(prefers-color-scheme: light)" srcset="public/logos/lentera-wordmark-tagline-dark.svg" />
    <img src="public/logos/lentera-wordmark-tagline-dark.svg" alt="Lentera - Sinari Inovasi. Wujudkan Bersama." width="320" />
  </picture>
</p>

<p align="center">
  <strong>Platform validasi petisi publik dan urun dana kolaboratif untuk inovasi lokal Indonesia.</strong>
</p>

<p align="center">
  <a href="https://lentera-prod.vercel.app">Live Production</a> &bull;
  <a href="https://lentera-dev.vercel.app">Staging (Develop)</a> &bull;
  <a href="#architecture">Architecture</a> &bull;
  <a href="#local-setup">Local Setup</a>
</p>

---

## Overview

**Lentera** menghubungkan inovator lokal dengan masyarakat melalui mekanisme **dua tahap berurutan**:

1. **Tahap Petisi (`/petisi`)**: Gagasan inovasi diuji urgensinya terlebih dahulu melalui tanda tangan publik.
2. **Transisi Otomatis ke Urun Dana (`/urun-dana`)**: Begitu kuota tanda tangan petisi tercapai, sistem secara otomatis membuka tahap penggalangan dana lengkap dengan rincian RAB, linimasa pelaksanaan, dan paket apresiasi.

Seluruh inisiatif dikelompokkan dalam tiga pilar ketahanan masyarakat: **Iklim & Sumber Daya**, **Ekonomi Inklusif**, dan **Digital Aman**.

### Key Features

- **2-Stage Petition-to-Crowdfunding Pipeline**: Penandatanganan petisi real-time dengan transisi tahap otomatis ke `urun_dana` saat kuota tercapai, dan ke `terdanai` saat target dana terpenuhi.
- **Innovator Studio (`/buat`)**: Studio pengajuan inovasi 5 langkah dengan pratinjau langsung, deteksi bidang otomatis dari judul, unggah foto lokal terkompresi, kalkulator RAB interaktif, dan editor linimasa 6 bulan.
- **Rich Campaign Detail (`/ide/[slug]`)**: Grafik donat alokasi dana (Recharts), Gantt Chart 6 bulan, alur dukungan 3 langkah dengan bukti dukungan digital, tab FAQ, kabar lapangan, dan diskusi komunitas.
- **Faceted Catalogs & Editorial Hub**: Filter multi-kriteria (bidang, status, lokasi, progres, target dana, kuota suara) pada `/petisi` dan `/urun-dana`, serta halaman sorotan dan kabar lapangan pada `/jelajah`.
- **Authentication & Security**: Login Google OAuth dan Email/Kata Sandi melalui Supabase SSR Auth dengan kebijakan Row-Level Security (RLS) pada PostgreSQL.

---

## Architecture

```text
+-------------------------------------------------------------------+
|                        Next.js 16 App Router                      |
|                    (React 19 + Tailwind CSS v4)                   |
|                                                                   |
|  Server Components (SSR)            Client Components             |
|  - /, /jelajah, /petisi             - CatalogExplorer (Filters)   |
|  - /urun-dana, /ide/[slug]          - CampaignStudio (/buat)      |
|  - /profil                          - PledgeModal & AuthModal     |
|                                     - BudgetDonut & Gantt Charts  |
+-----------------------------+-------------------------------------+
                              |
                Server Actions & Route Handlers
       (src/lib/actions.js, /auth/callback, /auth/signout)
                              |
+-----------------------------v-------------------------------------+
|                    Supabase (Managed Backend)                     |
|                                                                   |
|  - Supabase Auth (Google OAuth + Email/Password + SSR Cookies)    |
|  - PostgreSQL + Row-Level Security (RLS)                          |
|    Tables: profiles, campaigns, signatures, pledges, comments     |
+-------------------------------------------------------------------+
```

### Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, Server Actions) |
| UI & Styling | React 19, Tailwind CSS v4, Radix UI Primitives, Lucide Icons |
| Visualization & Motion | Recharts, Motion (`motion/react`) |
| Backend & Database | Supabase (PostgreSQL, Auth, SSR Cookies, RLS) |
| Deployment | Vercel (`main` -> Production, `develop` -> Staging) |

### Application Routes

| Route | Description |
| --- | --- |
| `/` | Landing page editorial, sorotan inovasi, dan ringkasan dampak |
| `/jelajah` | Editorial hub: sorotan mingguan, kabar lapangan terbaru, dan tab kurasi |
| `/petisi` | Katalog petisi aktif dengan spotlight dan filter multi-kriteria |
| `/urun-dana` | Katalog proyek urun dana berjalan dan terdanai |
| `/ide/[slug]` | Halaman detail proyek (cerita, RAB donut chart, Gantt chart, FAQ, diskusi, aksi petisi/dana) |
| `/buat` | Studio pengajuan gagasan inovasi baru (khusus pengguna masuk) |
| `/masuk` | Halaman autentikasi split-screen (Google OAuth & Email) |
| `/profil` | Ringkasan aktivitas pengguna (ide diajukan, petisi didukung, kontribusi dana) |

### Database Schema (`supabase/schema.sql`)

- `profiles`: Profil pengguna (nama, bio, avatar) tersinkronisasi dengan `auth.users`.
- `campaigns`: Data kampanye, tahap (`petisi` / `urun_dana` / `terdanai`), progres suara dan dana, serta paket apresiasi.
- `signatures`: Catatan tanda tangan petisi unik per pengguna per kampanye.
- `pledges`: Catatan kontribusi simulasi urun dana beserta pesan dukungan.
- `comments`: Diskusi publik pada setiap halaman kampanye.

---

## Local Setup

### Prerequisites

- Node.js 20+ and npm
- A Supabase project with Google OAuth (optional) and Email Auth enabled

### 1. Clone and Install Dependencies

```bash
git clone https://github.com/Abysswdh/Lentera.git
cd Lentera
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Initialize Database Schema & Seed Data

Open your Supabase **SQL Editor** and run in order:

1. `supabase/schema.sql` (creates tables, RLS policies, and triggers)
2. `supabase/seed.sql` (seeds 12 Indonesian community resilience campaigns)

### 4. Configure Supabase Auth URLs

In **Supabase Dashboard -> Authentication -> URL Configuration**:

- **Site URL**: `https://lentera-prod.vercel.app` (or `http://localhost:3000` for local-only testing)
- **Redirect URLs**:
  - `http://localhost:3000/**`
  - `https://lentera-dev.vercel.app/**`
  - `https://lentera-prod.vercel.app/**`

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```
