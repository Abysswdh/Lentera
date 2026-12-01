-- ============================================================================
-- Lentera — PostgreSQL Schema & Row-Level Security (Supabase SQL Editor)
-- Jalankan file ini terlebih dahulu, lalu jalankan supabase/seed.sql.
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. PROFILES
-- Tersinkronisasi otomatis dengan auth.users saat pengguna mendaftar.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  bio text,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. CAMPAIGNS
-- Menyimpan ide inovasi dalam 2 tahap: 'petisi' -> 'urun_dana' -> 'terdanai'.
create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  creator_id uuid references public.profiles(id) on delete set null,
  creator_name text not null,
  title text not null,
  summary text not null,
  story text not null,
  category text not null check (category in ('iklim', 'ekonomi', 'digital')),
  location text not null,
  image_url text,
  stage text not null default 'petisi' check (stage in ('petisi', 'urun_dana', 'terdanai')),
  signature_target integer not null default 10 check (signature_target > 0),
  signature_count integer not null default 0 check (signature_count >= 0),
  funding_target bigint not null default 10000000 check (funding_target > 0),
  funding_raised bigint not null default 0 check (funding_raised >= 0),
  backer_count integer not null default 0 check (backer_count >= 0),
  reward_tiers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists campaigns_stage_idx on public.campaigns (stage);
create index if not exists campaigns_category_idx on public.campaigns (category);

-- 3. SIGNATURES (Dukungan Petisi)
-- Satu pengguna hanya dapat menandatangani satu petisi sekali.
create table if not exists public.signatures (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  reason text,
  created_at timestamptz not null default now(),
  unique (campaign_id, user_id)
);

-- 4. PLEDGES (Simulasi Dukungan Urun Dana)
create table if not exists public.pledges (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount bigint not null check (amount > 0),
  tier_name text,
  message text,
  created_at timestamptz not null default now()
);

-- 5. COMMENTS (Diskusi Publik)
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  author_name text not null,
  content text not null,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- TRIGGERS: Otomatisasi Pipeline 2 Tahap (Petisi -> Urun Dana -> Terdanai)
-- Catatan: Menggunakan increment/decrement agar angka awal pada seed.sql tetap akurat.
-- ============================================================================

create or replace function public.sync_campaign_signatures()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  target_id uuid;
begin
  if (tg_op = 'INSERT') then
    target_id := new.campaign_id;
    update public.campaigns
    set
      signature_count = signature_count + 1,
      stage = case
        when stage = 'petisi' and (signature_count + 1) >= signature_target then 'urun_dana'
        else stage
      end
    where id = target_id;
    return new;
  elsif (tg_op = 'DELETE') then
    target_id := old.campaign_id;
    update public.campaigns
    set signature_count = greatest(0, signature_count - 1)
    where id = target_id;
    return old;
  end if;
  return null;
end;
$$;

drop trigger if exists on_signature_change on public.signatures;
create trigger on_signature_change
  after insert or delete on public.signatures
  for each row execute procedure public.sync_campaign_signatures();

create or replace function public.sync_campaign_pledges()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.campaigns
  set
    funding_raised = funding_raised + new.amount,
    backer_count = backer_count + 1,
    stage = case
      when stage = 'urun_dana' and (funding_raised + new.amount) >= funding_target then 'terdanai'
      else stage
    end
  where id = new.campaign_id;
  return new;
end;
$$;

drop trigger if exists on_pledge_insert on public.pledges;
create trigger on_pledge_insert
  after insert on public.pledges
  for each row execute procedure public.sync_campaign_pledges();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.campaigns enable row level security;
alter table public.signatures enable row level security;
alter table public.pledges enable row level security;
alter table public.comments enable row level security;

-- Profiles
create policy "Profil dapat dilihat publik"
  on public.profiles for select using (true);

create policy "Pengguna dapat mengubah profil sendiri"
  on public.profiles for update using (auth.uid() = id);

-- Campaigns
create policy "Kampanye dapat dilihat publik"
  on public.campaigns for select using (true);

create policy "Pengguna login dapat membuat kampanye"
  on public.campaigns for insert
  with check (auth.uid() = creator_id);

create policy "Kreator dapat mengubah kampanye sendiri"
  on public.campaigns for update
  using (auth.uid() = creator_id);

create policy "Kreator dapat menghapus kampanye sendiri"
  on public.campaigns for delete
  using (auth.uid() = creator_id);

-- Signatures
create policy "Tanda tangan petisi dapat dilihat publik"
  on public.signatures for select using (true);

create policy "Pengguna login dapat menandatangani petisi"
  on public.signatures for insert
  with check (auth.uid() = user_id);

create policy "Pengguna dapat membatalkan tanda tangan sendiri"
  on public.signatures for delete
  using (auth.uid() = user_id);

-- Pledges
create policy "Dukungan dana dapat dilihat publik"
  on public.pledges for select using (true);

create policy "Pengguna login dapat memberi dukungan dana"
  on public.pledges for insert
  with check (auth.uid() = user_id);

-- Comments
create policy "Komentar dapat dilihat publik"
  on public.comments for select using (true);

create policy "Pengguna login dapat menulis komentar"
  on public.comments for insert
  with check (auth.uid() = user_id);

create policy "Pengguna dapat menghapus komentar sendiri"
  on public.comments for delete
  using (auth.uid() = user_id);
