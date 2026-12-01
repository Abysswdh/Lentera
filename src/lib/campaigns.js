import { SEED_CAMPAIGNS } from "@/data/seed-campaigns";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

function filterLocalCampaigns({ stage, category, query } = {}) {
  return SEED_CAMPAIGNS.filter((item) => {
    if (stage && stage !== "all" && item.stage !== stage) return false;
    if (category && category !== "all" && item.category !== category) return false;
    if (query) {
      const q = query.toLowerCase();
      const matches =
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q);
      if (!matches) return false;
    }
    return true;
  });
}

export async function getCampaigns({ stage, category, query } = {}) {
  if (!isSupabaseConfigured()) {
    return {
      campaigns: filterLocalCampaigns({ stage, category, query }),
      usingFallback: true,
    };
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
      return {
        campaigns: filterLocalCampaigns({ stage, category, query }),
        usingFallback: true,
      };
    }

    return {
      campaigns: data || [],
      usingFallback: false,
    };
  } catch (err) {
    console.error("Kesalahan koneksi Supabase:", err);
    return {
      campaigns: filterLocalCampaigns({ stage, category, query }),
      usingFallback: true,
    };
  }
}

export async function getCampaignBySlug(slug) {
  if (!isSupabaseConfigured()) {
    return {
      campaign: SEED_CAMPAIGNS.find((item) => item.slug === slug) || null,
      usingFallback: true,
    };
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
      return {
        campaign: SEED_CAMPAIGNS.find((item) => item.slug === slug) || null,
        usingFallback: true,
      };
    }

    return {
      campaign: data,
      usingFallback: false,
    };
  } catch (err) {
    console.error("Kesalahan koneksi Supabase:", err);
    return {
      campaign: SEED_CAMPAIGNS.find((item) => item.slug === slug) || null,
      usingFallback: true,
    };
  }
}

export async function getPlatformStats() {
  const { campaigns, usingFallback } = await getCampaigns();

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
    usingFallback,
  };
}
