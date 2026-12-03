import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function getCampaigns({ stage, category, query } = {}) {
  if (!isSupabaseConfigured()) {
    return { campaigns: [] };
  }

  try {
    const supabase = await createClient();
    let request = supabase
      .from("campaigns")
      .select("*")
      .order("created_at", { ascending: false });

    if (stage && stage !== "all") {
      request = request.eq("stage", stage);
    }
    if (category && category !== "all") {
      request = request.eq("category", category);
    }
    if (query) {
      request = request.or(
        `title.ilike.%${query}%,summary.ilike.%${query}%,location.ilike.%${query}%`
      );
    }

    const { data, error } = await request;
    if (error) {
      console.error("Gagal mengambil data kampanye dari Supabase:", error.message);
      return { campaigns: [] };
    }

    return { campaigns: data || [] };
  } catch (err) {
    console.error("Kesalahan koneksi Supabase:", err);
    return { campaigns: [] };
  }
}

export async function getCampaignBySlug(slug) {
  if (!isSupabaseConfigured()) {
    return { campaign: null };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("campaigns")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error) {
      console.error("Gagal mengambil detail kampanye:", error.message);
      return { campaign: null };
    }

    return { campaign: data };
  } catch (err) {
    console.error("Kesalahan koneksi Supabase:", err);
    return { campaign: null };
  }
}

export async function getPlatformStats() {
  const { campaigns } = await getCampaigns();

  const totalCampaigns = campaigns.length;
  const totalSignatures = campaigns.reduce(
    (sum, item) => sum + (item.signature_count || 0),
    0
  );
  const totalFunding = campaigns.reduce(
    (sum, item) => sum + Number(item.funding_raised || 0),
    0
  );

  return {
    totalCampaigns,
    totalSignatures,
    totalFunding,
  };
}

export async function getCurrentUser() {
  if (!isSupabaseConfigured()) {
    return { user: null, profile: null };
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return { user: null, profile: null };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("id, full_name, avatar_url, bio")
      .eq("id", user.id)
      .single();

    return { user, profile: profile || null };
  } catch {
    return { user: null, profile: null };
  }
}

export async function getCampaignComments(campaignId) {
  if (!isSupabaseConfigured() || !campaignId) {
    return [];
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("comments")
      .select("id, author_name, content, created_at, user_id")
      .eq("campaign_id", campaignId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Gagal mengambil komentar:", error.message);
      return [];
    }

    return data || [];
  } catch {
    return [];
  }
}

export async function hasUserSignedCampaign(campaignId, userId) {
  if (!isSupabaseConfigured() || !campaignId || !userId) {
    return false;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("signatures")
      .select("id")
      .eq("campaign_id", campaignId)
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      return false;
    }

    return Boolean(data);
  } catch {
    return false;
  }
}

export async function getUserActivity(userId) {
  if (!isSupabaseConfigured() || !userId) {
    return { createdCampaigns: [], signedCampaigns: [], pledges: [] };
  }

  try {
    const supabase = await createClient();

    const [createdRes, signedRes, pledgesRes] = await Promise.all([
      supabase
        .from("campaigns")
        .select("*")
        .eq("creator_id", userId)
        .order("created_at", { ascending: false }),
      supabase
        .from("signatures")
        .select(
          "id, reason, created_at, campaigns(id, slug, title, stage, category, location)"
        )
        .eq("user_id", userId)
        .order("created_at", { ascending: false }),
      supabase
        .from("pledges")
        .select(
          "id, amount, tier_name, message, created_at, campaigns(id, slug, title, stage)"
        )
        .eq("user_id", userId)
        .order("created_at", { ascending: false }),
    ]);

    return {
      createdCampaigns: createdRes.data || [],
      signedCampaigns: signedRes.data || [],
      pledges: pledgesRes.data || [],
    };
  } catch {
    return { createdCampaigns: [], signedCampaigns: [], pledges: [] };
  }
}
