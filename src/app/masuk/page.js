"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import AuthForm from "@/components/AuthForm";
import AuthVisualPanel from "@/components/AuthVisualPanel";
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
    <div className="grid min-h-screen bg-white lg:grid-cols-12">
      {/* Left Editorial Slideshow Panel */}
      <AuthVisualPanel
        headlineSize="page"
        className="hidden p-12 lg:col-span-6 lg:flex lg:flex-col lg:justify-between"
      />

      {/* Right Clean Form Surface */}
      <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:col-span-6">
        <FadeIn immediate y={14} className="w-full max-w-sm">
          <Link href="/" className="mb-8 inline-block lg:hidden">
            <img
              src="/logos/lentera-wordmark-dark.svg"
              alt="Lentera"
              className="h-9 w-auto"
            />
          </Link>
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
