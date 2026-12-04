import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function getCampaigns({ stage, category, query } = {}) {
  if (!isSupabaseConfigured()) {
    return { campaigns: [] };
  }

  try {
    const supabase = await createClient();
    let request = supabase
      .from("campaigns")
      .select("*, profiles(avatar_url)")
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
      .select("*, profiles(avatar_url)")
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

export async function getCampaignSupporters(campaignId) {
  if (!isSupabaseConfigured() || !campaignId) {
    return { signatures: [], pledges: [] };
  }

  try {
    const supabase = await createClient();
    const [signaturesRes, pledgesRes] = await Promise.all([
      supabase
        .from("signatures")
        .select("id, reason, created_at, profiles(full_name, avatar_url)")
        .eq("campaign_id", campaignId)
        .order("created_at", { ascending: false })
        .limit(12),
      supabase
        .from("pledges")
        .select(
          "id, amount, tier_name, message, created_at, profiles(full_name, avatar_url)"
        )
        .eq("campaign_id", campaignId)
        .order("created_at", { ascending: false })
        .limit(12),
    ]);

    return {
      signatures: signaturesRes.data || [],
      pledges: pledgesRes.data || [],
    };
  } catch {
    return { signatures: [], pledges: [] };
  }
}

export async function getCreatorInfo(creatorId, creatorName) {
  if (!isSupabaseConfigured() || !creatorId) {
    return { profile: null, campaignCount: 1 };
  }

  try {
    const supabase = await createClient();
    const [profileRes, countRes] = await Promise.all([
      supabase
        .from("profiles")
        .select("id, full_name, avatar_url, bio, created_at")
        .eq("id", creatorId)
        .maybeSingle(),
      supabase
        .from("campaigns")
        .select("id", { count: "exact", head: true })
        .eq("creator_id", creatorId),
    ]);

    return {
      profile: profileRes.data || null,
      campaignCount: countRes.count || 1,
    };
  } catch {
    return { profile: null, campaignCount: 1 };
  }
}

export async function getRelatedCampaigns({ slug, stage, limit = 3 }) {
  if (!isSupabaseConfigured()) {
    return [];
  }

  try {
    const supabase = await createClient();
    let request = supabase
      .from("campaigns")
      .select("*, profiles(avatar_url)")
      .neq("slug", slug)
      .order("created_at", { ascending: false })
      .limit(limit);

    if (stage === "petisi") {
      request = request.eq("stage", "petisi");
    } else {
      request = request.in("stage", ["urun_dana", "terdanai"]);
    }

    const { data, error } = await request;
    if (error) {
      return [];
    }

    return data || [];
  } catch {
    return [];
  }
}
