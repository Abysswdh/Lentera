"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

const CATEGORY_DEFAULT_IMAGES = {
  iklim:
    "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
  ekonomi:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  digital:
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
};

const DEFAULT_REWARD_TIERS = [
  {
    name: "Pendukung",
    amount: 50000,
    perk: "Nama tercatat di daftar kontributor & laporan perkembangan proyek.",
  },
  {
    name: "Penggerak",
    amount: 250000,
    perk: "Akses pembaruan langsung dari kreator & dokumentasi uji lapangan.",
  },
  {
    name: "Mitra Dampak",
    amount: 1000000,
    perk: "Sertifikat mitra dampak & pengakuan khusus di laporan akhir.",
  },
];

async function getDisplayName(supabase, user) {
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();

  return (
    profile?.full_name ||
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email?.split("@")[0] ||
    "Kontributor"
  );
}

function buildSlug(title) {
  const base = String(title)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base || "inovasi"}-${suffix}`;
}

export async function signOutAction() {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      if (supabase) {
        await supabase.auth.signOut();
      }
    } catch {
      // Tetap hapus seluruh cookie sb-* di bawah
    }
  }

  const cookieStore = await cookies();
  for (const cookie of cookieStore.getAll()) {
    if (cookie.name.startsWith("sb-")) {
      cookieStore.delete(cookie.name);
    }
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function toggleSignatureAction({ campaignId, slug, reason }) {
  if (!isSupabaseConfigured()) {
    return { error: "Koneksi Supabase belum dikonfigurasi." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Silakan masuk terlebih dahulu untuk menandatangani petisi." };
  }

  const { data: existing } = await supabase
    .from("signatures")
    .select("id")
    .eq("campaign_id", campaignId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (existing) {
    const { error: deleteError } = await supabase
      .from("signatures")
      .delete()
      .eq("id", existing.id)
      .eq("user_id", user.id);

    if (deleteError) {
      return { error: "Gagal membatalkan tanda tangan. Silakan coba lagi." };
    }

    revalidatePath("/");
    revalidatePath("/jelajah");
    revalidatePath(`/ide/${slug}`);
    return { ok: true, signed: false, upgradedToFunding: false };
  }

  const { data: beforeCampaign } = await supabase
    .from("campaigns")
    .select("stage")
    .eq("id", campaignId)
    .single();

  const { error: insertError } = await supabase.from("signatures").insert({
    campaign_id: campaignId,
    user_id: user.id,
    reason: String(reason || "").trim() || null,
  });

  if (insertError) {
    return { error: "Gagal menyimpan tanda tangan petisi. Silakan coba lagi." };
  }

  const { data: afterCampaign } = await supabase
    .from("campaigns")
    .select("stage")
    .eq("id", campaignId)
    .single();

  const upgradedToFunding =
    beforeCampaign?.stage === "petisi" && afterCampaign?.stage === "urun_dana";

  revalidatePath("/");
  revalidatePath("/jelajah");
  revalidatePath(`/ide/${slug}`);

  return { ok: true, signed: true, upgradedToFunding };
}

export async function createPledgeAction({
  campaignId,
  slug,
  amount,
  tierName,
  message,
}) {
  if (!isSupabaseConfigured()) {
    return { error: "Koneksi Supabase belum dikonfigurasi." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Silakan masuk terlebih dahulu untuk mendukung pendanaan." };
  }

  const parsedAmount = Number.parseInt(String(amount), 10);
  if (!Number.isFinite(parsedAmount) || parsedAmount < 10000) {
    return { error: "Minimal dukungan dana adalah Rp 10.000." };
  }

  const { data: beforeCampaign } = await supabase
    .from("campaigns")
    .select("stage")
    .eq("id", campaignId)
    .single();

  const { error: insertError } = await supabase.from("pledges").insert({
    campaign_id: campaignId,
    user_id: user.id,
    amount: parsedAmount,
    tier_name: String(tierName || "").trim() || "Dukungan Bebas",
    message: String(message || "").trim() || null,
  });

  if (insertError) {
    return { error: "Gagal memproses dukungan dana. Silakan coba lagi." };
  }

  const { data: afterCampaign } = await supabase
    .from("campaigns")
    .select("stage")
    .eq("id", campaignId)
    .single();

  const reachedFundingGoal =
    beforeCampaign?.stage === "urun_dana" && afterCampaign?.stage === "terdanai";

  revalidatePath("/");
  revalidatePath("/jelajah");
  revalidatePath(`/ide/${slug}`);

  return { ok: true, amount: parsedAmount, reachedFundingGoal };
}

export async function addCommentAction({ campaignId, slug, content }) {
  if (!isSupabaseConfigured()) {
    return { error: "Koneksi Supabase belum dikonfigurasi." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Silakan masuk terlebih dahulu untuk menulis komentar." };
  }

  const trimmed = String(content || "").trim();
  if (trimmed.length < 2 || trimmed.length > 1000) {
    return { error: "Komentar harus terdiri dari 2 hingga 1000 karakter." };
  }

  const authorName = await getDisplayName(supabase, user);

  const { error } = await supabase.from("comments").insert({
    campaign_id: campaignId,
    user_id: user.id,
    author_name: authorName,
    content: trimmed,
  });

  if (error) {
    return { error: "Gagal mengirim komentar. Silakan coba lagi." };
  }

  revalidatePath(`/ide/${slug}`);
  return { ok: true };
}

export async function createCampaignAction(payload) {
  if (!isSupabaseConfigured()) {
    return { error: "Koneksi Supabase belum dikonfigurasi." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Silakan masuk terlebih dahulu untuk mengajukan ide." };
  }

  const title = String(payload?.title || "").trim();
  const category = String(payload?.category || "").trim();
  const location = String(payload?.location || "").trim();
  const summary = String(payload?.summary || "").trim();
  const story = String(payload?.story || "").trim();
  const imageUrlRaw = String(payload?.image_url || "").trim();
  const signatureTarget = Number.parseInt(String(payload?.signature_target), 10);
  const fundingTarget = Number.parseInt(String(payload?.funding_target), 10);

  if (title.length < 5) {
    return { error: "Judul inovasi minimal 5 karakter." };
  }
  if (!["iklim", "ekonomi", "digital"].includes(category)) {
    return { error: "Pilih kategori fokus yang valid." };
  }
  if (location.length < 3) {
    return { error: "Lokasi dampak wajib diisi." };
  }
  if (summary.length < 15) {
    return { error: "Ringkasan singkat minimal 15 karakter." };
  }
  if (story.length < 30) {
    return { error: "Cerita & rencana implementasi minimal 30 karakter." };
  }
  if (!Number.isFinite(signatureTarget) || signatureTarget < 5) {
    return { error: "Target suara petisi minimal 5 tanda tangan." };
  }
  if (!Number.isFinite(fundingTarget) || fundingTarget < 1000000) {
    return { error: "Target urun dana minimal Rp 1.000.000." };
  }

  const isValidRemote = imageUrlRaw.startsWith("https://");
  const isValidUpload =
    imageUrlRaw.startsWith("data:image/") && imageUrlRaw.length <= 600000;
  const imageUrl =
    isValidRemote || isValidUpload
      ? imageUrlRaw
      : CATEGORY_DEFAULT_IMAGES[category];

  const creatorName = await getDisplayName(supabase, user);
  const slug = buildSlug(title);

  const { error } = await supabase.from("campaigns").insert({
    slug,
    creator_id: user.id,
    creator_name: creatorName,
    title,
    summary,
    story,
    category,
    location,
    image_url: imageUrl,
    stage: "petisi",
    signature_target: signatureTarget,
    signature_count: 0,
    funding_target: fundingTarget,
    funding_raised: 0,
    backer_count: 0,
    reward_tiers: DEFAULT_REWARD_TIERS,
  });

  if (error) {
    return { error: "Gagal mempublikasikan ide inovasi. Silakan coba lagi." };
  }

  revalidatePath("/");
  revalidatePath("/jelajah");
  revalidatePath("/petisi");
  revalidatePath("/urun-dana");

  return { ok: true, slug };
}

export async function updateProfileAction({ fullName, bio }) {
  if (!isSupabaseConfigured()) {
    return { error: "Koneksi Supabase belum dikonfigurasi." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Silakan masuk terlebih dahulu." };
  }

  const trimmedName = String(fullName || "").trim();
  const trimmedBio = String(bio || "").trim();

  if (trimmedName.length < 2 || trimmedName.length > 80) {
    return { error: "Nama lengkap harus antara 2 hingga 80 karakter." };
  }
  if (trimmedBio.length > 240) {
    return { error: "Bio maksimal 240 karakter." };
  }

  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      full_name: trimmedName,
      bio: trimmedBio || null,
    })
    .eq("id", user.id);

  if (profileError) {
    return { error: "Gagal memperbarui profil. Silakan coba lagi." };
  }

  await supabase.auth.updateUser({
    data: { full_name: trimmedName },
  });

  revalidatePath("/");
  revalidatePath("/profil");

  return { ok: true };
}

export async function deleteCampaignAction({ campaignId }) {
  if (!isSupabaseConfigured()) {
    return { error: "Koneksi Supabase belum dikonfigurasi." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Silakan masuk terlebih dahulu." };
  }

  const { error } = await supabase
    .from("campaigns")
    .delete()
    .eq("id", campaignId)
    .eq("creator_id", user.id);

  if (error) {
    return { error: "Gagal menghapus ide inovasi. Silakan coba lagi." };
  }

  revalidatePath("/");
  revalidatePath("/jelajah");
  revalidatePath("/profil");

  return { ok: true };
}

