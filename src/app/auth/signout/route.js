import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function POST() {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      if (supabase) {
        await supabase.auth.signOut();
      }
    } catch {
      // Tetap lanjut menghapus seluruh cookie sesi Supabase di bawah
    }
  }

  const response = NextResponse.json({ ok: true });
  const cookieStore = await cookies();

  for (const cookie of cookieStore.getAll()) {
    if (cookie.name.startsWith("sb-")) {
      response.cookies.set(cookie.name, "", {
        path: "/",
        maxAge: 0,
      });
    }
  }

  return response;
}
