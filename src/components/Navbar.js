"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Flame, LogOut, Menu, User, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/jelajah", label: "Jelajah Inovasi", matchPrefixes: ["/jelajah", "/ide"] },
  { href: "/buat", label: "Ajukan Ide" },
];

function isLinkActive(pathname, item) {
  if (item.href === "/") {
    return pathname === "/";
  }
  if (item.matchPrefixes) {
    return item.matchPrefixes.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    );
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function getUserDisplayName(user) {
  if (!user) return "";
  return (
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.full_name ||
    user.name ||
    user.email?.split("@")[0] ||
    "Pengguna"
  );
}

/**
 * Navbar utama Lentera.
 * Menerima opsional `user` dan `onSignOut` untuk integrasi Supabase Auth (Person 1).
 */
export default function Navbar({ user = null, onSignOut }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const displayName = getUserDisplayName(user);
  const userInitial = displayName ? displayName.charAt(0).toUpperCase() : "L";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  async function handleLogout() {
    setOpen(false);
    if (typeof onSignOut === "function") {
      await onSignOut();
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-neutral-100 bg-white/95 backdrop-blur-md">
        <nav
          aria-label="Navigasi utama"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-18 sm:px-6"
        >
          {/* Brand Logo */}
          <Link
            href="/"
            aria-label="Beranda Lentera"
            onClick={() => setOpen(false)}
            className="flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
          >
            <img
              src="/logos/lentera-short-dark.svg"
              alt="Lentera"
              className="h-8 w-auto sm:hidden"
            />
            <img
              src="/logos/lentera-wordmark-dark.svg"
              alt="Lentera"
              className="hidden h-9 w-auto sm:block"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => {
              const active = isLinkActive(pathname, item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
                    active
                      ? "bg-orange-50 text-orange-600"
                      : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 bottom-0.5 h-0.5 rounded-full bg-orange-500"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Right Auth Slot (Prepared for Supabase Auth integration) */}
          <div className="hidden items-center gap-2.5 md:flex">
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/profil"
                  className="inline-flex items-center gap-2 rounded-xl border border-neutral-100 bg-neutral-50/70 px-3 py-1.5 text-sm font-semibold text-neutral-950 transition-colors hover:border-orange-200 hover:bg-orange-50/60"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white"
                  >
                    {userInitial}
                  </span>
                  <span className="max-w-36 truncate">{displayName}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Keluar dari akun"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-neutral-100 bg-white px-3.5 py-2 text-sm font-semibold text-neutral-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Keluar</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/jelajah?stage=petisi"
                  className="rounded-xl px-3.5 py-2 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-950"
                >
                  Dukung Petisi
                </Link>
                <Link
                  href="/masuk"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                >
                  Masuk
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-100 bg-white text-neutral-800 transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!open}
        className={`fixed inset-0 z-50 overflow-hidden md:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-neutral-950/40 backdrop-blur-xs transition-opacity duration-300 ease-out ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer Panel */}
        <aside
          aria-label="Menu navigasi seluler"
          className={`absolute inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-neutral-100 px-4">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center"
            >
              <img
                src="/logos/lentera-wordmark-dark.svg"
                alt="Lentera"
                className="h-8 w-auto"
              />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-100 text-neutral-700 transition-colors hover:bg-neutral-50"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-4 py-5">
            <div className="space-y-1.5">
              <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Menu Utama
              </p>
              {NAV_LINKS.map((item) => {
                const active = isLinkActive(pathname, item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-orange-50 text-orange-600"
                        : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight
                      className={`h-4 w-4 ${
                        active ? "text-orange-500" : "text-neutral-200"
                      }`}
                    />
                  </Link>
                );
              })}

              <div className="my-4 border-t border-neutral-100 pt-4">
                <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Fokus Ketahanan
                </p>
                <div className="space-y-1">
                  <Link
                    href="/jelajah?category=iklim"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-950"
                  >
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    Iklim &amp; Sumber Daya
                  </Link>
                  <Link
                    href="/jelajah?category=ekonomi"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-950"
                  >
                    <span className="h-2 w-2 rounded-full bg-orange-500" />
                    Ekonomi Inklusif
                  </Link>
                  <Link
                    href="/jelajah?category=digital"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-950"
                  >
                    <span className="h-2 w-2 rounded-full bg-blue-500" />
                    Digital Aman
                  </Link>
                </div>
              </div>
            </div>

            {/* Mobile Auth Slot */}
            <div className="mt-6 border-t border-neutral-100 pt-4">
              {user ? (
                <div className="space-y-2.5">
                  <Link
                    href="/profil"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl border border-neutral-100 bg-neutral-50/70 px-3.5 py-3 transition-colors hover:border-orange-200"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">
                      {userInitial}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-neutral-950">
                        {displayName}
                      </p>
                      <p className="text-xs text-neutral-500">Lihat Profil Saya</p>
                    </div>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Keluar</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <Link
                    href="/masuk"
                    onClick={() => setOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-orange-600"
                  >
                    <User className="h-4 w-4" />
                    <span>Masuk ke Lentera</span>
                  </Link>
                  <Link
                    href="/buat"
                    onClick={() => setOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-2.5 text-sm font-semibold text-neutral-800 transition-colors hover:bg-neutral-100"
                  >
                    <Flame className="h-4 w-4 text-orange-500" />
                    <span>Ajukan Ide Inovasi</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
