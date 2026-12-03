import { redirect } from "next/navigation";

export default async function JelajahRedirectPage({ searchParams }) {
  const resolved = await searchParams;
  const stage = resolved?.stage || "";
  const params = new URLSearchParams();

  if (resolved?.category && resolved.category !== "all") {
    params.set("category", resolved.category);
  }
  if (resolved?.q) {
    params.set("q", resolved.q);
  }

  const target =
    stage === "urun_dana" || stage === "terdanai" ? "/urun-dana" : "/petisi";
  if (stage === "terdanai") {
    params.set("status", "terdanai");
  }

  const qs = params.toString();
  redirect(qs ? `${target}?${qs}` : target);
}
