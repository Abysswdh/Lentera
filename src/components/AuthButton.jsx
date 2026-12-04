"use client";

import { useState } from "react";
import Link from "next/link";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ChevronDown, LogOut, Settings, User } from "lucide-react";
import AuthModal from "@/components/AuthModal";
import { createClient } from "@/lib/supabase/client";

export default function AuthButton({
  user,
  ready = true,
  inverted = false,
  mobile = false,
  onNavigate,
  onSignedOut,
}) {
  const [signingOut, setSigningOut] = useState(false);

  async function handleLogout() {
    if (signingOut) return;
    setSigningOut(true);

    try {
      const supabase = createClient();
      if (supabase) {
        await supabase.auth.signOut({ scope: "local" });
      }
    } catch {
      // Abaikan error klien agar pembersihan sesi server tetap berjalan
    }

    try {
      await fetch("/auth/signout", {
        method: "POST",
        credentials: "same-origin",
      });
    } catch {
      // Tetap muat ulang halaman beranda untuk sinkronisasi sesi terbaru
    }

    onSignedOut?.();
    onNavigate?.();
    window.location.assign("/");
  }

  if (!ready) {
    return (
      <span
        className={`inline-block h-9 rounded-lg ${
          inverted ? "bg-white/15" : "bg-neutral-100"
        } ${mobile ? "w-full" : "w-16"}`}
      />
    );
  }

  if (!user) {
    return (
      <AuthModal
        triggerLabel="Masuk"
        onTriggerClick={onNavigate}
        triggerClassName={`rounded-lg px-4 py-2 text-center text-sm font-semibold transition-colors ${
          inverted
            ? "bg-white text-neutral-950 hover:bg-orange-50"
            : "bg-neutral-950 text-white hover:bg-orange-500"
        } ${mobile ? "block w-full py-2.5" : "inline-block"}`}
      />
    );
  }

  const displayName =
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email?.split("@")[0] ||
    "Akun";
  const avatarUrl = user.user_metadata?.avatar_url || null;
  const initialLetter = displayName.charAt(0).toUpperCase();

  if (mobile) {
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-3 rounded-lg bg-neutral-50 p-3">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={displayName}
              referrerPolicy="no-referrer"
              className="h-9 w-9 shrink-0 rounded-full object-cover"
            />
          ) : (
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-xs font-bold text-white">
              {initialLetter}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-neutral-950">
              {displayName}
            </p>
            <p className="truncate text-xs text-neutral-500">{user.email}</p>
          </div>
        </div>

        <Link
          href="/profil"
          onClick={() => onNavigate?.()}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
        >
          <User className="h-4 w-4" />
          Profil Saya
        </Link>
        <Link
          href="/profil?tab=pengaturan"
          onClick={() => onNavigate?.()}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
        >
          <Settings className="h-4 w-4" />
          Pengaturan Akun
        </Link>
        <button
          type="button"
          disabled={signingOut}
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
        >
          <LogOut className="h-4 w-4" />
          {signingOut ? "Keluar..." : "Keluar"}
        </button>
      </div>
    );
  }

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label="Menu akun"
          className={`inline-flex items-center gap-1.5 rounded-full p-1 pr-2 transition-colors outline-none ${
            inverted
              ? "text-white hover:bg-white/15"
              : "text-neutral-700 hover:bg-neutral-100"
          }`}
        >
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={displayName}
              referrerPolicy="no-referrer"
              className="h-8 w-8 rounded-full border border-neutral-200/60 object-cover"
            />
          ) : (
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-950 text-xs font-bold text-white">
              {initialLetter}
            </span>
          )}
          <ChevronDown className="h-3.5 w-3.5 opacity-75" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-50 w-56 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-lg outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 duration-150"
        >
          <div className="px-3 py-2">
            <p className="truncate text-sm font-bold text-neutral-950">
              {displayName}
            </p>
            <p className="truncate text-xs text-neutral-500">{user.email}</p>
          </div>

          <DropdownMenu.Separator className="my-1 h-px bg-neutral-100" />

          <DropdownMenu.Item asChild>
            <Link
              href="/profil"
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 outline-none transition-colors hover:bg-neutral-50 hover:text-neutral-950"
            >
              <User className="h-4 w-4 text-neutral-500" />
              Profil Saya
            </Link>
          </DropdownMenu.Item>

          <DropdownMenu.Item asChild>
            <Link
              href="/profil?tab=pengaturan"
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 outline-none transition-colors hover:bg-neutral-50 hover:text-neutral-950"
            >
              <Settings className="h-4 w-4 text-neutral-500" />
              Pengaturan Akun
            </Link>
          </DropdownMenu.Item>

          <DropdownMenu.Separator className="my-1 h-px bg-neutral-100" />

          <DropdownMenu.Item
            disabled={signingOut}
            onSelect={(event) => {
              event.preventDefault();
              handleLogout();
            }}
            className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-red-600 outline-none transition-colors hover:bg-red-50 disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" />
            {signingOut ? "Keluar..." : "Keluar"}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
