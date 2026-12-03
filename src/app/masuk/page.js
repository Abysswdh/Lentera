"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import AuthForm from "@/components/AuthForm";
import { FadeIn } from "@/components/Motion";
import { createClient } from "@/lib/supabase/client";

function MasukContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next") || "/";
  const safeNext =
    nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/";
  const callbackError = searchParams.get("error");

  const [checkingUser, setCheckingUser] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) {
      setCheckingUser(false);
      return;
    }

    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) {
        router.replace(safeNext);
        return;
      }
      setCheckingUser(false);
    });
  }, [router, safeNext]);

  if (checkingUser) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-orange-500" />
      </div>
    );
  }

  return (
    <AuthForm
      nextPath={safeNext}
      initialError={
        callbackError ? "Autentikasi Google gagal. Silakan coba lagi." : ""
      }
    />
  );
}

export default function MasukPage() {
  return (
    <div className="grid min-h-[calc(100vh-4.5rem)] bg-white lg:grid-cols-12">
      {/* Left Editorial Photo Panel */}
      <div className="relative hidden overflow-hidden bg-neutral-950 p-12 text-white lg:col-span-6 lg:flex lg:flex-col lg:justify-between">
        <img
          src="/images/lentera-hero.jpeg"
          alt="Komunitas menyalakan lentera"
          className="absolute inset-0 h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/35 to-neutral-950/30" />

        <div className="relative z-10">
          <img
            src="/logos/lentera-wordmark-white.svg"
            alt="Lentera"
            className="h-8 w-auto"
          />
        </div>

        <div className="relative z-10 max-w-md">
          <span className="bg-lentera-gradient mb-5 block h-0.5 w-10 rounded-full" />
          <p className="font-display text-3xl font-extrabold leading-tight">
            Satu suara membuka jalan.{" "}
            <span className="text-lentera-gradient">Satu dukungan</span>{" "}
            mewujudkan perubahan.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            Platform petisi publik dan urun dana bagi inovator lokal Indonesia.
          </p>
        </div>
      </div>

      {/* Right Clean Form Surface */}
      <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:col-span-6">
        <FadeIn immediate y={14} className="w-full max-w-sm">
          <Suspense
            fallback={
              <div className="flex justify-center py-16">
                <Loader2 className="h-6 w-6 animate-spin text-orange-500" />
              </div>
            }
          >
            <MasukContent />
          </Suspense>

          <Link
            href="/"
            className="mt-10 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Beranda
          </Link>
        </FadeIn>
      </div>
    </div>
  );
}
