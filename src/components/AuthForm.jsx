"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function AuthForm({
  nextPath = "/",
  initialError = "",
  onSuccess,
}) {
  const router = useRouter();
  const safeNext =
    nextPath && nextPath.startsWith("/") && !nextPath.startsWith("//")
      ? nextPath
      : "/";

  const [mode, setMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(initialError);
  const [statusMsg, setStatusMsg] = useState("");

  async function handleGoogleLogin() {
    const supabase = createClient();
    if (!supabase) {
      setErrorMsg("Koneksi Supabase belum tersedia.");
      return;
    }

    setErrorMsg("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(
          safeNext
        )}`,
      },
    });

    if (error) {
      setErrorMsg(error.message || "Gagal memulai login Google.");
      setLoading(false);
    }
  }

  async function handleEmailSubmit(event) {
    event.preventDefault();
    const supabase = createClient();
    if (!supabase) {
      setErrorMsg("Koneksi Supabase belum tersedia.");
      return;
    }

    setErrorMsg("");
    setStatusMsg("");
    setLoading(true);

    if (mode === "register") {
      if (fullName.trim().length < 2) {
        setErrorMsg("Nama lengkap minimal 2 karakter.");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
          },
        },
      });

      if (error) {
        setErrorMsg(error.message || "Gagal membuat akun.");
        setLoading(false);
        return;
      }

      if (data?.session) {
        if (onSuccess) {
          onSuccess();
          router.refresh();
        } else {
          router.push(safeNext);
          router.refresh();
        }
        return;
      }

      setStatusMsg(
        "Akun berhasil dibuat! Silakan cek email untuk konfirmasi atau langsung masuk."
      );
      setMode("login");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setErrorMsg("Email atau kata sandi tidak sesuai.");
      setLoading(false);
      return;
    }

    if (onSuccess) {
      onSuccess();
      router.refresh();
    } else {
      router.push(safeNext);
      router.refresh();
    }
  }

  const isRegister = mode === "register";

  return (
    <div>
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-neutral-950">
        {isRegister ? "Buat akun Lentera" : "Selamat datang kembali"}
      </h2>
      <p className="mt-1.5 text-sm text-neutral-500">
        {isRegister
          ? "Mulai suarakan ide dan dukung inovasi lokal."
          : "Masuk untuk mendukung petisi dan proyek inovasi."}
      </p>

      {errorMsg && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      {statusMsg && (
        <div className="mt-4 rounded-lg border border-green-200 bg-green-50 px-3.5 py-2.5 text-xs font-medium text-green-700">
          {statusMsg}
        </div>
      )}

      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={loading}
        className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-50 disabled:opacity-60"
      >
        <GoogleIcon />
        <span>Lanjutkan dengan Google</span>
      </button>

      <div className="my-5 flex items-center gap-3 text-xs text-neutral-500">
        <span className="h-px flex-1 bg-neutral-100" />
        <span>atau dengan email</span>
        <span className="h-px flex-1 bg-neutral-100" />
      </div>

      <form onSubmit={handleEmailSubmit} className="space-y-3.5">
        {isRegister && (
          <div>
            <label
              htmlFor="auth_full_name"
              className="block text-xs font-semibold text-neutral-700"
            >
              Nama Lengkap
            </label>
            <input
              id="auth_full_name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Nama lengkap Anda"
              className="mt-1 w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-950 outline-none transition-colors focus:border-neutral-950"
            />
          </div>
        )}

        <div>
          <label
            htmlFor="auth_email"
            className="block text-xs font-semibold text-neutral-700"
          >
            Email
          </label>
          <input
            id="auth_email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@contoh.id"
            className="mt-1 w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-950 outline-none transition-colors focus:border-neutral-950"
          />
        </div>

        <div>
          <label
            htmlFor="auth_password"
            className="block text-xs font-semibold text-neutral-700"
          >
            Kata Sandi
          </label>
          <input
            id="auth_password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimal 6 karakter"
            className="mt-1 w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-950 outline-none transition-colors focus:border-neutral-950"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-950 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-orange-500 disabled:opacity-60"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {isRegister ? "Daftar Sekarang" : "Masuk"}
        </button>
      </form>

      <p className="mt-5 text-sm text-neutral-600">
        {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
        <button
          type="button"
          onClick={() => {
            setMode(isRegister ? "login" : "register");
            setErrorMsg("");
            setStatusMsg("");
          }}
          className="font-semibold text-orange-600 underline-offset-4 hover:underline"
        >
          {isRegister ? "Masuk di sini" : "Daftar sekarang"}
        </button>
      </p>
    </div>
  );
}
